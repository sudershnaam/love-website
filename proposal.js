
const hearts = document.getElementById("hearts");

// Floating Hearts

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


// YES BUTTON


yesBtn.addEventListener("click", function() {

    answerMessage.innerHTML =
        "Yayyy! One more surprise is waiting for you! ❤️";

    setTimeout(() => {
        window.location.href = "balloons.html";
    }, 1200);

});



// NO BUTTON DISAPPEAR EFFECT

const noBtn = document.getElementById("noBtn");

const answerArea =
    document.getElementById("answerArea");

answerArea.addEventListener("pointermove", function(event) {

    if (event.pointerType !== "mouse") return;

    const rect = noBtn.getBoundingClientRect();

    const mouseOverNo =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

    noBtn.classList.toggle("no-hidden", mouseOverNo);

});

answerArea.addEventListener("pointerleave", function() {

    noBtn.classList.remove("no-hidden");

});
