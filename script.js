
// REJA:
// 1. Sovg'a tugmasini bosganda asosiy sahifani ochish.
// 2. Dugonaga maxsus savollarga javob chiqarish.
// 3. Kulgili hazillarni almashtirish.
// 4. Yangi yil maktubini ochish va yopish.
// 5. Saytda qor yog'ishi animatsiyasini yaratish.

// 1. Sovg'ani ochish
const openGift = document.getElementById("openGift");
const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");

openGift.addEventListener("click", function() {
    welcome.classList.add("hidden");
    mainContent.classList.remove("hidden");

    mainContent.scrollIntoView({
        behavior: "smooth"
    });
});

// 2. Savolga javob berish
function answer(message) {
    document.getElementById("answerText").textContent = message;
}

// 3. Kulgili hazillar
const jokes = [
    "Yasina, sen kulganingda Wi-Fi ham signalini yo'qotadi! 😂",
    "CAMEDIYA, sen bilan NASA ham kulgidan uchib ketadi! 🚀",
    "Sening kulgingni eshitib, hatto muzlar ham erib ketadi! 🤣",
    "Yasina, sen oddiy inson emassan, sen yuruvchi komediya konsertisan! 🎤",
    "Agar kulish sport bo'lganida, sen Olimpiada chempioni bo'larding! 🏆",
    "CAMEDIYA, sening miyangda jiddiylik degan papka yo'q shekilli! 😂",
    "Doktor: Sizga ko'proq dam olish kerak. Yasina: HAHAHAHAHA! 🤣"
];

let jokeIndex = 0;

const jokeBtn = document.getElementById("jokeBtn");
const joke = document.getElementById("joke");

jokeBtn.addEventListener("click", function() {
    jokeIndex++;

    if (jokeIndex >= jokes.length) {
        jokeIndex = 0;
    }

    joke.textContent = jokes[jokeIndex];
});

// 4. Xatni ochish va yopish
const letterBtn = document.getElementById("letterBtn");
const letter = document.getElementById("letter");

letterBtn.addEventListener("click", function() {
    letter.classList.toggle("hidden");

    if (letter.classList.contains("hidden")) {
        letterBtn.textContent = "XATNI OCH 💌";
    } else {
        letterBtn.textContent = "XATNI YOP 💗";
    }
});

// 5. Qor yog'ishi animatsiyasi
const snow = document.getElementById("snow");

function createSnowflake() {
    const flake = document.createElement("div");

    flake.className = "snowflake";
    flake.textContent = Math.random() > 0.5 ? "❄" : "✦";

    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = (Math.random() * 15 + 10) + "px";
    flake.style.animationDuration = (Math.random() * 5 + 4) + "s";
    flake.style.opacity = Math.random() * 0.7 + 0.3;

    snow.appendChild(flake);

    setTimeout(function() {
        flake.remove();
    }, 10000);
}

setInterval(createSnowflake, 250);
