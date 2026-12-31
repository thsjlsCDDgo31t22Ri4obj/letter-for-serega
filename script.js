
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");
const intro = document.getElementById("intro");
const bottomText = document.getElementById("bottomText");

let isOpened = false;

function openLetter() {
    if (isOpened) return;

    isOpened = true;

    // Запускаем анимацию конверта
    envelope.classList.add("open");

    // Меняем текст кнопки
    openButton.textContent = "Письмо открыто ❤️";

    // Меняем подсказку
    intro.querySelector("h1").textContent = "Для тебя, Серёжа ❤️";
    intro.querySelector(".hint").textContent =
        "Одно маленькое послание от меня";

    bottomText.textContent =
        "Надеюсь, это письмо подарит тебе улыбку ✨";

    // Убираем кнопку после открытия
    openButton.style.opacity = "0";
    openButton.style.pointerEvents = "none";

    setTimeout(() => {
        openButton.style.display = "none";
    }, 400);
}

// Открытие по нажатию на кнопку
openButton.addEventListener("click", openLetter);

// Открытие по нажатию непосредственно на конверт
envelope.addEventListener("click", openLetter);
