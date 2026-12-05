// ===== ВЫБОР ПЕРСОНАЖА =====

let selectedCharacter = "";

const homeTimezone = "Asia/Yekaterinburg";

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


// ===== ВХОД В НАШ ДОМИК =====

function enterHome() {

  if (
    selectedCharacter !== "Котёнок" &&
    selectedCharacter !== "Кошечка"
  ) return;

  localStorage.setItem(
    "selectedCharacter",
    selectedCharacter
  );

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
            id="bedroom-image"
            src="images/${getSeason() === "winter"
              ? "bedroom_winter_cloudy.png"
              : "bedroom_spring.png"}"
            alt="Наша уютная спальня">
        </div>

        <div class="weather-card">

          <div class="weather-title">
            ♡ Погода за нашим окошком ♡
          </div>

          <div class="weather-city">
            📍 Оренбург
          </div>

          <div id="weather-icon" class="weather-icon">
            ☁️
          </div>

          <div id="weather-temperature" class="weather-temperature">
            ...
          </div>

          <div id="weather-info" class="weather-description">
            Узнаём погоду...
          </div>

          <div class="weather-clock">
            🕰️ Местное время:
            <span id="orenburg-time">--:--</span>
          </div>

          <a
            class="weather-source"
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer">
            Источник: Open-Meteo
          </a>

        </div>

        <h2>Ты уже дома 💗</h2>

        <p>
          Здесь только мы, наши мечты
          и наше маленькое счастье. ♡
        </p>

      </section>

      <section class="home-navigation">

        <h2>Куда отправимся?</h2>

        <button onclick="openMail()">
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

  updateClock();
  updateWeather();

  window.scrollTo(0, 0);

}


// ===== ПЕРЕХОД В НАШУ ПОЧТУ =====

function openMail() {

  if (
    selectedCharacter !== "Котёнок" &&
    selectedCharacter !== "Кошечка"
  ) return;

  localStorage.setItem(
    "selectedCharacter",
    selectedCharacter
  );

  window.location.href = "pages/mail.html";

}


// ===== ВОЗВРАЩЕНИЕ ИЗ ДРУГИХ КОМНАТ =====

function restoreRoom() {

  const parameters = new URLSearchParams(
    window.location.search
  );

  if (parameters.get("room") !== "1") {
    return;
  }

  const savedCharacter = localStorage.getItem(
    "selectedCharacter"
  );

  if (
    savedCharacter === "Котёнок" ||
    savedCharacter === "Кошечка"
  ) {

    selectedCharacter = savedCharacter;

    enterHome();

  } else {

    window.history.replaceState(
      null,
      "",
      window.location.pathname
    );

  }

}


// ===== ОТКРЫТИЕ ОСТАЛЬНЫХ РАЗДЕЛОВ =====

function showSection(section) {

  if (section === "Почта") {

    openMail();

    return;

  }

  const content = document.getElementById("room-content");

  if (!content) return;

  const descriptions = {

    "Воспоминания":
      "Здесь будут храниться наши фотографии и самые тёплые моменты 📖",

    "Наше будущее":
      "Здесь соберём наши мечты и общие планы 🌷",

    "Играем":
      "Здесь нас будут ждать маленькие игры для двоих 🎮",

    "Наш дом":
      "Здесь можно будет менять сезоны, погоду и украшения 🏡",

    "Отдых вместе":
      "Здесь появится наше уютное место для совместного отдыха ☁️"

  };

  if (!descriptions[section]) return;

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


// ===== ЗАКРЫТИЕ РАЗДЕЛОВ =====

function closeSection() {

  const content =
    document.getElementById("room-content");

  if (!content) return;

  content.innerHTML =
    "<p>Выбери, куда хочешь заглянуть ♡</p>";

  const navigation =
    document.querySelector(".home-navigation");

  if (navigation) {

    navigation.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }

}


// ===== ВОЗВРАЩЕНИЕ НА ГЛАВНЫЙ ЭКРАН =====

function returnHome() {

  selectedCharacter = "";

  localStorage.removeItem("selectedCharacter");

  window.location.href = "index.html";

}


// ===== ОПРЕДЕЛЕНИЕ ВРЕМЕНИ ГОДА =====

function getSeason() {

  const month = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: homeTimezone,
      month: "numeric"
    }).format(new Date())
  );

  if (month === 12 || month <= 2) {
    return "winter";
  }

  if (month <= 5) {
    return "spring";
  }

  if (month <= 8) {
    return "summer";
  }

  return "autumn";

}


// ===== АВТОМАТИЧЕСКАЯ СМЕНА СЕЗОНА ДОМИКА =====

function updateSeason() {

  const season = getSeason();

  const seasonImages = {
    winter: "01_winter_cottage.png",
    spring: "02_spring_cottage.png",
    summer: "03_summer_cottage.png",
    autumn: "04_autumn_cottage.png"
  };

  const seasonNames = {
    winter: "Наш зимний сказочный домик",
    spring: "Наш весенний сказочный домик",
    summer: "Наш летний сказочный домик",
    autumn: "Наш осенний сказочный домик"
  };

  const houseImage = document.querySelector(".house img");

  if (houseImage) {

    houseImage.src = "images/" + seasonImages[season];

    houseImage.alt = seasonNames[season];

  }

}


// ===== ЧАСЫ ОРЕНБУРГА =====

function updateClock() {

  const clock = document.getElementById("orenburg-time");

  if (!clock) return;

  clock.textContent = new Intl.DateTimeFormat("ru-RU", {
    timeZone: homeTimezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(new Date());

}


// ===== ПОГОДА ОРЕНБУРГА =====

async function updateWeather() {

  updateClock();

  const bedroom = document.getElementById("bedroom-image");

  const weatherInfo = document.getElementById("weather-info");

  const weatherIcon = document.getElementById("weather-icon");

  const weatherTemperature =
    document.getElementById("weather-temperature");

  if (
    !bedroom ||
    !weatherInfo ||
    !weatherIcon ||
    !weatherTemperature
  ) return;

  try {

    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=51.77&longitude=55.10&current=temperature_2m,weather_code,wind_speed_10m,is_day&timezone=Asia%2FYekaterinburg"
    );

    if (!response.ok) {
      throw new Error("Ошибка получения погоды");
    }

    const data = await response.json();

    const temperature = data.current.temperature_2m;

    const weatherCode = data.current.weather_code;

    const windSpeed = data.current.wind_speed_10m;

    const isDay = data.current.is_day === 1;

    const season = getSeason();

    const isSnow =
      [71, 73, 75, 77, 85, 86].includes(weatherCode);

    const isClear =
      [0, 1].includes(weatherCode);

    const isBlizzard =
      isSnow && windSpeed >= 40;

    let image = "bedroom_spring.png";

    let icon = "☁️";

    let description = "Облачно";


    // ===== ОПРЕДЕЛЕНИЕ ПОГОДЫ =====

    if (isClear) {

      icon = isDay ? "☀️" : "🌙";

      description = isDay ? "Ясно" : "Ясная ночь";

    } else if (isBlizzard) {

      icon = "🌨️";

      description = "Снег и сильный ветер";

    } else if (isSnow) {

      icon = "❄️";

      description = "Снегопад";

    } else if ([45, 48].includes(weatherCode)) {

      icon = "🌫️";

      description = "Туман";

    } else if ([95, 96, 99].includes(weatherCode)) {

      icon = "⛈️";

      description = "Гроза";

    } else if (
      [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82]
        .includes(weatherCode)
    ) {

      icon = "🌧️";

      description = "Осадки";

    } else {

      icon = "☁️";

      description = isDay
        ? "Облачно"
        : "Облачная ночь";

    }


    // ===== ЗИМНИЕ ИЗОБРАЖЕНИЯ =====

    if (season === "winter") {

      // Дневная погода

      if (isDay) {

        if (isClear) {

          image = "bedroom_winter_sunny.png";

        } else if (isBlizzard) {

          image = "bedroom_winter_blizzard.png";

        } else if (isSnow) {

          image = "bedroom_snow.png";

        } else {

          image = "bedroom_winter_cloudy.png";

        }

      } else {

        // Ночная погода

        if (isClear) {

          image = "bedroom_winter_night_clear.png";

        } else if (isBlizzard) {

          image = "bedroom_winter_night_blizzard.png";

        } else if (isSnow) {

          image = "bedroom_winter_night_snow.png";

        } else {

          image = "bedroom_winter_night_cloudy.png";

        }

      }

    }


    // ===== ОБНОВЛЕНИЕ СПАЛЬНИ И КАРТОЧКИ =====

    const imagePath = "images/" + image;

    if (bedroom.getAttribute("src") !== imagePath) {
      bedroom.src = imagePath;
    }

    weatherIcon.textContent = icon;

    weatherTemperature.textContent =
      Math.round(temperature) + "°C";

    weatherInfo.textContent = description;

  } catch (error) {

    weatherInfo.textContent =
      "Не удалось обновить погоду ♡";

    console.error(error);

  }

}


// ===== ЗАПУСК САЙТА =====

// Определяем текущий сезон
updateSeason();

// Проверяем возвращение в комнатку
restoreRoom();

// Обновляем часы каждую секунду
setInterval(updateClock, 1000);

// Обновляем погоду каждые 30 минут
setInterval(updateWeather, 30 * 60 * 1000);

// Проверяем смену сезона каждые 30 минут
setInterval(updateSeason, 30 * 60 * 1000);
