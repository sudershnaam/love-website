
const hearts = document.getElementById("hearts");

// =================================
// FLOATING HEARTS
// =================================

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    heart.style.fontSize =
        (Math.random() * 20 + 15) + "px";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 400);


// =================================
// NAUGHTY BUTTON SYSTEM 😂
// =================================

const openButton =
    document.getElementById("openLetterBtn");

const buttonArea =
    document.getElementById("buttonArea");

const envelopeScene =
    document.getElementById("envelopeScene");

const letterText =
    document.getElementById("letterText");

const letterFooter =
    document.getElementById("letterFooter");


let dodgeCount = 0;

const maxDodges = 10;

let letterOpened = false;


// 10 CORNER MOVEMENTS

const corners = [

    "top-left",
    "top-right",
    "bottom-right",
    "bottom-left",

    "top-right",
    "bottom-left",
    "top-left",
    "bottom-right",

    "top-left",
    "top-right"

];


// CHANGE BUTTON POSITION

openButton.addEventListener("mouseenter", function() {

    if (letterOpened || dodgeCount >= maxDodges) {
        return;
    }

    const gap = 8;

    // Button Area Dimensions

    const maxX = Math.max(
        gap,
        buttonArea.clientWidth - openButton.offsetWidth - gap
    );

    const maxY = Math.max(
        gap,
        buttonArea.clientHeight - openButton.offsetHeight - gap
    );

    // Select Next Corner

    const corner = corners[dodgeCount];

    let x;
    let y;


    // TOP LEFT

    if (corner === "top-left") {

        x = gap;
        y = gap;

    }

    // TOP RIGHT

    else if (corner === "top-right") {

        x = maxX;
        y = gap;

    }

    // BOTTOM RIGHT

    else if (corner === "bottom-right") {

        x = maxX;
        y = maxY;

    }

    // BOTTOM LEFT

    else {

        x = gap;
        y = maxY;

    }


    // Move Button

    openButton.style.transform = "none";

    openButton.style.left = x + "px";

    openButton.style.top = y + "px";


    dodgeCount++;


    // After 10 Escapes

    if (dodgeCount === maxDodges) {

        openButton.innerHTML = "Okay! Catch Me ❤️";

    }

});


// =================================
// BEAUTIFUL LOVE LETTER
// =================================

const message = `I don't know how to explain what you mean to me,
but I will always try to make you smile.

You are one of those beautiful reasons
that make ordinary moments feel magical.

Your smile makes everything brighter,
and your happiness means more than words can say.

I hope you always remember that
you are special, precious and truly wonderful.

No matter how many pages life turns,
I hope you always find reasons to smile. ❤️

Thank you for being YOU. 💗`;


// =================================
// TYPEWRITER EFFECT
// =================================

function typeLetter(text, speed = 35) {

    let index = 0;

    letterText.textContent = "";

    const typing = setInterval(() => {

        letterText.textContent += text.charAt(index);

        index++;

        if (index >= text.length) {

            clearInterval(typing);

            letterFooter.innerHTML =
                "Forever sending love to you ❤️";

        }

    }, speed);

}


// =================================
// BUTTON CLICK
// =================================

openButton.addEventListener("click", function() {

    if (letterOpened) return;

    letterOpened = true;


    // Button Disappears

    openButton.classList.add("button-invisible");

    openButton.disabled = true;


    // Envelope Opens

    envelopeScene.classList.add("open");


    // Start Typing Letter

    setTimeout(() => {

        typeLetter(message);

    }, 1100);

});
