const track = document.querySelector(".track");
const cards = document.querySelectorAll(".card");

let index = 0;
let cardWidth = 0;

/* DUPLICA CARDS PRA LOOP */
function initLoop() {
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });

    updateWidth();
}

/* MEDIDA DO CARD */
function updateWidth() {
    const card = document.querySelector(".card");
    cardWidth = card.offsetWidth + 15;
}

/* MOVIMENTO */
function moverCarrossel(dir) {
    const totalOriginal = cards.length;

    index += dir;

    track.style.transition = "transform 0.5s ease";
    track.style.transform = `translateX(${-index * cardWidth}px)`;

    /* LOOP INFINITO */
    if (index >= totalOriginal) {
        setTimeout(() => {
            track.style.transition = "none";
            index = 0;
            track.style.transform = "translateX(0px)";
        }, 500);
    }

    if (index < 0) {
        setTimeout(() => {
            track.style.transition = "none";
            index = totalOriginal - 1;
            track.style.transform = `translateX(${-index * cardWidth}px)`;
        }, 500);
    }
}

/* CLICK NOS CARDS */
document.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;

    document.querySelectorAll(".card").forEach(c => {
        c.style.borderColor = "#eee";
    });

    card.style.borderColor = "#999";
});

/* INIT */
initLoop();