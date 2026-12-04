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

  const button = document.getElementById("enter-button");

  if (button) {
    button.disabled = false;
  }
}

// Вход в домик
function enterHome() {
  if (!selectedCharacter) {
    alert("Сначала выбери своего персонажа 💗");
    return;
  }

  localStorage.setItem("selectedCharacter", selectedCharacter);

  const isKitten = selectedCharacter === "Котёнок";

  const characterImage = isKitten
    ? "images/05_boy_kitten.png"
    : "images/06_girl_kitten.png";

  document.getElementById("app").innerHTML = `
    <div class="home-page">

      <h1>Наш маленький домик 🏡</h1>

      <p class="home-greeting">
        С возвращением, ${selectedCharacter}!
      </p>

      <div class="home-house">
        <img
          src="images/02_spring_cottage.png"
          alt="Наш весенний домик">
      </div>

      <div class="home-character">
        <img src="${characterImage}" alt="${selectedCharacter}">
      </div>

      <h2>Здесь начинается наша история 💗</h2>

      <p class="home-description">
        Это наш маленький уголок,
        где всегда рады друг другу.
      </p>

      <div class="home-menu">

        <button onclick="showSection('Почта')">
          💌 Наша почта
        </button>

        <button onclick="showSection('Воспоминания')">
          📖 Воспоминания
        </button>

        <button onclick="showSection('Наше будущее')">
          🌷 Наше будущее
        </button>

      </div>

      <button class="back-button" onclick="returnHome()">
        ← Вернуться на главный экран
      </button>

    </div>
  `;
}

// Демонстрационные разделы
function showSection(section) {
  alert(section + " скоро откроется 💗");
}

// Возвращение на первый экран
function returnHome() {
  location.reload();
}
