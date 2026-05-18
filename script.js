// OPEN GIFT
function openGift() {
    document.getElementById("welcomeScreen").style.display = "none";
    document.getElementById("mainContent").style.display = "block";

    startHearts();
    typeLetter();
}

// NO BUTTON
function sayNo() {
    alert("Come back when you're ready ❤️");
}

// HEARTS ANIMATION
function startHearts() {
    const container = document.querySelector(".hearts");

    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (Math.random() * 20 + 10) + "px";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);

    }, 300);
}

// TYPING EFFECT
function typeLetter() {
    const text = `
My Love,

Happy Birthday to the most special person in my life ❤️

You are deeply loved, appreciated, and cherished every single day.

Thank you for bringing joy, peace, and happiness into my world.

I pray your life becomes even more beautiful,
filled with success, laughter, and endless love.

Happy Birthday my queen 👑

Yours ❤️
    `;

    let i = 0;
    const speed = 40;
    const target = document.getElementById("letterText");

    target.innerHTML = "";

    function typing() {
        if (i < text.length) {
            target.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }

    typing();
}