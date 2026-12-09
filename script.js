
const celebrateButton = document.getElementById("celebrateButton");

const celebrationMessage = document.getElementById("celebrationMessage");

const confettiContainer = document.getElementById("confetti-container");

celebrateButton.addEventListener("click", function() {

    // Show birthday message

    celebrationMessage.textContent =
        "Yayyy! Happy Birthday, Bad Nupi! ❤️🎂";

    // Create falling confetti

    const colors = [
        "#e9a4c8",
        "#c5a3e8",
        "#f6c5d5",
        "#f7d98b",
        "#ffffff"
    ];

    for (let i = 0; i < 80; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti-piece");

        confetti.style.left = Math.random() * 100 + "%";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDelay =
            Math.random() * 2 + "s";

        confettiContainer.appendChild(confetti);

        // Remove confetti after animation

        setTimeout(function() {
            confetti.remove();
        }, 6000);

    }

});
