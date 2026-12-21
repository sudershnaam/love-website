
const hearts = document.getElementById("hearts");

// =================================
// FLOATING HEARTS ANIMATION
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
// OTP PASSWORD SYSTEM
// =================================

const otpInputs = document.querySelectorAll(".otp");

const numpadKeys = document.querySelectorAll(".key");

const backspace = document.getElementById("backspace");

const clearButton = document.getElementById("clear");

const message = document.getElementById("message");

const loginForm = document.getElementById("loginForm");

let currentIndex = 0;


// ENTER NUMBER / CHARACTER

function enterKey(value) {

    if (currentIndex >= otpInputs.length) {
        return;
    }

    otpInputs[currentIndex].value = value.toLowerCase();

    if (currentIndex < otpInputs.length - 1) {
        currentIndex++;
    }

}


// NUMPAD BUTTON CLICK

numpadKeys.forEach(button => {

    button.addEventListener("click", function() {

        enterKey(button.dataset.key);

    });

});


// BACKSPACE FUNCTION

function deleteKey() {

    if (currentIndex > 0 &&
        otpInputs[currentIndex].value === "") {

        currentIndex--;

    }

    otpInputs[currentIndex].value = "";

}

backspace.addEventListener("click", deleteKey);


// CLEAR ALL FUNCTION

clearButton.addEventListener("click", function() {

    otpInputs.forEach(input => {
        input.value = "";
    });

    currentIndex = 0;

    message.innerHTML = "";

});


// KEYBOARD SUPPORT

document.addEventListener("keydown", function(event) {

    if (event.key === "Backspace") {

        deleteKey();

    }

    else if (/^[a-zA-Z0-9]$/.test(event.key)) {

        enterKey(event.key);

    }

});


// =================================
// LOGIN FUNCTIONALITY
// =================================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const password = Array.from(otpInputs)
        .map(input => input.value)
        .join("");

    if (password === "e1234") {

        message.innerHTML =
            "Welcome to your surprise ❤️";

        setTimeout(() => {

            window.location.href = "proposal.html";

        }, 1500);

    }

    else {

        message.innerHTML =
            "Oops! Wrong password. Try again 💔";

    }

});
