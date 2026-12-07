/* =========================================
   НАША МАЛЕНЬКАЯ ПОЧТА
   Работа с базой данных
   Версия 4
   ========================================= */

const MailAPI = (() => {

    const envelopeTypes = [
        "pink_heart",
        "lavender",
        "peach_flower",
        "blue_snowflake",
        "night_moon"
    ];

    const letterFields = `
        id,
        sender_id,
        recipient_id,
        subject,
        message,
        envelope,
        photo_path,
        is_bedtime,
        deliver_at,
        created_at
    `;


    /* ===== ПОДКЛЮЧЕНИЕ К SUPABASE ===== */

    function getClient() {

        if (!window.mailSupabase) {

            throw new Error(
                "Нет подключения к нашей почте."
            );
        }

        return window.mailSupabase;
    }


    /* ===== ТЕКУЩИЙ ПРОФИЛЬ ===== */

    async function getCurrentProfile() {

        const client = getClient();

        const { data, error } =
            await client.auth.getUser();

        if (error || !data.user) {

            throw new Error(
                "Необходимо снова войти в почту."
            );
        }

        const profileResult = await client
            .from("profiles")
            .select("id, character")
            .eq("id", data.user.id)
            .single();

        if (
            profileResult.error ||
            !profileResult.data
        ) {

            throw new Error(
                "Не удалось определить твой профиль."
            );
        }

        const profile = profileResult.data;

        if (
            profile.character !== "Котёнок" &&
            profile.character !== "Кошечка"
        ) {

            throw new Error(
                "Нет доступа к нашей почте."
            );
        }

        return profile;
    }


    /* ===== ПОЛУЧАТЕЛЬ ПИСЬМА ===== */

    async function getRecipient(profile) {

        const client = getClient();

        const character =
            profile.character === "Котёнок"
                ? "Кошечка"
                : "Котёнок";

        const { data, error } = await client
            .from("profiles")
            .select("id, character")
            .eq("character", character)
            .neq("id", profile.id)
            .single();

        if (error || !data) {

            throw new Error(
                "Не удалось найти получателя письма."
            );
        }

        return data;
    }


    /* ===== ОТПРАВКА ПИСЬМА ===== */

    async function sendLetter(options = {}) {

        const client = getClient();

        const subject = String(
            options.subject || ""
        ).trim();

        const message = String(
            options.message || ""
        ).trim();

        const envelope =
            options.envelope || "pink_heart";

        if (!message) {

            throw new Error(
                "Напиши хотя бы несколько нежных слов. ♡"
            );
        }

        if (subject.length > 150) {

            throw new Error(
                "Тема письма слишком длинная."
            );
        }

        if (message.length > 20000) {

            throw new Error(
                "Письмо слишком длинное."
            );
        }

        if (!envelopeTypes.includes(envelope)) {

            throw new Error(
                "Выбран неизвестный конверт."
            );
        }

        const sender = await getCurrentProfile();

        const recipient = await getRecipient(sender);

        const { data, error } = await client
            .from("letters")
            .insert({

                sender_id: sender.id,

                recipient_id: recipient.id,

                subject: subject,

                message: message,

                envelope: envelope

            })
            .select("id, created_at")
            .single();

        if (error) {

            console.error(
                "Ошибка отправки письма:",
                error.code
            );

            throw new Error(
                "Не удалось отправить письмо. Попробуй немного позже. ♡"
            );
        }

        return data;
    }


    /* ===== ЛИЧНЫЕ СОСТОЯНИЯ ПИСЕМ ===== */

    async function getLetterStates(
        profile,
        letterIds
    ) {

        if (!letterIds.length) {

            return new Map();
        }

        const client = getClient();

        const states = new Map();

        // Загружаем состояния небольшими группами

        const batchSize = 100;

        for (
            let index = 0;
            index < letterIds.length;
            index += batchSize
        ) {

            const batch = letterIds.slice(
                index,
                index + batchSize
            );

            const { data, error } = await client
                .from("letter_states")
                .select(`
                    letter_id,
                    read_at,
                    is_favorite,
                    is_deleted
                `)
                .eq("user_id", profile.id)
                .in("letter_id", batch);

            if (error) {

                console.error(
                    "Ошибка загрузки состояний:",
                    error.code
                );

                throw new Error(
                    "Не удалось загрузить состояния писем. ♡"
                );
            }

            (data || []).forEach(state => {

                states.set(
                    state.letter_id,
                    state
                );
            });
        }

        return states;
    }


    /* ===== ОБЪЕДИНЕНИЕ ПИСЕМ И СОСТОЯНИЙ ===== */

    async function attachLetterStates(
        letters,
        profile
    ) {

        const letterIds = letters.map(
            letter => letter.id
        );

        const states = await getLetterStates(
            profile,
            letterIds
        );

        return letters.map(letter => {

            const state = states.get(letter.id);

            const isIncoming =
                letter.recipient_id === profile.id;

            return {

                ...letter,

                read_at:
                    state?.read_at || null,

                is_read:
                    !isIncoming ||
                    Boolean(state?.read_at),

                is_favorite:
                    Boolean(state?.is_favorite),

                is_deleted:
                    Boolean(state?.is_deleted)

            };

        }).filter(letter => {

            return !letter.is_deleted;
        });
    }


    /* ===== СЧЁТЧИК НЕПРОЧИТАННЫХ ===== */

    async function getUnreadCount(expectedProfileId) {
        const client = getClient();
        const profile = await getCurrentProfile();
        if (profile.id !== expectedProfileId) {
            throw new Error("Профиль изменился.");
        }

        // Загружаем только идентификаторы; срок доставки проверяет RLS.
        const pageSize = 100;
        let count = 0;
        for (let offset = 0; ; offset += pageSize) {
            const { data, error } = await client
                .from("letters")
                .select("id")
                .eq("recipient_id", profile.id)
                .order("id", { ascending: true })
                .range(offset, offset + pageSize - 1);
            if (error) throw error;
            const ids = (data || []).map(letter => letter.id);
            const states = await getLetterStates(profile, ids);
            count += ids.filter(id => {
                const state = states.get(id);
                return !state?.read_at && !state?.is_deleted;
            }).length;
            if (ids.length < pageSize) break;
        }
        if ((await getCurrentProfile()).id !== expectedProfileId) {
            throw new Error("Профиль изменился.");
        }
        return count;
    }


    /* ===== ВХОДЯЩИЕ ПИСЬМА ===== */

    async function getInbox() {

        const client = getClient();

        const profile = await getCurrentProfile();

        const { data, error } = await client
            .from("letters")
            .select(letterFields)
            .eq("recipient_id", profile.id)
            .order("created_at", {
                ascending: false
            });

        if (error) {

            throw new Error(
                "Не удалось загрузить входящие письма. ♡"
            );
        }

        return attachLetterStates(
            data || [],
            profile
        );
    }


    /* ===== ОТПРАВЛЕННЫЕ ПИСЬМА ===== */

    async function getSent() {

        const client = getClient();

        const profile = await getCurrentProfile();

        const { data, error } = await client
            .from("letters")
            .select(letterFields)
            .eq("sender_id", profile.id)
            .order("created_at", {
                ascending: false
            });

        if (error) {

            throw new Error(
                "Не удалось загрузить отправленные письма. ♡"
            );
        }

        return attachLetterStates(
            data || [],
            profile
        );
    }


    /* ===== ОТДЕЛЬНОЕ ПИСЬМО ===== */

    async function getLetter(letterId) {

        const client = getClient();

        const profile = await getCurrentProfile();

        const { data, error } = await client
            .from("letters")
            .select(letterFields)
            .eq("id", letterId)
            .single();

        if (error || !data) {

            throw new Error(
                "Не удалось открыть это письмо. ♡"
            );
        }

        const letters = await attachLetterStates(
            [data],
            profile
        );

        if (!letters.length) {

            throw new Error(
                "Это письмо больше недоступно. ♡"
            );
        }

        return letters[0];
    }


    /* ===== ОТМЕТКА О ПРОЧТЕНИИ ===== */

    async function markAsRead(letterId) {

        const client = getClient();

        const profile = await getCurrentProfile();

        // Проверяем, что письмо действительно
        // адресовано текущему пользователю

        const { data: letter, error: letterError } =
            await client
                .from("letters")
                .select("id, recipient_id")
                .eq("id", letterId)
                .eq("recipient_id", profile.id)
                .single();

        if (letterError || !letter) {

            throw new Error(
                "Не удалось отметить письмо прочитанным. ♡"
            );
        }


        // Проверяем существующее состояние

        const {
            data: state,
            error: stateError
        } = await client
            .from("letter_states")
            .select("letter_id, read_at")
            .eq("letter_id", letterId)
            .eq("user_id", profile.id)
            .maybeSingle();

        if (stateError) {

            throw new Error(
                "Не удалось проверить статус письма. ♡"
            );
        }


        // Если письмо уже прочитано,
        // сохраняем первоначальное время прочтения

        if (state?.read_at) {

            return state.read_at;
        }

        const readAt = new Date().toISOString();


        // Создаём состояние, если его ещё нет

        if (!state) {

            const { error: insertError } =
                await client
                    .from("letter_states")
                    .insert({

                        letter_id: letterId,

                        user_id: profile.id,

                        read_at: readAt

                    });

            if (!insertError) {

                return readAt;
            }

            // Другое устройство могло создать
            // состояние одновременно с нами

            if (insertError.code !== "23505") {

                console.error(
                    "Ошибка создания состояния:",
                    insertError.code
                );

                throw new Error(
                    "Не удалось сохранить статус прочтения. ♡"
                );
            }
        }


        // Обновляем только время прочтения,
        // не затрагивая избранное и удаление

        const { error: updateError } =
            await client
                .from("letter_states")
                .update({

                    read_at: readAt

                })
                .eq("letter_id", letterId)
                .eq("user_id", profile.id)
                .is("read_at", null);

        if (updateError) {

            console.error(
                "Ошибка обновления состояния:",
                updateError.code
            );

            throw new Error(
                "Не удалось сохранить статус прочтения. ♡"
            );
        }


        // Получаем фактически сохранённое время

        const {
            data: savedState,
            error: savedError
        } = await client
            .from("letter_states")
            .select("read_at")
            .eq("letter_id", letterId)
            .eq("user_id", profile.id)
            .single();

        if (
            savedError ||
            !savedState?.read_at
        ) {

            throw new Error(
                "Не удалось подтвердить прочтение письма. ♡"
            );
        }

        return savedState.read_at;
    }


    /* ===== ЛЮБИМЫЕ ПИСЬМА ===== */

    async function getFavorites(expectedProfileId) {
        const client = getClient();
        const profile = await getCurrentProfile();
        if (profile.id !== expectedProfileId) throw new Error("Профиль изменился.");
        const letters = [];
        const pageSize = 100;
        // Сначала личные отметки, затем доступные по RLS письма.
        for (let offset = 0; ; offset += pageSize) {
            const { data, error } = await client.from("letter_states")
                .select("letter_id").eq("user_id", profile.id)
                .eq("is_favorite", true).eq("is_deleted", false)
                .order("letter_id").range(offset, offset + pageSize - 1);
            if (error) throw new Error("Не удалось загрузить любимые письма. ♡");
            const ids = (data || []).map(state => state.letter_id);
            if (ids.length) {
                const result = await client.from("letters").select(letterFields)
                    .in("id", ids)
                    .or(`sender_id.eq.${profile.id},recipient_id.eq.${profile.id}`);
                if (result.error) throw new Error("Не удалось загрузить любимые письма. ♡");
                letters.push(...await attachLetterStates(result.data || [], profile));
            }
            if (ids.length < pageSize) break;
        }
        if ((await getCurrentProfile()).id !== expectedProfileId) throw new Error("Профиль изменился.");
        return letters.filter(letter => letter.is_favorite)
            .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at) || a.id.localeCompare(b.id));
    }

    async function setFavorite(letterId, favorite, expectedProfileId) {
        const client = getClient();
        const profile = await getCurrentProfile();
        if (profile.id !== expectedProfileId || typeof favorite !== "boolean") throw new Error("Профиль изменился.");
        const letter = await getLetter(letterId);
        if (letter.sender_id !== profile.id && letter.recipient_id !== profile.id) throw new Error("Письмо недоступно.");
        if ((await getCurrentProfile()).id !== profile.id) throw new Error("Профиль изменился.");
        const states = await getLetterStates(profile, [letterId]);
        if (states.get(letterId)?.is_deleted) throw new Error("Письмо недоступно.");
        // Не используем upsert: ключи состояния защищены от UPDATE.
        if (!states.has(letterId)) {
            const { error } = await client.from("letter_states").insert({
                letter_id: letterId, user_id: profile.id, is_favorite: favorite
            });
            if (error && error.code !== "23505") throw new Error("Не удалось сохранить любимое письмо. ♡");
        }
        const { error } = await client.from("letter_states")
            .update({ is_favorite: favorite }).eq("letter_id", letterId)
            .eq("user_id", profile.id).eq("is_deleted", false);
        if (error) throw new Error("Не удалось сохранить любимое письмо. ♡");
        const saved = (await getLetterStates(profile, [letterId])).get(letterId);
        if (!saved || saved.is_deleted || saved.is_favorite !== favorite ||
            (await getCurrentProfile()).id !== profile.id) throw new Error("Не удалось подтвердить сохранение. ♡");
        return saved.is_favorite;
    }

    /* ===== ПУБЛИЧНЫЙ ИНТЕРФЕЙС ===== */

    return {

        getCurrentProfile,

        getRecipient,

        sendLetter,

        getInbox,

        getUnreadCount,

        getSent,

        getLetter,

        markAsRead,
        getFavorites,
        setFavorite

    };

})();

/* =========================================
   КОНЕЦ МОДУЛЯ РАБОТЫ С БАЗОЙ ДАННЫХ
   ========================================= */
