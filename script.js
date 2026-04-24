// ======================== CUSTOMIZE HERE ========================
// 1. Your girlfriend's name (change as you like)
const HER_NAME = "Myint 💗";   // e.g. "Jessica"

// 2. Your anniversary date (YYYY, MM-1, DD) – change to your special day
const START_DATE = new Date(2023, 8, 1);  // example: Feb 14, 2024

// 3. Next romantic event (birthday, valentine, anniversary, etc.)
const NEXT_SPECIAL_DATE = new Date(2026, 5, 1); // e.g. Valentine 2026

// ======================== DO NOT EDIT BELOW (unless you want tweaks) ========================

document.getElementById("girlfriendName").innerHTML = `✨ ${HER_NAME} ✨`;

// Update days together
function updateDaysTogether() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(START_DATE);
    start.setHours(0, 0, 0, 0);
    const diffTime = Math.abs(today - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    document.getElementById("daysTogether").innerText = diffDays;
}

// Countdown to next special event
function updateSpecialCountdown() {
    const now = new Date();
    const target = new Date(NEXT_SPECIAL_DATE);
    target.setHours(0, 0, 0, 0);
    if (now > target) {
        document.getElementById("countdownTimer").innerHTML = "💖 Every day is special 💖";
        return;
    }
    const diffMs = target - now;
    const daysLeft = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hoursLeft = Math.floor((diffMs % (86400000)) / (3600000));
    const minutesLeft = Math.floor((diffMs % 3600000) / 60000);
    if (daysLeft > 0) {
        document.getElementById("countdownTimer").innerHTML = `${daysLeft}d ${hoursLeft}h ${minutesLeft}m`;
    } else if (hoursLeft > 0) {
        document.getElementById("countdownTimer").innerHTML = `${hoursLeft}h ${minutesLeft}m`;
    } else {
        document.getElementById("countdownTimer").innerHTML = `${minutesLeft} minutes 💕`;
    }
}

// Floating hearts
let heartInterval;
function startFallingHearts() {
    if (heartInterval) clearInterval(heartInterval);
    heartInterval = setInterval(() => {
        createSingleFloatingHeart();
    }, 550);
}

function createSingleFloatingHeart() {
    const container = document.getElementById("heartsContainer");
    const heartEmojis = ['❤️', '💖', '💗', '💓', '💕', '💞', '🌸', '🌹', '💘'];
    const randomHeart = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    const heartDiv = document.createElement("div");
    heartDiv.className = "falling-heart";
    const size = Math.floor(Math.random() * 30) + 20;
    heartDiv.style.fontSize = size + "px";
    heartDiv.style.left = Math.random() * 100 + "%";
    heartDiv.style.animationDuration = Math.random() * 4 + 4 + "s";
    heartDiv.style.animationDelay = Math.random() * 1 + "s";
    heartDiv.innerHTML = randomHeart;
    container.appendChild(heartDiv);
    
    heartDiv.addEventListener('animationend', () => {
        heartDiv.remove();
    });
}

function burstExtraHearts(amount = 18) {
    for (let i = 0; i < amount; i++) {
        setTimeout(() => {
            createSingleFloatingHeart();
        }, i * 40);
    }
}

// Confetti celebration
function launchRomanticConfetti() {
    canvasConfetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        startVelocity: 18,
        colors: ['#ff5e7e', '#ff3366', '#ffb3c6', '#ff8c9e', '#ffb347'],
        ticks: 200,
    });
    canvasConfetti({
        particleCount: 70,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#ff6680', '#ff99aa']
    });
    canvasConfetti({
        particleCount: 70,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#ff6680', '#ff99aa']
    });
    setTimeout(() => {
        canvasConfetti({
            particleCount: 90,
            spread: 70,
            origin: { y: 0.5 },
            startVelocity: 20,
            colors: ['#ff2e5b', '#ff85a1', '#ffb7c5']
        });
    }, 150);
}

// Rotating love messages and quotes
const loveMessages = [
    "✨ You are my today and all of my tomorrows. ✨",
    "💖 Every love song reminds me of you. 💖",
    "🌹 In a sea of people, my eyes will always search only for you. 🌹",
    "💫 You make my heart smile in ways words cannot describe. 💫",
    "🌸 Being loved by you is the greatest gift. 🌸",
    "⭐ You are the reason my world is full of color and joy. ⭐"
];

const quotesArr = [
    "💕 “Where there is love, there is life.” – Gandhi 💕",
    "🌙 “I saw that you were perfect, and so I loved you.” 🌙",
    "💗 “You are my heart, my life, my one and only thought.” 💗",
    "🌟 “I love you without knowing how, or when, or from where.” 🌟",
    "✨ “In you, I've found the love of my life and my closest friend.” ✨",
    "💖 “Every day I love you more, today more than yesterday and less than tomorrow.” 💖"
];

function rotateLoveMessage() {
    const msgDiv = document.getElementById("dynamicMessage");
    let newMsg;
    do {
        newMsg = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    } while (newMsg === msgDiv.innerHTML && loveMessages.length > 1);
    msgDiv.innerHTML = newMsg;
    const randomQuote = quotesArr[Math.floor(Math.random() * quotesArr.length)];
    document.getElementById("loveQuote").innerHTML = randomQuote;
}

let messageInterval;
function startRotatingMessages() {
    if (messageInterval) clearInterval(messageInterval);
    messageInterval = setInterval(() => {
        rotateLoveMessage();
    }, 12000);
}

// Dynamic QR code generation (QuickChart free API)
function updateQRCode() {
    let currentUrl = window.location.href;
    if (currentUrl.includes("file://") || currentUrl === "about:blank" || currentUrl === "") {
        document.getElementById("dynamicQRCode").src = `https://quickchart.io/qr?text=${encodeURIComponent("Deploy this page to get the live link 💕")}&size=160&margin=2&color=ff6b8b`;
        document.getElementById("qrNote").innerHTML = "✨ After hosting (GitHub Pages / Netlify), this QR will auto-update to your live URL! ✨<br> Share this link with the world.";
        return;
    }
    const qrUrl = `https://quickchart.io/qr?text=${encodeURIComponent(currentUrl)}&size=160&margin=2&dark=ff3366&light=fff0e6`;
    document.getElementById("dynamicQRCode").src = qrUrl;
    document.getElementById("qrNote").innerHTML = "✨ Scan this QR code & share our love page with anyone ✨<br> Bookmark it, it's live 24/7!";
}

// Button actions
function showLoveSpree() {
    launchRomanticConfetti();
    burstExtraHearts(30);
    document.getElementById("dynamicMessage").innerHTML = "💘 YOU ARE MY FOREVER! 💘 Sending infinite hugs! 💘";
    setTimeout(() => {
        rotateLoveMessage();
    }, 2800);
}

function sprinkleExtraLove() {
    burstExtraHearts(45);
    canvasConfetti({
        particleCount: 60,
        spread: 55,
        origin: { y: 0.4 },
        startVelocity: 12,
        colors: ['#ff85a1', '#ff5c8a']
    });
    const msgDiv = document.getElementById("dynamicMessage");
    msgDiv.style.transform = "scale(1.02)";
    setTimeout(() => { msgDiv.style.transform = "scale(1)"; }, 200);
}

// Initialization
function init() {
    updateDaysTogether();
    updateSpecialCountdown();
    startFallingHearts();
    startRotatingMessages();
    updateQRCode();
    
    setInterval(() => {
        updateDaysTogether();
        updateSpecialCountdown();
    }, 60000);
    
    document.getElementById("confettiBtn").addEventListener("click", () => {
        launchRomanticConfetti();
        burstExtraHearts(20);
    });
    document.getElementById("extraHeartsBtn").addEventListener("click", () => {
        sprinkleExtraLove();
    });
    
    window.addEventListener("load", updateQRCode);
    window.addEventListener("hashchange", updateQRCode);
    
    setTimeout(() => {
        launchRomanticConfetti();
        burstExtraHearts(12);
    }, 500);
    
    document.querySelector(".heart-beat").addEventListener("click", () => {
        launchRomanticConfetti();
        canvasConfetti({ particleCount: 200, spread: 120, origin: { y: 0.5 } });
        for(let i=0;i<15;i++) setTimeout(()=>createSingleFloatingHeart(), i*50);
    });
    
    for(let i = 0; i < 6; i++) {
        setTimeout(() => createSingleFloatingHeart(), i * 180);
    }
}

init();