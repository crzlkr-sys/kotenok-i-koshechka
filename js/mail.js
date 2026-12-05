/* =========================================
   НАША МАЛЕНЬКАЯ ПОЧТА
   Оформление почтового раздела
   ========================================= */

.mail-page {
    --mail-text: #85436f;
    --mail-heading: #a14c85;
    --mail-border: #ead4e4;
    --mail-pink: #e879ad;
    --mail-light: #fff7fc;

    width: 100%;
    max-width: 900px;
    margin: 0 auto;
    padding: 10px;
    box-sizing: border-box;
    background: linear-gradient(
        160deg,
        #fff8fc,
        #fceef8,
        #fff5fa
    );
    border-radius: 25px;
    color: var(--mail-text);
    font-family: Georgia, "Times New Roman", serif;
    text-align: center;
}

.mail-page *,
.mail-page *::before,
.mail-page *::after {
    box-sizing: border-box;
}

.mail-page button,
.mail-page input,
.mail-page textarea {
    font-family: inherit;
}

.mail-page button {
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}

.mail-page button:focus-visible,
.mail-page input:focus-visible,
.mail-page textarea:focus-visible {
    outline: 2px solid #d783b6;
    outline-offset: 3px;
}

/* ===== ПИСЬМЕННЫЙ СТОЛИК ===== */

.mail-banner {
    width: 100%;
    overflow: hidden;
    border: 4px solid #f5dce9;
    border-radius: 24px;
}

.mail-banner img {
    display: block;
    width: 100%;
    height: auto;
}

/* ===== ЗАГОЛОВОК ===== */

.mail-title {
    margin: 12px 0 4px;
    color: var(--mail-heading);
    font-size: clamp(22px, 5vw, 36px);
    font-weight: bold;
    line-height: 1.25;
}

/* ===== БАНТИК И ЛЕНТОЧКА ===== */

.mail-ribbon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48%;
    margin: 0 auto;
}

.mail-ribbon::before,
.mail-ribbon::after {
    content: "";
    flex: 1;
    height: 2px;
    background: linear-gradient(
        90deg,
        transparent,
        #b96c9e
    );
}

.mail-ribbon::after {
    transform: rotate(180deg);
}

.mail-ribbon img {
    width: 42px;
    height: 32px;
    object-fit: contain;
}

/* ===== РОМАНТИЧЕСКАЯ ПОДПИСЬ ===== */

.mail-intro {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin: 6px 8px 20px;
}

.mail-intro p {
    flex: 1;
    margin: 0;
    font-size: clamp(14px, 3.5vw, 21px);
    font-style: italic;
    line-height: 1.5;
}

.mail-decor-paw {
    width: 32px;
    height: 32px;
    object-fit: contain;
    opacity: 0.65;
    flex-shrink: 0;
}

.mail-intro .mail-decor-paw:first-child {
    transform: rotate(-20deg);
}

.mail-intro .mail-decor-paw:last-child {
    transform: rotate(20deg);
}

/* ===== НАВИГАЦИЯ ПОЧТЫ ===== */

.mail-navigation {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin: 15px 0;
}

.mail-tab {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    flex: 0 1 calc((100% - 20px) / 3);
    min-width: 0;
    min-height: 60px;
    padding: 10px 6px;
    border: 1px solid var(--mail-border);
    border-radius: 20px;
    background: #fff8fc;
    color: var(--mail-text);
    font-size: clamp(13px, 3vw, 19px);
    line-height: 1.2;
    box-shadow: 0 3px 7px #b978a112;
}

.mail-tab:nth-child(4),
.mail-tab:nth-child(5) {
    flex-basis: 41%;
}

.mail-tab.active {
    background: linear-gradient(
        145deg,
        #fce1f3,
        #efb4df
    );
    border-color: #e4a5d2;
    box-shadow: 0 0 0 4px #ffffff90;
}

.mail-tab-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 27px;
    flex-shrink: 0;
    font-size: 25px;
    color: var(--mail-heading);
}

.mail-tab-icon svg {
    width: 100%;
    height: 100%;
}

/* ===== СЧЁТЧИК НЕПРОЧИТАННЫХ ===== */

.mail-badge {
    position: absolute;
    top: -5px;
    right: 7px;
    min-width: 23px;
    height: 23px;
    padding: 2px 6px;
    border-radius: 50px;
    background: #ed6b9c;
    color: white;
    font-size: 14px;
    line-height: 19px;
    text-align: center;
}

.mail-badge[hidden] {
    display: none;
}

/* ===== РАЗДЕЛИТЕЛЬ С ЛАПКОЙ ===== */

.mail-divider {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48%;
    gap: 9px;
    margin: 18px auto;
}

.mail-divider::before,
.mail-divider::after {
    content: "";
    flex: 1;
    height: 2px;
    background: linear-gradient(
        90deg,
        transparent,
        #d89ac6
    );
}

.mail-divider::after {
    transform: rotate(180deg);
}

.mail-divider img {
    width: 24px;
    height: 24px;
    object-fit: contain;
    opacity: 0.7;
}

/* ===== ОСНОВНЫЕ ПАНЕЛИ ===== */

.mail-panel {
    margin: 12px 0;
    padding: 13px;
    background: #fff8fc85;
    border: 1px solid var(--mail-border);
    border-radius: 23px;
    box-shadow: 0 3px 12px #b978a109;
}

.mail-panel-title {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0 0 14px;
    color: var(--mail-heading);
    font-size: clamp(20px, 4.5vw, 28px);
    text-align: left;
}

.mail-panel-title svg {
    width: 30px;
    height: 30px;
    flex-shrink: 0;
}

/* ===== РЕДАКТОР ПИСЬМА ===== */

.mail-editor {
    padding: 10px;
    border: 1px solid var(--mail-border);
    border-radius: 20px;
    background: #ffffff30;
}

.mail-addresses {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-bottom: 12px;
}

.mail-address {
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
    font-size: 16px;
}

.mail-address label {
    flex-shrink: 0;
}

.mail-address-value {
    flex: 1;
    min-width: 0;
    padding: 9px 5px;
    background: #fff9fd;
    border: 1px solid var(--mail-border);
    border-radius: 12px;
    font-size: 15px;
    font-weight: bold;
    text-align: center;
}

.mail-input,
.mail-textarea {
    display: block;
    width: 100%;
    margin: 0;
    padding: 10px 12px;
    border: 1px solid #e6d2e0;
    border-radius: 12px;
    background: #fffafd;
    color: var(--mail-text);
    font-family: inherit;
    font-size: 16px;
    outline: none;
}

.mail-input::placeholder,
.mail-textarea::placeholder {
    color: #b19aad;
}

.mail-input:focus,
.mail-textarea:focus {
    border-color: #d78cbf;
    box-shadow: 0 0 0 3px #f4d5e940;
}

.mail-textarea-wrap {
    position: relative;
    margin-top: 10px;
}

.mail-textarea {
    min-height: 170px;
    padding-bottom: 45px;
    resize: vertical;
    line-height: 1.6;
}

.mail-textarea-paw {
    position: absolute;
    right: 13px;
    bottom: 12px;
    width: 32px;
    height: 32px;
    object-fit: contain;
    opacity: 0.45;
    pointer-events: none;
}

/* ===== ОФОРМЛЕНИЕ ПИСЬМА ===== */

.mail-envelope-title {
    margin: 15px 0 10px;
    color: var(--mail-heading);
    font-size: clamp(18px, 4vw, 24px);
    font-weight: bold;
    text-align: left;
}

.mail-envelopes {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 8px;
}

.mail-envelope {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    padding: 6px;
    aspect-ratio: 1.35;
    background: #fff9fd;
    border: 2px solid #eddfeb;
    border-radius: 14px;
    box-shadow: 0 3px 6px #b978a110;
}

.mail-envelope img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
}

.mail-envelope.selected {
    border-color: #ad4b90;
    background: #fff0fa;
    box-shadow: 0 0 0 2px #e8badb;
}

/* ===== ДОПОЛНИТЕЛЬНЫЕ ВОЗМОЖНОСТИ ===== */

.mail-options {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 18px;
}

.mail-option {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 0;
    min-height: 64px;
    padding: 8px 5px;
    border: 1px solid var(--mail-border);
    border-radius: 18px;
    background: #fff8fc;
    color: var(--mail-text);
    font-size: clamp(12px, 3vw, 16px);
    line-height: 1.3;
    box-shadow: 0 3px 6px #b978a110;
}

.mail-option-icon {
    display: inline-flex;
    width: 24px;
    height: 24px;
    flex-shrink: 0;
    font-size: 23px;
}

.mail-option-icon svg {
    width: 100%;
    height: 100%;
}

.mail-option.active {
    background: #f9dff0;
    border-color: #d99bc6;
}

/* ===== ПЕРЕКЛЮЧАТЕЛЬ ПЕРЕД СНОМ ===== */

.mail-switch {
    position: relative;
    display: inline-block;
    width: 34px;
    height: 19px;
    flex-shrink: 0;
}

.mail-switch input {
    position: absolute;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
    z-index: 1;
}

.mail-switch-track {
    position: absolute;
    inset: 0;
    background: #dfd1dc;
    border: 1px solid #cdb9c8;
    border-radius: 30px;
}

.mail-switch-track::before {
    content: "";
    position: absolute;
    width: 15px;
    height: 15px;
    left: 1px;
    top: 1px;
    background: #fff;
    border-radius: 50%;
}

.mail-switch input:checked + .mail-switch-track {
    background: #df83b6;
    border-color: #ce70a5;
}

.mail-switch input:checked + .mail-switch-track::before {
    transform: translateX(15px);
}

.mail-switch input:focus-visible + .mail-switch-track {
    outline: 2px solid #ad4b90;
    outline-offset: 3px;
}

/* ===== ДОПОЛНИТЕЛЬНЫЕ ПОЛЯ ===== */

.mail-extra {
    margin-top: 12px;
    padding: 12px;
    background: #fff5fb;
    border: 1px solid var(--mail-border);
    border-radius: 14px;
    text-align: left;
    font-size: 14px;
}

.mail-extra[hidden] {
    display: none;
}

.mail-extra input {
    max-width: 100%;
}

.mail-extra label {
    display: block;
    margin-bottom: 8px;
}

.mail-attachment-preview {
    display: block;
    max-width: 100%;
    max-height: 180px;
    margin: 10px auto;
    object-fit: contain;
    border-radius: 12px;
}

/* ===== КНОПКА ОТПРАВКИ ===== */

.mail-send-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin: 22px 0 5px;
}

.mail-send-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    flex: 1;
    max-width: 560px;
    min-height: 55px;
    padding: 13px 10px;
    border: 1px solid #d66a9f;
    border-radius: 40px;
    background: linear-gradient(
        180deg,
        #ff92bd,
        #db609b
    );
    color: white;
    font-size: clamp(16px, 4vw, 25px);
    line-height: 1.3;
    box-shadow: inset 0 1px 2px #ffffff60;
}

.mail-send-button svg {
    width: 26px;
    height: 26px;
    flex-shrink: 0;
}

.mail-send-button:disabled {
    opacity: 0.55;
    cursor: not-allowed;
}

.mail-send-row .mail-decor-paw:first-child {
    transform: rotate(-20deg);
}

.mail-send-row .mail-decor-paw:last-child {
    transform: rotate(20deg);
}

/* ===== БЫСТРЫЕ ЗНАКИ ВНИМАНИЯ ===== */

.mail-quick-title {
    margin: 0 0 15px;
    color: var(--mail-heading);
    font-size: clamp(19px, 4.5vw, 27px);
}

.mail-quick-actions {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
}

.mail-quick-button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-width: 0;
    min-height: 100px;
    padding: 12px 5px;
    background: #fff7fc;
    border: 1px solid var(--mail-border);
    border-radius: 24px;
    color: var(--mail-text);
    font-size: clamp(13px, 3.3vw, 19px);
    line-height: 1.25;
    box-shadow: 0 3px 7px #b978a110;
}

.mail-quick-button img {
    display: block;
    width: 43px;
    height: 43px;
    object-fit: contain;
}

/* ===== СПИСКИ ПИСЕМ ===== */

.mail-letter-list {
    display: grid;
    gap: 12px;
}

.mail-letter-card {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    border: 1px solid var(--mail-border);
    border-radius: 16px;
    background: #fff9fd;
    text-align: left;
}

.mail-letter-card img {
    width: 65px;
    height: 55px;
    object-fit: contain;
    flex-shrink: 0;
}

.mail-letter-info {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
}

.mail-letter-subject {
    margin: 0 0 5px;
    font-size: 17px;
    font-weight: bold;
}

.mail-letter-date {
    margin: 0;
    color: #b28ba7;
    font-size: 12px;
}

.mail-letter-card.unread {
    background: #fce7f5;
    border-color: #dca2cb;
}

.mail-empty {
    padding: 30px 12px;
    text-align: center;
    color: #a77a99;
    font-size: 16px;
    line-height: 1.6;
}

.mail-empty img {
    display: block;
    width: 55px;
    height: 55px;
    margin: 0 auto 15px;
    object-fit: contain;
    opacity: 0.55;
}

/* ===== СЛУЖЕБНЫЕ СООБЩЕНИЯ ===== */

.mail-notice {
    margin-top: 12px;
    padding: 12px;
    border: 1px solid #e8c9de;
    border-radius: 14px;
    background: #fce9f5;
    color: var(--mail-text);
    font-size: 14px;
    line-height: 1.5;
}

.mail-notice[hidden] {
    display: none;
}

/* ===== МОБИЛЬНАЯ АДАПТАЦИЯ ===== */

@media (max-width: 480px) {

    .mail-page {
        padding: 6px;
        border-radius: 18px;
    }

    .mail-banner {
        border-width: 3px;
        border-radius: 19px;
    }

    .mail-intro {
        gap: 7px;
        margin-left: 2px;
        margin-right: 2px;
    }

    .mail-decor-paw {
        width: 25px;
        height: 25px;
    }

    .mail-navigation {
        gap: 7px;
    }

    .mail-tab {
        flex-basis: calc((100% - 14px) / 3);
        gap: 5px;
        min-height: 52px;
        padding: 8px 4px;
        border-radius: 15px;
    }

    .mail-tab-icon {
        width: 20px;
        font-size: 20px;
    }

    .mail-panel {
        padding: 9px;
        border-radius: 19px;
    }

    .mail-editor {
        padding: 8px;
    }

    .mail-addresses {
        gap: 6px;
    }

    .mail-address {
        gap: 4px;
        font-size: 13px;
    }

    .mail-address-value {
        font-size: 13px;
        padding: 8px 3px;
    }

    .mail-envelopes {
        gap: 5px;
    }

    .mail-envelope {
        padding: 3px;
        border-radius: 10px;
    }

    .mail-options {
        gap: 5px;
    }

    .mail-option {
        flex-direction: column;
        min-height: 78px;
        padding: 7px 3px;
        border-radius: 14px;
    }

    .mail-option-icon {
        width: 22px;
        height: 22px;
    }

    .mail-send-row {
        gap: 7px;
    }

    .mail-quick-actions {
        gap: 6px;
    }

    .mail-quick-button {
        min-height: 95px;
        border-radius: 18px;
    }

    .mail-quick-button img {
        width: 36px;
        height: 36px;
    }
}

/* ===== ОСОБЕННО УЗКИЕ ЭКРАНЫ ===== */

@media (max-width: 360px) {

    .mail-tab {
        flex-direction: column;
        font-size: 12px;
    }

    .mail-addresses {
        grid-template-columns: 1fr;
    }

    .mail-send-row .mail-decor-paw {
        width: 18px;
        height: 18px;
    }

    .mail-send-button {
        font-size: 15px;
    }

    .mail-quick-button {
        font-size: 12px;
    }
}

/* ===== КОМПЬЮТЕРНАЯ ВЕРСИЯ ===== */

@media (min-width: 768px) {

    .mail-page {
        padding: 18px;
    }

    .mail-panel {
        padding: 20px;
    }

    .mail-textarea {
        min-height: 230px;
    }

    .mail-decor-paw {
        width: 40px;
        height: 40px;
    }

    .mail-envelope {
        padding: 10px;
    }

    .mail-quick-button {
        min-height: 125px;
    }

    .mail-quick-button img {
        width: 52px;
        height: 52px;
    }
}

@media (hover: hover) {

    .mail-tab:hover,
    .mail-option:hover,
    .mail-quick-button:hover {
        background: #fce4f4;
        border-color: #dca3cc;
    }

    .mail-envelope:hover {
        border-color: #d18bbd;
    }

    .mail-send-button:hover:not(:disabled) {
        background: linear-gradient(
            180deg,
            #ff83b5,
            #cf518e
        );
    }
}

/* ===== КОНЕЦ ОФОРМЛЕНИЯ ПОЧТЫ ===== */
