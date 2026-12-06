/* =========================================
   НАША МАЛЕНЬКАЯ ПОЧТА
   Защищённая авторизация
   Версия 1
   ========================================= */

const MailAuth = (() => {

    let root = null;
    let client = null;
    let currentProfile = null;
    let subscription = null;
    let revision = 0;

    /* ===== ЗАПУСК АВТОРИЗАЦИИ ===== */

    async function init(container) {

        root = container;
        client = window.mailSupabase;

        if (!root) return;

        if (!client) {

            root.textContent =
                "Не удалось подключиться к нашей почте. ♡";

            return;
        }

        renderLoading();

        if (subscription) {
            subscription.unsubscribe();
        }

        const { data } =
            client.auth.onAuthStateChange(
                (event, session) => {

                    if (event === "TOKEN_REFRESHED") {
                        return;
                    }

                    const version = ++revision;

                    setTimeout(() => {

                        if (version === revision) {
                            handleSession(session, version);
                        }

                    }, 0);
                }
            );

        subscription = data.subscription;
    }


    /* ===== ПРОВЕРКА СЕССИИ ===== */

    async function handleSession(session, version) {

        if (version !== revision) return;

        if (!session || !session.user) {

            currentProfile = null;

            renderLogin();

            return;
        }

        if (
            currentProfile &&
            currentProfile.id === session.user.id
        ) {
            return;
        }

        currentProfile = null;

        renderLoading();

        try {

            const { data, error } = await client
                .from("profiles")
                .select("id, character")
                .eq("id", session.user.id)
                .single();

            if (version !== revision) return;

            if (error || !data) {

                renderAccessDenied();

                return;
            }

            if (
                data.character !== "Котёнок" &&
                data.character !== "Кошечка"
            ) {

                renderAccessDenied();

                return;
            }

            currentProfile = data;

            openMail();

        } catch (error) {

            if (version !== revision) return;

            renderAccessDenied();
        }
    }


    /* ===== ОБЩЕЕ ОФОРМЛЕНИЕ ===== */

    function renderFrame(content) {

        root.innerHTML = `
            <div class="mail-page">

                <div class="mail-banner">

                    <img
                        src="../images/mail/mail_desk.png"
                        alt="Наш уютный письменный столик"
                    >

                </div>

                <h2 class="mail-title">
                    ♡ Наша маленькая почта ♡
                </h2>

                <div class="mail-ribbon">

                    <img
                        src="../images/mail/decorations/mail_bow.png"
                        alt=""
                    >

                </div>

                <div class="mail-intro">

                    <img
                        class="mail-decor-paw"
                        src="../images/mail/decorations/mail_paw.png"
                        alt=""
                    >

                    <p>
                        Даже когда мы далеко,
                        наши письма всегда находят
                        дорогу друг к другу. ♡
                    </p>

                    <img
                        class="mail-decor-paw"
                        src="../images/mail/decorations/mail_paw.png"
                        alt=""
                    >

                </div>

                ${content}

            </div>
        `;
    }


    /* ===== ЭКРАН ЗАГРУЗКИ ===== */

    function renderLoading() {

        renderFrame(`
            <section class="mail-panel mail-auth-panel">

                <div class="mail-auth-lock">
                    💌
                </div>

                <h3 class="mail-auth-title">
                    Открываем нашу почту...
                </h3>

                <p class="mail-auth-description">
                    Ещё маленькое мгновение ♡
                </p>

            </section>
        `);
    }


    /* ===== ФОРМА ВХОДА ===== */

    function renderLogin() {

        renderFrame(`
            <section class="mail-panel mail-auth-panel">

                <div class="mail-auth-lock">
                    🔐
                </div>

                <h3 class="mail-auth-title">
                    Вход в нашу маленькую почту
                </h3>

                <p class="mail-auth-description">
                    Маленький уголок,
                    который принадлежит
                    только нам двоим. ♡
                </p>

                <form id="mail-login-form">

                    <label
                        class="mail-auth-label"
                        for="mail-login-email"
                    >
                        Электронная почта
                    </label>

                    <input
                        id="mail-login-email"
                        class="mail-input"
                        type="email"
                        placeholder="Твоя электронная почта"
                        autocomplete="username"
                        required
                    >

                    <label
                        class="mail-auth-label"
                        for="mail-login-password"
                    >
                        Пароль
                    </label>

                    <input
                        id="mail-login-password"
                        class="mail-input"
                        type="password"
                        placeholder="Твой пароль"
                        autocomplete="current-password"
                        required
                    >

                    <label class="mail-auth-show-password">

                        <input
                            type="checkbox"
                            id="mail-show-password"
                        >

                        Показать пароль

                    </label>

                    <div class="mail-send-row">

                        <button
                            type="submit"
                            id="mail-login-button"
                            class="mail-send-button"
                        >
                            Открыть нашу почту ♡
                        </button>

                    </div>

                    <div
                        id="mail-auth-notice"
                        class="mail-notice"
                        role="status"
                        hidden
                    ></div>

                </form>

            </section>
        `);

        root.querySelector("#mail-login-form")
            .addEventListener("submit", login);

        root.querySelector("#mail-show-password")
            .addEventListener("change", event => {

                const password =
                    root.querySelector(
                        "#mail-login-password"
                    );

                password.type =
                    event.target.checked
                        ? "text"
                        : "password";
            });
    }


    /* ===== ВХОД В АККАУНТ ===== */

    async function login(event) {

        event.preventDefault();

        const email = root.querySelector(
            "#mail-login-email"
        ).value.trim();

        const passwordInput = root.querySelector(
            "#mail-login-password"
        );

        const password = passwordInput.value;

        const button = root.querySelector(
            "#mail-login-button"
        );

        const notice = root.querySelector(
            "#mail-auth-notice"
        );

        button.disabled = true;

        button.textContent =
            "Открываем почту... ♡";

        notice.hidden = true;

        try {

            const { error } =
                await client.auth.signInWithPassword({
                    email,
                    password
                });

            if (error) {

                notice.textContent =
                    "Не удалось войти. Проверь почту и пароль или попробуй немного позже. ♡";

                notice.hidden = false;

                return;
            }

            passwordInput.value = "";

        } catch (error) {

            notice.textContent =
                "Не удалось подключиться. Попробуй ещё раз. ♡";

            notice.hidden = false;

        } finally {

            button.disabled = false;

            button.textContent =
                "Открыть нашу почту ♡";
        }
    }


    /* ===== ДОСТУП ЗАПРЕЩЁН ===== */

    function renderAccessDenied() {

        renderFrame(`
            <section class="mail-panel mail-auth-panel">

                <div class="mail-auth-lock">
                    🔒
                </div>

                <h3 class="mail-auth-title">
                    Наша почта закрыта
                </h3>

                <p class="mail-auth-description">
                    Не удалось подтвердить профиль
                    Котёнка или Кошечки. ♡
                </p>

                <button
                    type="button"
                    id="mail-denied-logout"
                    class="mail-return-button"
                >
                    Вернуться ко входу
                </button>

                <div
                    id="mail-auth-notice"
                    class="mail-notice"
                    role="status"
                    hidden
                ></div>

            </section>
        `);

        root.querySelector("#mail-denied-logout")
            .addEventListener("click", logout);
    }


    /* ===== ОТКРЫТИЕ ЛИЧНОЙ ПОЧТЫ ===== */

    function openMail() {

        if (!currentProfile) return;

        if (
            typeof LittleMail === "undefined" ||
            typeof LittleMail.open !== "function"
        ) {

            root.textContent =
                "Не удалось загрузить нашу почту. ♡";

            return;
        }

        const character =
            currentProfile.character;

        localStorage.setItem(
            "selectedCharacter",
            character
        );

        LittleMail.open(root, character);

        const accountPanel =
            document.createElement("div");

        accountPanel.className =
            "mail-account-panel";

        accountPanel.innerHTML = `
            <span class="mail-account-name">
                🔐 Ты вошёл в почту как:
                <strong id="mail-account-character"></strong>
            </span>

            <button
                type="button"
                id="mail-logout-button"
                class="mail-logout-button"
            >
                Выйти ♡
            </button>
        `;

        const page =
            root.querySelector(".mail-page");

        const navigation =
            root.querySelector(".mail-navigation");

        if (page && navigation) {

            page.insertBefore(
                accountPanel,
                navigation
            );

        } else {

            root.appendChild(accountPanel);
        }

        accountPanel.querySelector(
            "#mail-account-character"
        ).textContent = character;

        accountPanel.querySelector(
            "#mail-logout-button"
        ).addEventListener("click", logout);
    }


    /* ===== ВЫХОД ИЗ АККАУНТА ===== */

    async function logout() {

        const button =
            root.querySelector("#mail-logout-button") ||
            root.querySelector("#mail-denied-logout");

        if (button) button.disabled = true;

        try {

            const { error } =
                await client.auth.signOut({
                    scope: "local"
                });

            if (error) throw error;

            currentProfile = null;

            window.location.reload();

        } catch (error) {

            if (button) button.disabled = false;

            alert(
                "Не удалось выйти из аккаунта. Попробуй ещё раз. ♡"
            );
        }
    }


    /* ===== ТЕКУЩИЙ ПРОФИЛЬ ===== */

    function getProfile() {

        return currentProfile
            ? { ...currentProfile }
            : null;
    }


    /* ===== ПУБЛИЧНЫЙ ИНТЕРФЕЙС ===== */

    return {
        init,
        getProfile,
        logout
    };

})();

/* =========================================
   КОНЕЦ МОДУЛЯ АВТОРИЗАЦИИ
   ========================================= */
