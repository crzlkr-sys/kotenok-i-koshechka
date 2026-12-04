// Запоминаем выбранного персонажа
let selectedCharacter = "";

// Выбор персонажа
function selectCharacter(name) {
selectedCharacter = name;

document.querySelectorAll(".character").forEach(card => {
card.classList.remove("selected");
});

const selectedCard = document.querySelector(
"[data-character="${name}"]"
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
button.style.opacity = "1";
}
}

// Вход в домик
function enterHome() {
if (!selectedCharacter) {
alert("Сначала выбери, кто ты 💗");
return;
}

localStorage.setItem("selectedCharacter", selectedCharacter);

document.getElementById("app").innerHTML = "<h1>Наш маленький домик 🏡</h1> <p>Добро пожаловать, ${selectedCharacter}!</p> <div class="decoration">🌷 🐾 🌸 🐾 🌷</div> <p style="margin-top: 25px;"> Здесь начинается наша общая история. </p>";
  }
