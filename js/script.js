
// Выбранный персонаж
let selectedCharacter = "";

// Выбор персонажа
function selectCharacter(name) {
  selectedCharacter = name;

  document.querySelectorAll(".character").forEach(card => {
    card.classList.remove("selected");
  });

  const selectedCard = document.querySelector(
    `[data-character="${name}"]`
  );

  if (selectedCard) {
    selectedCard.classList.add("selected");
  }

  const message = document.getElementById("welcome-message");

  if (message) {
    message.textContent =
      name === "Котёнок"
        ? "Привет, Котёнок! Добро пожаловать домой 🐱"
        : "Привет, Кошечка! Добро пожаловать домой 🎀";
  }

  document.getElementById("enter-button").disabled = false;
}

// Вход во внутреннюю комнату
function enterHome() {
  if (!selectedCharacter) return;

  localStorage.setItem("selectedCharacter", selectedCharacter);

  const characterImage =
    selectedCharacter === "Котёнок"
      ? "images/05_boy_kitten.png"
      : "images/06_girl_kitten.png";

  document.getElementById("app").innerHTML = `
    <div class="home-page">

      <header class="home-header">
        <p>НАШ МАЛЕНЬКИЙ МИР ♡</p>
        <h1>Наша уютная комнатка 🏡</h1>
        <p>С возвращением, ${selectedCharacter}!</p>
      </header>

      <section class="room">

        <div class="room-window">
          <div class="room-decoration">
            <span>🪟</span>
            <span>🌷</span>
            <span>🕯️</span>
          </div>
          <div class="room-furniture">
            🛋️　🧸　📚
          </div>
        </div>

        <div class="room-character">
          <img
            src="${characterImage}"
            alt="${selectedCharacter}">
        </div>

        <h2>Ты уже дома 💗</h2>

        <p>
          Здесь тепло, уютно и всегда ждут друг друга.
        </p>

      </section>

      <section class="home-navigation">

        <h2>Куда отправимся?</h2>

        <button onclick="showSection('Почта')">
          💌 Наша почта
        </button>

        <button onclick="showSection('Воспоминания')">
          📖 Воспоминания
        </button>

        <button onclick="showSection('Наше будущее')">
          🌷 Наше будущее
        </button>

        <button onclick="showSection('Играем')">
          🎮 Играем
        </button>

        <button onclick="showSection('Наш дом')">
          🏡 Наш дом
        </button>

        <button onclick="showSection('Отдых вместе')">
          ☁️ Отдых вместе
        </button>

      </section>

      <section id="room-content" class="room-content">
        <p>Выбери, куда хочешь заглянуть ♡</p>
      </section>

      <button class="back-button" onclick="returnHome()">
        ← Вернуться на главный экран
      </button>

      <footer>
        Сделано с любовью для двоих ♡
      </footer>

    </div>
  `;
}

// Открытие разделов
function showSection(section) {
  const content = document.getElementById("room-content");

  const descriptions = {
    "Почта": "Здесь появится наша личная почта, где мы сможем писать друг другу письма 💌",
    "Воспоминания": "Здесь будут храниться наши фотографии и самые тёплые моменты 📖",
    "Наше будущее": "Здесь соберём наши мечты и общие планы 🌷",
    "Играем": "Здесь нас будут ждать маленькие игры для двоих 🎮",
    "Наш дом": "Здесь можно будет менять сезоны, погоду и украшения 🏡",
    "Отдых вместе": "Здесь появится наше уютное место для совместного отдыха ☁️"
  };

  if (!content || !descriptions[section]) return;

  content.innerHTML = `
    <h2>${section} ♡</h2>
    <p>${descriptions[section]}</p>
    <button onclick="closeSection()">
      ← Вернуться в комнату
    </button>
  `;

  content.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

// Закрытие раздела
function closeSection() {
  document.getElementById("room-content").innerHTML =
    "<p>Выбери, куда хочешь заглянуть ♡</p>";
}

// Возвращение на главный экран
function returnHome() {
  location.reload();
}
