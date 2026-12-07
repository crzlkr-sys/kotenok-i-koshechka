/* =========================================
   НАША МАЛЕНЬКАЯ ПОЧТА
   Программный модуль
   Версия 5
   ========================================= */

const LittleMail = (() => {

    const imagePath = "../images/mail/";
    const decorPath = imagePath + "decorations/";
    const envelopePath = imagePath + "envelopes/";

    const envelopes = [
        {
            name: "Розовое сердечко",
            file: "envelope_pink_heart.png",
            type: "pink_heart"
        },
        {
            name: "Нежная лаванда",
            file: "envelope_lavender.png",
            type: "lavender"
        },
        {
            name: "Цветочная нежность",
            file: "envelope_peach_flower.png",
            type: "peach_flower"
        },
        {
            name: "Зимняя сказка",
            file: "envelope_blue_snowflake.png",
            type: "blue_snowflake"
        },
        {
            name: "Лунная ночь",
            file: "envelope_night_moon.png",
            type: "night_moon"
        }
    ];

    let root = null;
    let sender = "";
    let recipient = "";
    let activeTab = "compose";
    let selectedEnvelope = 0;
    let photoUrl = null;
    let photoFile = null;
    let isSending = false;
    let sessionVersion = 0;
    let unreadRequestVersion = 0;

    let draft = createEmptyDraft();

    function createEmptyDraft() {
        return {
            subject: "",
            message: "",
            future: false,
            date: "",
            bedtime: false
        };
    }


    /* ===== ВСТРОЕННЫЕ ИКОНКИ ===== */

    const icons = {

        feather: `
            <path d="M20 3C13 2 6 8 5 17l-2 4"/>
            <path d="M20 3c1 8-5 15-15 14"/>
            <path d="M5 17L17 6"/>
            <path d="M9 13l-1-5"/>
            <path d="M9 13l6 1"/>
        `,

        inbox: `
            <rect x="3" y="5" width="18" height="14" rx="2"/>
            <path d="M3 6l9 7 9-7"/>
        `,

        plane: `
            <path d="M22 2L2 10l8 3 4 9 8-20z"/>
            <path d="M10 13L22 2"/>
        `,

        heart: `
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7
            l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21
            l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>
        `,

        document: `
            <path d="M6 2h8l5 5v15H6z"/>
            <path d="M14 2v6h5"/>
            <path d="M9 12h7M9 16h7M9 19h5"/>
        `,

        attachment: `
            <path d="M8 13l7-7a3 3 0 0 1 4 4L9 20
            a5 5 0 0 1-7-7L13 2"/>
            <path d="M6 15l9-9"/>
        `,

        calendar: `
            <rect x="3" y="5" width="18" height="16" rx="2"/>
            <path d="M7 2v6M17 2v6M3 10h18"/>
            <path d="M7 14h2M12 14h2M17 14h1"/>
            <path d="M7 18h2M12 18h2M17 18h1"/>
        `,

        moon: `
            <path d="M21 13A9 9 0 1 1 11 3
            a7 7 0 0 0 10 10z"/>
        `
    };

    function icon(name) {

        return `
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >
                ${icons[name] || ""}
            </svg>
        `;
    }

    function paw(className = "mail-decor-paw") {

        return `
            <img
                class="${className}"
                src="${decorPath}mail_paw.png"
                alt=""
            >
        `;
    }


    /* ===== ОТМЕНА УСТАРЕВШИХ ЗАПРОСОВ ===== */

    function cancelReaderRequests() {

        if (
            typeof MailReader !== "undefined" &&
            typeof MailReader.cancel === "function"
        ) {

            MailReader.cancel();
        }
    }


    /* ===== ОТКРЫТИЕ ПОЧТЫ ===== */

    function open(container, character) {

        if (!container) return;

        cancelReaderRequests();

        sessionVersion++;

        // При новом входе очищаем временные данные

        draft = createEmptyDraft();

        selectedEnvelope = 0;

        isSending = false;

        clearPhoto();

        if (
            character !== "Котёнок" &&
            character !== "Кошечка"
        ) {

            container.textContent =
                "Сначала войди в свою почту ♡";

            return;
        }

        root = container;

        sender = character;

        recipient = sender === "Котёнок"
            ? "Кошечка"
            : "Котёнок";

        activeTab = "compose";

        render();
        refreshUnreadCount();
    }


    /* ===== ОСНОВНАЯ СТРАНИЦА ===== */

    function render() {

        if (!root) return;

        root.innerHTML = `
            <div class="mail-page">

                <div class="mail-banner">
                    <img
                        src="${imagePath}mail_desk.png"
                        alt="Наш уютный письменный столик"
                    >
                </div>

                <h2 class="mail-title">
                    ♡ Наша маленькая почта ♡
                </h2>

                <div class="mail-ribbon">
                    <img
                        src="${decorPath}mail_bow.png"
                        alt=""
                    >
                </div>

                <div class="mail-intro">

                    ${paw()}

                    <p>
                        Даже когда мы далеко,
                        наши письма всегда находят
                        дорогу друг к другу. ♡
                    </p>

                    ${paw()}

                </div>

                <nav
                    class="mail-navigation"
                    aria-label="Разделы почты"
                >

                    ${tabButton(
                        "compose",
                        "feather",
                        "Написать письмо"
                    )}

                    ${tabButton(
                        "inbox",
                        "inbox",
                        "Входящие"
                    )}

                    ${tabButton(
                        "sent",
                        "plane",
                        "Отправленные"
                    )}

                    ${tabButton(
                        "favorites",
                        "heart",
                        "Любимые"
                    )}

                    ${tabButton(
                        "drafts",
                        "document",
                        "Черновики"
                    )}

                </nav>

                <div class="mail-divider">
                    ${paw()}
                </div>

                <div id="mail-tab-content"></div>

                ${renderQuickActions()}

                <div
                    id="mail-notice"
                    class="mail-notice"
                    role="status"
                    hidden
                ></div>

            </div>
        `;

        root.querySelectorAll(".mail-tab")
            .forEach(button => {

                button.addEventListener("click", () => {
                    switchTab(button.dataset.tab);
                });
            });

        root.querySelectorAll(".mail-quick-button")
            .forEach(button => {

                button.addEventListener("click", () => {
                    quickAction(button.dataset.action);
                });
            });

        renderTab();
    }


    /* ===== СЧЁТЧИК НЕПРОЧИТАННЫХ ===== */

    async function refreshUnreadCount() {
        const badge = root?.querySelector("#mail-unread-badge");
        const profile = MailAuth.getProfile();
        if (!badge || !profile) return;

        const version = ++unreadRequestVersion;
        const session = sessionVersion;
        const isCurrent = () => badge.isConnected &&
            version === unreadRequestVersion &&
            session === sessionVersion &&
            MailAuth.getProfile()?.id === profile.id;

        try {
            const count = await MailAPI.getUnreadCount(profile.id);
            if (!isCurrent()) return;
            badge.textContent = String(count);
            badge.hidden = count === 0;
            badge.setAttribute("aria-label", `Непрочитанных писем: ${count}`);
        } catch (error) {
            // Не показываем устаревшее число при ошибке загрузки.
            if (isCurrent()) badge.hidden = true;
            console.warn("Не удалось обновить счётчик писем.");
        }
    }


    /* ===== КНОПКИ НАВИГАЦИИ ===== */

    function tabButton(id, iconName, title) {

        const isActive = activeTab === id;

        return `
            <button
                type="button"
                class="mail-tab ${isActive ? "active" : ""}"
                data-tab="${id}"
                aria-pressed="${isActive}"
            >

                <span class="mail-tab-icon">
                    ${icon(iconName)}
                </span>

                <span>${title}</span>

                ${id === "inbox" ? `
                    <span
                        id="mail-unread-badge"
                        class="mail-badge"
                        hidden
                    >0</span>
                ` : ""}

            </button>
        `;
    }

    function switchTab(tab) {

        if (isSending || !root) return;

        const availableTabs = [
            "compose",
            "inbox",
            "sent",
            "favorites",
            "drafts"
        ];

        if (!availableTabs.includes(tab)) return;

        saveEditorState();

        activeTab = tab;

        root.querySelectorAll(".mail-tab")
            .forEach(button => {

                const isActive =
                    button.dataset.tab === tab;

                button.classList.toggle(
                    "active",
                    isActive
                );

                button.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );
            });

        hideNotice();

        renderTab();
        if (tab === "inbox") refreshUnreadCount();
    }


    /* ===== СОДЕРЖИМОЕ ВКЛАДОК ===== */

    function renderTab() {

        // Отменяем отображение результатов
        // предыдущей вкладки

        cancelReaderRequests();

        const content =
            root.querySelector("#mail-tab-content");

        if (!content) return;

        switch (activeTab) {

            case "compose":

                content.innerHTML = renderComposer();

                bindComposer();

                break;

            case "inbox":

                openMailList(content, "inbox");

                break;

            case "sent":

                openMailList(content, "sent");

                break;

            case "favorites":

                content.innerHTML = renderEmpty(
                    "heart",
                    "Любимые письма",
                    "Здесь поселятся самые дорогие сердцу письма. ♡"
                );

                break;

            case "drafts":

                renderDrafts(content);

                break;
        }
    }


    /* ===== НАСТОЯЩИЕ СПИСКИ ПИСЕМ ===== */

    function openMailList(content, type) {

        if (
            typeof MailReader === "undefined" ||
            typeof MailReader.openList !== "function"
        ) {

            content.innerHTML = renderEmpty(

                type === "inbox"
                    ? "inbox"
                    : "plane",

                type === "inbox"
                    ? "Входящие письма"
                    : "Отправленные письма",

                "Не удалось загрузить модуль чтения писем. Попробуй обновить страницу. ♡"
            );

            return;
        }

        MailReader.openList(content, type);
    }


    /* ===== РЕДАКТОР ПИСЬМА ===== */

    function renderComposer() {

        return `
            <section class="mail-panel">

                <h3 class="mail-panel-title">
                    ${icon("feather")}
                    Написать письмо
                </h3>

                <div class="mail-editor">

                    <div class="mail-addresses">

                        <div class="mail-address">
                            <span>От:</span>

                            <span class="mail-address-value">
                                ${sender} ♡
                            </span>
                        </div>

                        <div class="mail-address">
                            <span>Кому:</span>

                            <span class="mail-address-value">
                                ${recipient} ♡
                            </span>
                        </div>

                    </div>

                    <input
                        id="mail-subject"
                        class="mail-input"
                        type="text"
                        placeholder="Тема письма..."
                        aria-label="Тема письма"
                        maxlength="150"
                        autocomplete="off"
                    >

                    <div class="mail-textarea-wrap">

                        <textarea
                            id="mail-message"
                            class="mail-textarea"
                            placeholder="Напиши своё письмо..."
                            aria-label="Текст письма"
                            maxlength="20000"
                        ></textarea>

                        ${paw("mail-textarea-paw")}

                    </div>

                </div>

                <h4 class="mail-envelope-title">
                    Оформление письма
                </h4>

                <div class="mail-envelopes">

                    ${envelopes.map((item, index) => `
                        <button
                            type="button"
                            class="mail-envelope ${
                                selectedEnvelope === index
                                    ? "selected"
                                    : ""
                            }"
                            data-envelope="${index}"
                            title="${item.name}"
                            aria-label="${item.name}"
                            aria-pressed="${
                                selectedEnvelope === index
                            }"
                        >

                            <img
                                src="${envelopePath}${item.file}"
                                alt="${item.name}"
                            >

                        </button>
                    `).join("")}

                </div>

                <div class="mail-options">

                    <button
                        type="button"
                        id="mail-attach-button"
                        class="mail-option"
                    >

                        <span class="mail-option-icon">
                            ${icon("attachment")}
                        </span>

                        <span>
                            Прикрепить<br>фото
                        </span>

                    </button>

                    <button
                        type="button"
                        id="mail-future-button"
                        class="mail-option"
                        aria-pressed="${draft.future}"
                    >

                        <span class="mail-option-icon">
                            ${icon("calendar")}
                        </span>

                        <span>
                            Письмо<br>в будущее
                        </span>

                    </button>

                    <label class="mail-option">

                        <span class="mail-option-icon">
                            ${icon("moon")}
                        </span>

                        <span>
                            Письмо<br>перед сном
                        </span>

                        <span class="mail-switch">

                            <input
                                type="checkbox"
                                id="mail-bedtime"
                                aria-label="Письмо перед сном"
                            >

                            <span class="mail-switch-track">
                            </span>

                        </span>

                    </label>

                </div>

                <input
                    type="file"
                    id="mail-photo"
                    accept="image/*"
                    hidden
                >

                <div
                    id="mail-photo-preview"
                    class="mail-extra"
                    hidden
                >

                    <p>Фотография к письму ♡</p>

                    <img
                        id="mail-preview-image"
                        class="mail-attachment-preview"
                        alt="Предварительный просмотр фотографии"
                    >

                    <button
                        type="button"
                        id="mail-remove-photo"
                        class="mail-option"
                    >
                        Убрать фотографию
                    </button>

                </div>

                <div
                    id="mail-future-fields"
                    class="mail-extra"
                    hidden
                >

                    <label for="mail-future-date">
                        Когда открыть это письмо? ♡
                    </label>

                    <input
                        type="datetime-local"
                        id="mail-future-date"
                        class="mail-input"
                    >

                    <p>
                        Дата и время по Оренбургу.
                    </p>

                </div>

                <div class="mail-send-row">

                    ${paw()}

                    <button
                        type="button"
                        id="mail-send"
                        class="mail-send-button"
                    >

                        ${icon("plane")}

                        <span>
                            Отправить с любовью ♡
                        </span>

                    </button>

                    ${paw()}

                </div>

                <div
                    id="mail-editor-notice"
                    class="mail-notice"
                    role="status"
                    hidden
                ></div>

            </section>
        `;
    }


    /* ===== РАБОТА РЕДАКТОРА ===== */

    function bindComposer() {

        const subject =
            root.querySelector("#mail-subject");

        const message =
            root.querySelector("#mail-message");

        const bedtime =
            root.querySelector("#mail-bedtime");

        const futureDate =
            root.querySelector("#mail-future-date");

        subject.value = draft.subject;
        message.value = draft.message;
        bedtime.checked = draft.bedtime;
        futureDate.value = draft.date;

        subject.addEventListener(
            "input",
            saveEditorState
        );

        message.addEventListener(
            "input",
            saveEditorState
        );

        bedtime.addEventListener(
            "change",
            saveEditorState
        );

        futureDate.addEventListener(
            "change",
            saveEditorState
        );

        root.querySelectorAll(".mail-envelope")
            .forEach(button => {

                button.addEventListener("click", () => {

                    selectEnvelope(
                        Number(button.dataset.envelope)
                    );
                });
            });

        root.querySelector("#mail-attach-button")
            .addEventListener("click", () => {

                root.querySelector("#mail-photo")
                    .click();
            });

        root.querySelector("#mail-photo")
            .addEventListener("change", handlePhoto);

        root.querySelector("#mail-remove-photo")
            .addEventListener("click", () => {

                clearPhoto();
                updatePhotoPreview();
            });

        root.querySelector("#mail-future-button")
            .addEventListener("click", () => {

                draft.future = !draft.future;

                updateFutureFields();
            });

        root.querySelector("#mail-send")
            .addEventListener("click", sendLetter);

        updateFutureFields();
        updatePhotoPreview();
    }


    /* ===== ВЫБОР КОНВЕРТА ===== */

    function selectEnvelope(index) {

        if (!envelopes[index] || isSending) return;

        selectedEnvelope = index;

        root.querySelectorAll(".mail-envelope")
            .forEach(button => {

                const isSelected =
                    Number(button.dataset.envelope) === index;

                button.classList.toggle(
                    "selected",
                    isSelected
                );

                button.setAttribute(
                    "aria-pressed",
                    String(isSelected)
                );
            });
    }


    /* ===== ПРИКРЕПЛЕНИЕ ФОТО ===== */

    function handlePhoto(event) {

        const file = event.target.files[0];

        if (
            !file ||
            isSending ||
            !event.target.isConnected
        ) return;

        if (!file.type.startsWith("image/")) {

            showEditorNotice(
                "Пожалуйста, выбери изображение ♡"
            );

            event.target.value = "";

            return;
        }

        if (file.size > 10 * 1024 * 1024) {

            showEditorNotice(
                "Выбери фотографию размером до 10 МБ ♡"
            );

            event.target.value = "";

            return;
        }

        clearPhoto();

        photoFile = file;

        photoUrl = URL.createObjectURL(file);

        updatePhotoPreview();

        hideEditorNotice();
    }

    function clearPhoto() {

        if (photoUrl) {
            URL.revokeObjectURL(photoUrl);
        }

        photoUrl = null;
        photoFile = null;
    }

    function updatePhotoPreview() {

        const preview =
            root.querySelector("#mail-photo-preview");

        const image =
            root.querySelector("#mail-preview-image");

        const input =
            root.querySelector("#mail-photo");

        const button =
            root.querySelector("#mail-attach-button");

        if (!preview || !image) return;

        preview.hidden = !photoUrl;

        if (photoUrl) {

            image.src = photoUrl;

        } else {

            image.removeAttribute("src");

            if (input) input.value = "";
        }

        if (button) {

            button.classList.toggle(
                "active",
                Boolean(photoUrl)
            );
        }
    }


    /* ===== ПИСЬМО В БУДУЩЕЕ ===== */

    function updateFutureFields() {

        const fields =
            root.querySelector("#mail-future-fields");

        const button =
            root.querySelector("#mail-future-button");

        if (!fields || !button) return;

        fields.hidden = !draft.future;

        button.classList.toggle(
            "active",
            draft.future
        );

        button.setAttribute(
            "aria-pressed",
            String(draft.future)
        );
    }


    /* ===== ВРЕМЕННЫЙ ЧЕРНОВИК ===== */

    function saveEditorState() {

        if (!root) return;

        const subject =
            root.querySelector("#mail-subject");

        const message =
            root.querySelector("#mail-message");

        const bedtime =
            root.querySelector("#mail-bedtime");

        const date =
            root.querySelector("#mail-future-date");

        if (subject) draft.subject = subject.value;
        if (message) draft.message = message.value;
        if (bedtime) draft.bedtime = bedtime.checked;
        if (date) draft.date = date.value;
    }

    function renderDrafts(content) {

        const hasDraft =
            draft.subject.trim() ||
            draft.message.trim() ||
            photoFile;

        if (!hasDraft) {

            content.innerHTML = renderEmpty(
                "document",
                "Черновики",
                "Здесь будут ждать своего часа незаконченные письма. ♡"
            );

            return;
        }

        content.innerHTML = `
            <section class="mail-panel">

                <h3 class="mail-panel-title">
                    ${icon("document")}
                    Черновики
                </h3>

                <div class="mail-letter-list">

                    <button
                        type="button"
                        id="mail-open-draft"
                        class="mail-letter-card"
                        style="width:100%;color:inherit"
                    >

                        <img
                            src="${envelopePath}${
                                envelopes[selectedEnvelope].file
                            }"
                            alt="Конверт черновика"
                        >

                        <div class="mail-letter-info">

                            <p
                                id="mail-draft-title"
                                class="mail-letter-subject"
                            ></p>

                            <p class="mail-letter-date">
                                Продолжить письмо ♡
                            </p>

                        </div>

                    </button>

                </div>

                <p class="mail-notice">
                    Пока черновик хранится только
                    до обновления страницы.
                </p>

            </section>
        `;

        content.querySelector("#mail-draft-title")
            .textContent =
                draft.subject.trim() ||
                "Письмо без темы";

        content.querySelector("#mail-open-draft")
            .addEventListener("click", () => {

                switchTab("compose");
            });
    }


    /* ===== ПУСТЫЕ ПОЧТОВЫЕ ВКЛАДКИ ===== */

    function renderEmpty(iconName, title, text) {

        return `
            <section class="mail-panel">

                <h3 class="mail-panel-title">
                    ${icon(iconName)}
                    ${title}
                </h3>

                <div class="mail-empty">

                    <img
                        src="${decorPath}mail_paw.png"
                        alt=""
                    >

                    <p>${text}</p>

                </div>

            </section>
        `;
    }


    /* ===== НАСТОЯЩАЯ ОТПРАВКА ПИСЬМА ===== */

    async function sendLetter() {

        if (isSending) return;

        saveEditorState();

        // Проверяем содержимое письма

        if (!draft.message.trim() && !photoFile) {

            showEditorNotice(
                "Напиши хотя бы несколько нежных слов. ♡"
            );

            return;
        }


        // Фотографии подключим отдельно

        if (photoFile) {

            showEditorNotice(
                "Отправка фотографий пока не подключена. Убери фотографию, чтобы отправить текстовое письмо. ♡"
            );

            return;
        }


        // Отложенную доставку подключим отдельно

        if (draft.future) {

            showEditorNotice(
                "Письма в будущее пока не подключены. Отключи эту функцию для обычной отправки. ♡"
            );

            return;
        }


        // Письма перед сном подключим отдельно

        if (draft.bedtime) {

            showEditorNotice(
                "Письма перед сном пока не подключены. Отключи переключатель для обычной отправки. ♡"
            );

            return;
        }


        // Проверяем доступность почтового модуля

        if (
            typeof MailAPI === "undefined" ||
            typeof MailAPI.sendLetter !== "function"
        ) {

            showEditorNotice(
                "Не удалось подключиться к нашей почте. ♡"
            );

            return;
        }


        // Проверяем авторизованный профиль

        if (
            typeof MailAuth === "undefined" ||
            typeof MailAuth.getProfile !== "function"
        ) {

            showEditorNotice(
                "Необходимо снова войти в нашу почту. ♡"
            );

            return;
        }

        const profile = MailAuth.getProfile();

        if (
            !profile ||
            profile.character !== sender
        ) {

            showEditorNotice(
                "Не удалось подтвердить твой аккаунт. Войди в почту ещё раз. ♡"
            );

            return;
        }


        // Запоминаем текущую сессию интерфейса

        const currentSessionVersion =
            sessionVersion;


        // Получаем элементы редактора

        const button =
            root.querySelector("#mail-send");

        const editorPage =
            root.querySelector(".mail-page");

        if (
            !button ||
            !editorPage ||
            button.disabled
        ) return;

        const originalContent = button.innerHTML;

        const controls = Array.from(
            editorPage.querySelectorAll(
                "button, input, textarea"
            )
        );

        const previousStates = controls.map(
            control => ({
                control,
                disabled: control.disabled
            })
        );


        // Подготавливаем содержимое письма

        const letter = {

            subject: draft.subject,

            message: draft.message,

            envelope:
                envelopes[selectedEnvelope].type
        };


        // Проверяем актуальность сессии

        function isCurrentSession() {

            const currentProfile =
                MailAuth.getProfile();

            return Boolean(

                editorPage.isConnected &&

                currentSessionVersion === sessionVersion &&

                currentProfile &&

                currentProfile.id === profile.id
            );
        }


        // Блокируем повторную отправку

        isSending = true;

        controls.forEach(control => {
            control.disabled = true;
        });

        button.innerHTML = `
            ${icon("plane")}
            <span>Отправляем письмо... ♡</span>
        `;

        hideEditorNotice();


        try {

            // Сохраняем настоящее письмо в Supabase

            await MailAPI.sendLetter(letter);


            // Проверяем актуальность интерфейса

            if (!isCurrentSession()) return;


            // Очищаем редактор после успешной отправки

            draft = createEmptyDraft();

            selectedEnvelope = 0;

            clearPhoto();

            renderTab();


            // Показываем подтверждение

            showEditorNotice(
                "Письмо отправлено с любовью! ♡"
            );

        } catch (error) {

            // При ошибке письмо остаётся в редакторе

            if (isCurrentSession()) {

                showEditorNotice(
                    error.message ||
                    "Не удалось отправить письмо. Попробуй ещё раз. ♡"
                );

            }

        } finally {

            // Старый запрос не должен менять
            // состояние новой сессии

            if (
                currentSessionVersion === sessionVersion
            ) {

                isSending = false;
            }

            previousStates.forEach(item => {

                item.control.disabled =
                    item.disabled;

            });

            button.innerHTML = originalContent;
        }
    }


    /* ===== БЫСТРЫЕ ЗНАКИ ВНИМАНИЯ ===== */

    function renderQuickActions() {

        return `
            <section class="mail-panel">

                <h3 class="mail-quick-title">
                    Быстрые знаки внимания ♡
                </h3>

                <div class="mail-quick-actions">

                    <button
                        type="button"
                        class="mail-quick-button"
                        data-action="kiss"
                    >

                        <img
                            src="${decorPath}mail_kiss.png"
                            alt=""
                        >

                        <span>
                            Воздушный<br>поцелуй ♡
                        </span>

                    </button>

                    <button
                        type="button"
                        class="mail-quick-button"
                        data-action="hug"
                    >

                        <img
                            src="${decorPath}mail_hug.png"
                            alt=""
                        >

                        <span>
                            Обнимашки ♡
                        </span>

                    </button>

                    <button
                        type="button"
                        class="mail-quick-button"
                        data-action="miss"
                    >

                        <img
                            src="${decorPath}mail_miss_you.png"
                            alt=""
                        >

                        <span>
                            Скучаю ♡
                        </span>

                    </button>

                </div>

            </section>
        `;
    }

    function quickAction(action) {

        if (isSending) return;

        const messages = {

            kiss: "Воздушный поцелуй 💋",

            hug: "Нежные обнимашки ♡",

            miss: "Очень скучаю по тебе 🐾"
        };

        if (!messages[action]) return;

        showNotice(
            messages[action] +
            " Пока это предварительный просмотр. " +
            "Настоящую отправку знаков внимания подключим позже."
        );
    }


    /* ===== СЛУЖЕБНЫЕ СООБЩЕНИЯ ===== */

    function showNotice(message) {

        const notice =
            root.querySelector("#mail-notice");

        if (!notice) return;

        notice.textContent = message;
        notice.hidden = false;
    }

    function hideNotice() {

        const notice =
            root.querySelector("#mail-notice");

        if (notice) notice.hidden = true;
    }

    function showEditorNotice(message) {

        const notice =
            root.querySelector("#mail-editor-notice");

        if (!notice) return;

        notice.textContent = message;
        notice.hidden = false;
    }

    function hideEditorNotice() {

        const notice =
            root.querySelector("#mail-editor-notice");

        if (notice) notice.hidden = true;
    }


    /* ===== ПУБЛИЧНЫЙ ИНТЕРФЕЙС ===== */

    return {
        open,
        refreshUnreadCount
    };

})();

/* =========================================
   КОНЕЦ ПРОГРАММНОГО МОДУЛЯ
   ========================================= */
