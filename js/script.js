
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
          <img
            src="images/bedroom_spring.png"
            alt="Наша уютная спальня">
        </div>

        <h2>Ты уже дома 💗</h2>

        <p>
          Здесь только мы, наши мечты
          и наше маленькое счастье. ♡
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

// Автоматический выбор времени года
function updateSeason() {
  const month = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Yekaterinburg",
      month: "numeric"
    }).format(new Date())
  );

  let seasonImage;

  if (month === 12 || month <= 2) {
    seasonImage = "01_winter_cottage.png";
  } else if (month <= 5) {
    seasonImage = "02_spring_cottage.png";
  } else if (month <= 8) {
    seasonImage = "03_summer_cottage.png";
  } else {
    seasonImage = "04_autumn_cottage.png";
  }

  const houseImage = document.querySelector(".house img");

  if (houseImage) {
    houseImage.src = "images/" + seasonImage;
    houseImage.alt = "Наш сказочный домик";
  }
}

// Проверка автоматической смены сезона
updateSeason();

alert(
  "Текущий месяц: " +
  new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Yekaterinburg",
    month: "numeric"
  }).format(new Date()) +
  "\nИзображение: " +
  document.querySelector(".house img")?.getAttribute("src")
);

