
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
// BALLOON BURST SYSTEM
// =================================

const balloons = document.querySelectorAll(".balloon");

const heartSection =
    document.getElementById("heartSection");

let poppedCount = 0;

balloons.forEach(balloon => {

    balloon.addEventListener("click", function() {

        if (balloon.classList.contains("popping")) {
            return;
        }

        const card = balloon.parentElement;

        const word = balloon.dataset.word;

        const reveal =
            card.querySelector(".revealed-word");

        balloon.classList.add("popping");

        // Reveal word after balloon bursts

        setTimeout(() => {

            balloon.style.display = "none";

            reveal.innerHTML = word + " ❤️";

            poppedCount++;

            // Show heart section after all balloons

            if (poppedCount === 4) {

                heartSection.classList.remove("hidden");

                heartSection.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }

        }, 350);

    });

});


// =================================
// HEART BEATING SYSTEM
// =================================

const heartButton =
    document.getElementById("heartButton");

const nextLink =
    document.getElementById("nextLink");

heartButton.addEventListener("click", function() {

    heartButton.classList.add("beating");

    heartButton.disabled = true;

    // Show next page link

    setTimeout(() => {

        nextLink.classList.remove("hidden");

    }, 1800);

});
