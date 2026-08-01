// ----------------------
// מעבר מהפתק לטיימר
// ----------------------

const openBtn = document.getElementById("openBtn");

openBtn.addEventListener("click", () => {

    document.getElementById("timerPage").scrollIntoView({
        behavior: "smooth"
    });

});

// ----------------------
// טיימר
// ----------------------

const startDate = new Date("2024-10-20T00:00:00");

function updateTimer() {

    const now = new Date();

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (days < 0) {

        months--;

        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

        days += lastMonth.getDate();

    }

    if (months < 0) {

        years--;

        months += 12;

    }

    const diff = now - startDate;

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("timer").innerHTML = `
        ❤️<br><br>

        ${years} שנים<br>
        ${months} חודשים<br>
        ${days} ימים<br><br>

        ${hours} שעות<br>
        ${minutes} דקות<br>
        ${seconds} שניות
    `;

}

updateTimer();

setInterval(updateTimer, 1000);

// ----------------------
// מעבר מהטיימר לגלריה
// ----------------------

const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", () => {

    document.getElementById("galleryPage").scrollIntoView({
        behavior: "smooth"
    });

});

// ----------------------
// יצירת גלריית התמונות
// ----------------------

const gallery = document.getElementById("gallery");

const rotations = [
    "-4deg",
    "-2deg",
    "-1deg",
    "1deg",
    "2deg",
    "4deg"
];



for (let i = 1; i <= 27; i++) {

    const photo = document.createElement("div");

    photo.className = "photo";

    photo.style.setProperty(
        "--rotate",
        rotations[Math.floor(Math.random() * rotations.length)]
    );

    photo.style.animationDelay = `${i * 0.15}s`;

    photo.innerHTML = `
    <img src="images/F${i}.jpeg" alt="תמונה ${i}">
`;

    gallery.appendChild(photo);

}

// ----------------------
// מעבר מהגלריה למכתב
// ----------------------

const letterBtn = document.getElementById("letterBtn");

letterBtn.addEventListener("click", () => {

    document.getElementById("letterPage").scrollIntoView({
        behavior: "smooth"
    });

});

const endBtn = document.getElementById("endBtn");

endBtn.addEventListener("click", () => {

    document.getElementById("endPage").scrollIntoView({
        behavior: "smooth"
    });

    setTimeout(() => {

        confetti({
            particleCount: 250,
            spread: 150,
            startVelocity: 45,
            origin: { y: 0.6 }
        });

    }, 500);

});