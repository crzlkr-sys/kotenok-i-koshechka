/* =========================================
   НАША МАЛЕНЬКАЯ ПОЧТА
   Работа с базой данных
   Версия 1
   ========================================= */

const MailAPI = (() => {

    const envelopeTypes = [
        "pink_heart",
        "lavender",
        "peach_flower",
        "blue_snowflake",
        "night_moon"
    ];


    /* ===== ПОДКЛЮЧЕНИЕ К SUPABASE ===== */

    function getClient() {

        if (!window.mailSupabase) {

            throw new Error(
                "Нет подключения к нашей почте."
            );
        }

        return window.mailSupabase;
    }


    /* ===== ПРОВЕРКА АВТОРИЗАЦИИ ===== */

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


    /* ===== ОПРЕДЕЛЕНИЕ ПОЛУЧАТЕЛЯ ===== */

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

        const subject =
            String(options.subject || "").trim();

        const message =
            String(options.message || "").trim();

        const envelope =
            options.envelope || "pink_heart";


        // Проверяем содержимое письма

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


        // Определяем настоящего отправителя

        const sender =
            await getCurrentProfile();


        // Определяем настоящего получателя

        const recipient =
            await getRecipient(sender);


        // Сохраняем письмо в базе данных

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


    /* ===== ВХОДЯЩИЕ ПИСЬМА ===== */

    async function getInbox() {

        const client = getClient();

        const profile =
            await getCurrentProfile();

        const { data, error } = await client
            .from("letters")
            .select(`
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
            `)
            .eq("recipient_id", profile.id)
            .order("created_at", {
                ascending: false
            });

        if (error) {

            throw new Error(
                "Не удалось загрузить входящие письма. ♡"
            );
        }

        return data || [];
    }


    /* ===== ОТПРАВЛЕННЫЕ ПИСЬМА ===== */

    async function getSent() {

        const client = getClient();

        const profile =
            await getCurrentProfile();

        const { data, error } = await client
            .from("letters")
            .select(`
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
            `)
            .eq("sender_id", profile.id)
            .order("created_at", {
                ascending: false
            });

        if (error) {

            throw new Error(
                "Не удалось загрузить отправленные письма. ♡"
            );
        }

        return data || [];
    }


    /* ===== ОТКРЫТИЕ ПИСЬМА ===== */

    async function getLetter(letterId) {

        const client = getClient();

        await getCurrentProfile();

        const { data, error } = await client
            .from("letters")
            .select(`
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
            `)
            .eq("id", letterId)
            .single();

        if (error || !data) {

            throw new Error(
                "Не удалось открыть это письмо. ♡"
            );
        }

        return data;
    }


    /* ===== ПУБЛИЧНЫЙ ИНТЕРФЕЙС ===== */

    return {
        getCurrentProfile,
        getRecipient,
        sendLetter,
        getInbox,
        getSent,
        getLetter
    };

})();

/* =========================================
   КОНЕЦ МОДУЛЯ РАБОТЫ С ПИСЬМАМИ
   ========================================= */
