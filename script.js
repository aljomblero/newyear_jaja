// ÉCLAT — NEW YEAR 2027

const welcomeScreen = document.getElementById("welcomeScreen");
const nameScreen = document.getElementById("nameScreen");
const messageScreen = document.getElementById("messageScreen");
const enterButton = document.getElementById("enterButton");
const nameForm = document.getElementById("nameForm");
const guestName = document.getElementById("guestName");
const formError = document.getElementById("formError");
const personalName = document.getElementById("personalName");
const personalMessage = document.getElementById("personalMessage");
const backButton = document.getElementById("backButton");
const celebrateAgain = document.getElementById("celebrateAgain");
const changeName = document.getElementById("changeName");

const messages = [
    "May 2027 bring you happiness that lasts, opportunities that inspire, and blessings beyond your expectations. May every challenge make you stronger and every little victory remind you how far you've come.",
    "A new year means another chance to grow, dream bigger, and create beautiful memories. May your 2027 be filled with genuine happiness, good health, meaningful moments, and endless reasons to smile.",
    "May this year open doors you never imagined and lead you toward opportunities you once only dreamed about. Keep believing in yourself. Your best chapters are still waiting to be written.",
    "Wishing you a year filled with peace in your heart, strength in difficult moments, love from the people around you, and success in everything you work hard for. You deserve beautiful things in 2027.",
    "May you leave behind everything that held you back and welcome everything that helps you become a better version of yourself. Here's to fresh starts, unexpected blessings, and unforgettable memories.",
    "May every sunrise bring new hope and every sunset remind you of something worth being grateful for. May 2027 be kinder, brighter, and more beautiful than you ever imagined.",
    "This is your year to discover new possibilities, take chances, and believe in the person you're becoming. Never underestimate how much you can accomplish. Wishing you an extraordinary 2027.",
    "May your days be filled with laughter, your dreams find their way into reality, and your heart always have a reason to be thankful. Here's to a wonderful and meaningful year ahead."
];

function showScreen(screen) {
    [welcomeScreen, nameScreen, messageScreen].forEach(item => {
        item.classList.remove("active");
    });
    screen.classList.add("active");
}

const introSequence = document.getElementById("introSequence");
const countdownNumber = document.getElementById("countdownNumber");
const countdownCaption = document.getElementById("countdownCaption");
const introFinale = document.getElementById("introFinale");
const introSubline = document.querySelector(".intro-subline");
let introRunning = false;

function playCinematicIntro() {
    if (introRunning) return;
    introRunning = true;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    introSequence.classList.add("show");
    introSequence.setAttribute("aria-hidden", "false");

    if (reducedMotion) {
        countdownNumber.textContent = "2027";
        countdownNumber.classList.add("count-in");
        countdownCaption.textContent = "A NEW CHAPTER IS WAITING";
        introFinale.classList.add("reveal-finale");
        introSubline.classList.add("reveal-finale");
        launchFireworks(5);
        setTimeout(finishCinematicIntro, 1800);
        return;
    }

    const beats = [
        { number:"3", caption:"LEAVE THE OLD BEHIND", delay:250, bursts:2 },
        { number:"2", caption:"MAKE ROOM FOR NEW BEGINNINGS", delay:1250, bursts:3 },
        { number:"1", caption:"GET READY FOR SOMETHING BEAUTIFUL", delay:2250, bursts:4 }
    ];
    beats.forEach(beat => {
        setTimeout(() => {
            countdownNumber.classList.remove("count-in");
            void countdownNumber.offsetWidth;
            countdownNumber.textContent = beat.number;
            countdownNumber.classList.add("count-in");
            countdownCaption.textContent = beat.caption;
            launchFireworks(beat.bursts);
        }, beat.delay);
    });
    setTimeout(() => {
        countdownNumber.classList.remove("count-in");
        void countdownNumber.offsetWidth;
        countdownNumber.textContent = "2027";
        countdownNumber.classList.add("count-in");
        countdownCaption.textContent = "A BRAND NEW YEAR BEGINS";
        launchFireworks(9);
    }, 3250);
    setTimeout(() => {
        introFinale.classList.add("reveal-finale");
        introSubline.classList.add("reveal-finale");
        launchFireworks(6);
    }, 3900);
    setTimeout(finishCinematicIntro, 6500);
}

function finishCinematicIntro() {
    introSequence.classList.remove("show");
    introSequence.setAttribute("aria-hidden", "true");
    setTimeout(() => {
        showScreen(nameScreen);
        introRunning = false;
        setTimeout(() => guestName.focus(), 500);
    }, 450);
}

enterButton.addEventListener("click", playCinematicIntro);

backButton.addEventListener("click", () => showScreen(welcomeScreen));

function generateMessage(name) {
    const randomIndex = Math.floor(Math.random() * messages.length);
    personalName.textContent = name;
    personalMessage.textContent = messages[randomIndex];
}

nameForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = guestName.value.trim();

    if (name.length < 2) {
        formError.textContent = "Please enter a valid name.";
        return;
    }

    formError.textContent = "";
    generateMessage(name);
    showScreen(messageScreen);

    setTimeout(() => launchFireworks(3), 300);
    setTimeout(() => launchFireworks(3), 1800);
    setTimeout(() => launchFireworks(4), 3500);
});

celebrateAgain.addEventListener("click", () => {
    launchFireworks(5);
    setTimeout(() => launchFireworks(3), 1000);
});

changeName.addEventListener("click", () => {
    guestName.value = "";
    formError.textContent = "";
    showScreen(nameScreen);
    setTimeout(() => guestName.focus(), 500);
});

// Fireworks canvas engine
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let width = window.innerWidth;
let height = window.innerHeight;
let particles = [];
let fireworks = [];
let animationRunning = false;

const goldColors = ["#fff2c6", "#f5d58d", "#d8b56d", "#e9bd62", "#ffffff", "#c89c4e", "#ffe4a0"];

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle {
    constructor(x, y, color, angle, speed, size) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocityX = Math.cos(angle) * speed;
        this.velocityY = Math.sin(angle) * speed;
        this.friction = 0.985;
        this.gravity = 0.045;
        this.alpha = 1;
        this.decay = Math.random() * 0.012 + 0.006;
        this.size = size;
        this.trail = [];
    }
    update() {
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > 4) this.trail.shift();
        this.velocityX *= this.friction;
        this.velocityY *= this.friction;
        this.velocityY += this.gravity;
        this.x += this.velocityX;
        this.y += this.velocityY;
        this.alpha -= this.decay;
    }
    draw() {
        if (this.alpha <= 0) return;
        ctx.save();
        ctx.globalAlpha = this.alpha;
        if (this.trail.length > 1) {
            ctx.beginPath();
            ctx.moveTo(this.trail[0].x, this.trail[0].y);
            for (const point of this.trail) ctx.lineTo(point.x, point.y);
            ctx.strokeStyle = this.color;
            ctx.lineWidth = this.size * 0.5;
            ctx.stroke();
        }
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function createExplosion(x, y) {
    const color = goldColors[Math.floor(Math.random() * goldColors.length)];
    const particleCount = 100;
    for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount;
        const speed = Math.random() * 5 + 2;
        const size = Math.random() * 2 + 1;
        particles.push(new Particle(x, y, color, angle, speed, size));
    }
    for (let i = 0; i < 25; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        particles.push(new Particle(x, y, "#fff2c6", angle, speed, 1.5));
    }
}

class Firework {
    constructor(targetX, targetY) {
        this.x = Math.random() * width;
        this.y = height;
        this.targetX = targetX;
        this.targetY = targetY;
        this.speed = 7 + Math.random() * 3;
        this.color = goldColors[Math.floor(Math.random() * goldColors.length)];
        this.trail = [];
        this.exploded = false;
    }
    update() {
        const dx = this.targetX - this.x;
        const dy = this.targetY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < this.speed + 5) {
            this.exploded = true;
            createExplosion(this.targetX, this.targetY);
            return;
        }
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > 6) this.trail.shift();
        this.x += (dx / distance) * this.speed;
        this.y += (dy / distance) * this.speed;
    }
    draw() {
        ctx.save();
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function launchFireworks(count = 3) {
    for (let i = 0; i < count; i++) {
        const targetX = width * (0.15 + Math.random() * 0.7);
        const targetY = height * (0.15 + Math.random() * 0.45);
        fireworks.push(new Firework(targetX, targetY));
    }
    startAnimation();
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    fireworks.forEach(firework => {
        firework.update();
        firework.draw();
    });
    fireworks = fireworks.filter(firework => !firework.exploded);
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    particles = particles.filter(particle => particle.alpha > 0);

    if (fireworks.length > 0 || particles.length > 0) {
        requestAnimationFrame(animate);
    } else {
        animationRunning = false;
        ctx.clearRect(0, 0, width, height);
    }
}

function startAnimation() {
    if (!animationRunning) {
        animationRunning = true;
        requestAnimationFrame(animate);
    }
}

function backgroundSparkles() {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const color = goldColors[Math.floor(Math.random() * goldColors.length)];
        particles.push(new Particle(x, y, color, Math.random() * Math.PI * 2, Math.random() * 1.2, 1));
        startAnimation();
    }
}

setInterval(backgroundSparkles, 1800);
