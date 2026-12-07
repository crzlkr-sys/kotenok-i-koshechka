/* =========================================
   НАША МАЛЕНЬКАЯ ПОЧТА
   Просмотр и чтение писем
   Версия 4
   ========================================= */

const MailReader = (() => {

    const envelopePath =
        "../images/mail/envelopes/";

    const decorPath =
        "../images/mail/decorations/";

    const envelopes = {

        pink_heart: "envelope_pink_heart.png",

        lavender: "envelope_lavender.png",

        peach_flower: "envelope_peach_flower.png",

        blue_snowflake: "envelope_blue_snowflake.png",

        night_moon: "envelope_night_moon.png"

    };

    let requestVersion = 0;


    /* ===== ОФОРМЛЕНИЕ КОНВЕРТА ===== */

    function getEnvelope(type) {

        const file = Object.prototype
            .hasOwnProperty.call(envelopes, type)
                ? envelopes[type]
                : envelopes.pink_heart;

        return envelopePath + file;
    }


    /* ===== ДАТА И ВРЕМЯ ПО ОРЕНБУРГУ ===== */

    function formatDate(value) {

        if (!value) return "";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {

            return "";
        }

        return new Intl.DateTimeFormat("ru-RU", {

            timeZone: "Asia/Yekaterinburg",

            day: "numeric",

            month: "long",

            year: "numeric",

            hour: "2-digit",

            minute: "2-digit"

        }).format(date);
    }


    /* ===== БЕЗОПАСНОЕ СОЗДАНИЕ ЭЛЕМЕНТОВ ===== */

    function createElement(tag, className, text) {

        const element =
            document.createElement(tag);

        if (className) {

            element.className = className;
        }

        if (text !== undefined) {

            element.textContent = text;
        }

        return element;
    }


    /* ===== ОПРЕДЕЛЕНИЕ ПЕРСОНАЖЕЙ ===== */

    function getCharacters(profile, letter) {

        const partner =
            profile.character === "Котёнок"
                ? "Кошечка"
                : "Котёнок";

        const isOutgoing =
            letter.sender_id === profile.id;

        return {

            sender: isOutgoing
                ? profile.character
                : partner,

            recipient: isOutgoing
                ? partner
                : profile.character

        };
    }


    /* ===== ПРОВЕРКА АКТУАЛЬНОСТИ ЗАПРОСА ===== */

    function isCurrent(container, version, profile) {

        if (!container.isConnected) {

            return false;
        }

        if (version !== requestVersion) {

            return false;
        }

        const currentProfile =
            MailAuth.getProfile();

        return Boolean(

            currentProfile &&
            profile &&
            currentProfile.id === profile.id

        );
    }

    function cancel() {

        requestVersion++;
    }


    /* ===== СОЗДАНИЕ ПОЧТОВОЙ ПАНЕЛИ ===== */

    function createPanel(container, title) {

        container.replaceChildren();

        const panel = createElement(
            "section",
            "mail-panel"
        );

        const heading = createElement(
            "h3",
            "mail-panel-title",
            title
        );

        panel.appendChild(heading);

        container.appendChild(panel);

        return panel;
    }


    /* ===== СООБЩЕНИЕ О ЗАГРУЗКЕ ===== */

    function renderLoading(panel, text) {

        const loading = createElement(
            "div",
            "mail-reader-loading"
        );

        loading.setAttribute("role", "status");

        const paw = createElement(
            "img",
            "mail-reader-loading-paw"
        );

        paw.src = decorPath + "mail_paw.png";

        paw.alt = "";

        const message = createElement(
            "p",
            "",
            text
        );

        loading.append(paw, message);

        panel.appendChild(loading);
    }


    /* ===== ПУСТОЙ СПИСОК ===== */

    function renderEmpty(panel, type) {

        const empty = createElement(
            "div",
            "mail-empty"
        );

        if (type === "favorites") {
            empty.append(createElement("div", "mail-favorite-empty-heart", "♡"),
                createElement("p", "", "Здесь будут храниться твои самые любимые письма."),
                createElement("p", "", "Сохраняй послания, которые хочется перечитывать снова и снова."));
            panel.appendChild(empty);
            return;
        }
        const paw = createElement("img");

        paw.src = decorPath + "mail_paw.png";

        paw.alt = "";

        const text = createElement(
            "p",
            "",
            type === "inbox"

                ? "Здесь будут появляться письма от твоей второй половинки. ♡"

                : "Здесь будут храниться отправленные тобой письма. ♡"
        );

        empty.append(paw, text);

        panel.appendChild(empty);
    }


    /* ===== СООБЩЕНИЕ ОБ ОШИБКЕ ===== */

    function renderError(panel, message, retry) {

        const notice = createElement(
            "div",
            "mail-notice",
            message
        );

        notice.setAttribute("role", "status");

        const button = createElement(
            "button",
            "mail-reader-back",
            "Попробовать ещё раз ♡"
        );

        button.type = "button";

        button.addEventListener("click", retry);

        panel.append(notice, button);
    }


    /* ===== КАРТОЧКА ПИСЬМА ===== */

    function createLetterCard(
        container,
        letter,
        type,
        profile
    ) {

        const characters =
            getCharacters(profile, letter);


        // Только входящие письма могут быть новыми

        const isUnread =

            letter.recipient_id === profile.id &&

            letter.is_read === false;


        const card = createElement(

            "button",

            isUnread

                ? "mail-letter-card unread"

                : "mail-letter-card"
        );

        card.type = "button";


        // Конвертик

        const envelope = createElement("img");

        envelope.src =
            getEnvelope(letter.envelope);

        envelope.alt = "Конвертик письма";


        // Информация о письме

        const info = createElement(
            "div",
            "mail-letter-info"
        );

        const character = createElement(
            "p",
            "mail-letter-character",

            letter.recipient_id === profile.id

                ? "От: " + characters.sender + " ♡"

                : "Кому: " + characters.recipient + " ♡"
        );


        // Тема письма

        const subjectRow = createElement(
            "div",
            "mail-letter-subject-row"
        );

        const subject = createElement(
            "p",
            "mail-letter-subject",

            letter.subject ||
            "Письмо без темы"
        );

        subjectRow.appendChild(subject);


        // Метка нового письма

        if (isUnread) {

            const badge = createElement(
                "span",
                "mail-letter-new-badge",
                "Новое ♡"
            );

            subjectRow.appendChild(badge);
        }


        // Предварительный просмотр

        const message = String(
            letter.message || ""
        ).replace(/\s+/g, " ").trim();

        const preview = createElement(
            "p",
            "mail-letter-preview",

            message.length > 120

                ? message.slice(0, 120) + "…"

                : message || "Письмо ♡"
        );


        // Дата отправки

        const date = createElement(
            "p",
            "mail-letter-date",
            formatDate(letter.created_at)
        );

        info.append(
            character,
            subjectRow,
            preview,
            date
        );

        card.append(envelope, info);
        if (letter.is_favorite) {
            card.classList.add("mail-letter-favorite");
            const heart = createElement("span", "mail-favorite-heart", "♥");
            heart.setAttribute("aria-label", "Любимое письмо");
            card.appendChild(heart);
        }

        card.addEventListener("click", () => {

            openLetter(
                container,
                letter.id,
                type
            );
        });

        return card;
    }


    /* ===== ЗАГРУЗКА СПИСКА ПИСЕМ ===== */

    async function openList(container, type) {

        if (!container) return;

        if (
            type !== "inbox" &&
            type !== "sent" && type !== "favorites"
        ) return;

        const version = ++requestVersion;

        const profile =
            MailAuth.getProfile();

        if (!profile) {

            container.textContent =
                "Необходимо снова войти в почту. ♡";

            return;
        }

        const title = type === "inbox"

            ? "💌 Входящие письма"

            : type === "favorites" ? "♡ Любимые письма ♡" : "📨 Отправленные письма";

        let panel = createPanel(
            container,
            title
        );

        renderLoading(
            panel,
            "Ищем наши письма... ♡"
        );

        try {

            const letters = type === "inbox"

                ? await MailAPI.getInbox()

                : type === "favorites" ? await MailAPI.getFavorites(profile.id) : await MailAPI.getSent();

            if (
                !isCurrent(
                    container,
                    version,
                    profile
                )
            ) return;

            panel = createPanel(
                container,
                title
            );

            if (type === "favorites") panel.appendChild(createElement("p", "mail-favorite-intro", "Самые дорогие сердцу послания хранятся здесь."));
            if (!letters.length) {

                renderEmpty(panel, type);

                return;
            }

            const list = createElement(
                "div",
                "mail-letter-list"
            );

            letters.forEach(letter => {

                const card = createLetterCard(
                    container,
                    letter,
                    type,
                    profile
                );

                list.appendChild(card);
            });

            panel.appendChild(list);

        } catch (error) {

            if (
                !isCurrent(
                    container,
                    version,
                    profile
                )
            ) return;

            panel = createPanel(
                container,
                title
            );

            renderError(
                panel,

                error.message ||
                "Не удалось загрузить письма. ♡",

                () => openList(container, type)
            );
        }
    }


    /* ===== ОТКРЫТИЕ ОТДЕЛЬНОГО ПИСЬМА ===== */

    async function openLetter(
        container,
        letterId,
        type
    ) {

        const version = ++requestVersion;

        const profile =
            MailAuth.getProfile();

        if (!profile) return;

        let panel = createPanel(
            container,
            "💌 Наше письмо"
        );

        renderLoading(
            panel,
            "Открываем конвертик... ♡"
        );

        try {

            const letter =
                await MailAPI.getLetter(letterId);

            if (
                !isCurrent(
                    container,
                    version,
                    profile
                )
            ) return;


            // Сначала показываем само письмо

            panel = renderLetter(
                container,
                letter,
                type,
                profile
            );


            // Затем сохраняем статус прочтения

            if (

                    letter.recipient_id === profile.id &&

                letter.is_read === false

            ) {

                await markLetterAsRead(

                    container,

                    panel,

                    letter,

                    version,

                    profile

                );
            }

        } catch (error) {

            if (
                !isCurrent(
                    container,
                    version,
                    profile
                )
            ) return;

            panel = createPanel(
                container,
                "💌 Наше письмо"
            );

            renderError(
                panel,

                error.message ||
                "Не удалось открыть письмо. ♡",

                () => openLetter(
                    container,
                    letterId,
                    type
                )
            );

            panel.appendChild(
                createBackButton(container, type)
            );
        }
    }


    /* ===== СОХРАНЕНИЕ СТАТУСА ПРОЧТЕНИЯ ===== */

    async function markLetterAsRead(

        container,

        panel,

        letter,

        version,

        profile

    ) {

        if (
            !isCurrent(
                container,
                version,
                profile
            )
        ) return;


        // Создаём небольшое служебное сообщение

        const status = createElement(
            "div",
            "mail-read-status",
            "Сохраняем статус прочтения... ♡"
        );

        status.setAttribute("role", "status");

        const backButton =
            panel.querySelector(".mail-reader-back");

        panel.insertBefore(
            status,
            backButton
        );


        // Пока сохраняется статус, ждём завершения

        if (backButton) {

            backButton.disabled = true;
        }

        try {

            if (
                typeof MailAPI.markAsRead !== "function"
            ) {

                throw new Error(
                    "Модуль прочтения недоступен."
                );
            }

            const readAt =
                await MailAPI.markAsRead(letter.id);

            // Обновляем счётчик даже при переходе на другую вкладку.
            if (container.isConnected &&
                MailAuth.getProfile()?.id === profile.id) {
                LittleMail.refreshUnreadCount();
            }

            if (
                !isCurrent(
                    container,
                    version,
                    profile
                )
            ) return;


            // Обновляем локальное состояние письма

            letter.read_at = readAt;

            letter.is_read = true;


            // Убираем служебное сообщение

            status.remove();

        } catch (error) {

            if (
                !isCurrent(
                    container,
                    version,
                    profile
                )
            ) return;


            // Даже при ошибке само письмо
            // остаётся доступным для чтения

            status.textContent =
                "Письмо открыто, но статус прочтения пока не удалось сохранить. ♡";

            status.classList.add(
                "mail-read-status-error"
            );


            // Возможность повторить сохранение

            const retry = createElement(
                "button",
                "mail-read-retry",
                "Повторить ♡"
            );

            retry.type = "button";

            retry.addEventListener("click", () => {

                if (
                    !isCurrent(
                        container,
                        version,
                        profile
                    )
                ) return;

                status.remove();

                markLetterAsRead(

                    container,

                    panel,

                    letter,

                    version,

                    profile

                );
            });

            status.appendChild(retry);

        } finally {

            if (

                isCurrent(
                    container,
                    version,
                    profile
                ) &&

                backButton

            ) {

                backButton.disabled = false;
            }
        }
    }


    /* ===== КНОПКА ВОЗВРАЩЕНИЯ ===== */

    function createBackButton(container, type) {

        const button = createElement(
            "button",
            "mail-reader-back",
            "← Вернуться к письмам ♡"
        );

        button.type = "button";

        button.addEventListener("click", () => {

            openList(container, type);
        });

        return button;
    }


    /* ===== ЛИЧНАЯ ОТМЕТКА ЛЮБИМОГО ПИСЬМА ===== */
    function createFavoriteButton(container, letter, profile) {
        const version = requestVersion;
        const wrapper = createElement("div", "mail-favorite-actions");
        const button = createElement("button", "mail-favorite-button");
        button.type = "button";
        const status = createElement("p", "mail-favorite-status");
        status.setAttribute("role", "status");
        function refresh() {
            button.textContent = letter.is_favorite ? "♥ Убрать из любимых" : "♡ В любимые";
            button.setAttribute("aria-pressed", String(letter.is_favorite));
        }
        refresh();
        button.addEventListener("click", async () => {
            if (button.disabled || !isCurrent(container, version, profile)) return;
            button.disabled = true;
            status.textContent = "Сохраняем... ♡";
            try {
                const saved = await MailAPI.setFavorite(letter.id, !letter.is_favorite, profile.id);
                if (!isCurrent(container, version, profile)) return;
                letter.is_favorite = saved;
                refresh();
                status.textContent = "";
            } catch (error) {
                if (isCurrent(container, version, profile)) status.textContent = "Не удалось подтвердить сохранение. Попробуй ещё раз. ♡";
            } finally {
                if (isCurrent(container, version, profile)) button.disabled = false;
            }
        });
        wrapper.append(button, status);
        return wrapper;
    }

    /* ===== ОФОРМЛЕНИЕ ОТКРЫТОГО ПИСЬМА ===== */

    function renderLetter(
        container,
        letter,
        type,
        profile
    ) {

        const characters =
            getCharacters(profile, letter);

        const panel = createPanel(
            container,
            "💌 Наше письмо"
        );


        // Большой конвертик

        const envelope = createElement(
            "img",
            "mail-open-envelope"
        );

        envelope.src =
            getEnvelope(letter.envelope);

        envelope.alt =
            "Конвертик нашего письма";


        // Отправитель и получатель

        const details = createElement(
            "div",
            "mail-open-details"
        );

        const sender = createElement(
            "p",
            "mail-open-character",
            "От: " + characters.sender + " ♡"
        );

        const recipient = createElement(
            "p",
            "mail-open-character",
            "Кому: " + characters.recipient + " ♡"
        );

        const date = createElement(
            "p",
            "mail-open-date",
            formatDate(letter.created_at)
        );

        details.append(
            sender,
            recipient,
            date
        );


        // Светлый листочек с письмом

        const paper = createElement(
            "article",
            "mail-open-paper"
        );

        const subject = createElement(
            "h4",
            "mail-open-subject",

            letter.subject ||
            "Письмо без темы"
        );

        const divider = createElement(
            "div",
            "mail-open-divider",
            "♡"
        );

        const message = createElement(
            "div",
            "mail-open-message",
            letter.message || ""
        );

        const paw = createElement(
            "img",
            "mail-open-paw"
        );

        paw.src = decorPath + "mail_paw.png";

        paw.alt = "";

        paper.append(
            subject,
            divider,
            message,
            paw
        );


        // Собираем открытое письмо

        panel.append(
            envelope,
            details,
            paper,
            createFavoriteButton(container, letter, profile),
            createBackButton(container, type)
        );

        return panel;
    }


    /* ===== ПУБЛИЧНЫЙ ИНТЕРФЕЙС ===== */

    return {

        openList,

        cancel

    };

})();

/* =========================================
   КОНЕЦ МОДУЛЯ ЧТЕНИЯ ПИСЕМ
   ========================================= */
