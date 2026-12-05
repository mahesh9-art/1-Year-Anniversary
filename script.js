const bgMusic = document.getElementById('bg-music');

// --- NAVIGATION ---
function goToScreen(num) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + num).classList.add('active');
}

// --- 0. PASSCODE (1512) ---
const CORRECT_PIN = "1512";
document.getElementById('passcodeInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkPasscode();
});

function checkPasscode() {
    const input = document.getElementById('passcodeInput').value.trim();
    if (input === CORRECT_PIN) {
        bgMusic.play().catch(() => {});
        document.getElementById('music-widget').classList.add('show');
        startFloatingPetals();
        startLoveCounter();
        loadThirtyPhotos();
        goToScreen(1);
    } else {
        const err = document.getElementById('error-msg');
        err.style.opacity = 1;
        document.getElementById('passcodeInput').value = "";
        setTimeout(() => { err.style.opacity = 0; }, 2200);
    }
}

// --- CLICKABLE MUSIC PLAYER ---
function toggleMusic() {
    const vinyl = document.getElementById('vinyl-disc');
    const eq = document.getElementById('music-eq');
    const status = document.getElementById('music-status');
    if (bgMusic.paused) {
        bgMusic.play();
        vinyl.classList.remove('paused'); eq.classList.remove('paused');
        status.innerText = 'Now Playing';
    } else {
        bgMusic.pause();
        vinyl.classList.add('paused'); eq.classList.add('paused');
        status.innerText = 'Paused';
    }
}

// --- FLOATING ROSE PETALS & HEARTS ---
function startFloatingPetals() {
    const layer = document.getElementById('petal-layer');
    const symbols = ['🌸', '🌹', '💖', '✨', '🤍'];
    setInterval(() => {
        let p = document.createElement('div');
        p.className = 'floating-petal';
        p.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        p.style.left = Math.random() * 96 + 'vw';
        p.style.fontSize = (Math.random() * 14 + 12) + 'px';
        p.style.animationDuration = (Math.random() * 5 + 6) + 's';
        layer.appendChild(p);
        setTimeout(() => p.remove(), 11000);
    }, 650);
}

// --- 1. LIVE LOVE COUNTER (Since 15 Dec 2025) ---
function startLoveCounter() {
    const startDate = new Date("2025-12-15T00:00:00");
    function updateClock() {
        const now = new Date();
        let diff = Math.max(0, now - startDate);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        document.getElementById('c-days').innerText = days;
        document.getElementById('c-hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('c-mins').innerText = String(mins).padStart(2, '0');
        document.getElementById('c-secs').innerText = String(secs).padStart(2, '0');
    }
    updateClock();
    setInterval(updateClock, 1000);
}

// --- 3. HEART-BEAT SYNC (TOUCH & HOLD) ---
const holdBtn = document.getElementById('heart-hold-btn');
const ring = document.getElementById('hb-ring');
const syncHeart = document.getElementById('sync-heart');
const hbMsg = document.getElementById('hb-message');
const hbInst = document.getElementById('hb-instruction');
const circumference = 502.65;
let holdProgress = 0;
let holdTimer = null;
let hbCompleted = false;

function startHold(e) {
    if (hbCompleted) return;
    if (e.cancelable) e.preventDefault();
    syncHeart.classList.add('beating');
    hbInst.innerText = "Feeling your heartbeat... keep holding 💓";
    clearInterval(holdTimer);
    holdTimer = setInterval(() => {
        holdProgress += 2;
        const offset = circumference - (holdProgress / 100) * circumference;
        ring.style.strokeDashoffset = offset;
        if (holdProgress >= 100) {
            clearInterval(holdTimer);
            hbCompleted = true;
            hbInst.innerText = "Heartbeats Synced! 💞";
            hbMsg.innerText = "My heart literally beats for you, Khushbu. Always.";
            document.getElementById('hb-next-btn').style.display = 'block';
        }
    }, 45);
}

function stopHold() {
    if (hbCompleted) return;
    clearInterval(holdTimer);
    syncHeart.classList.remove('beating');
    holdProgress = 0;
    ring.style.strokeDashoffset = circumference;
    hbInst.innerText = "Press & hold the heart to feel my heartbeat";
}

holdBtn.addEventListener('mousedown', startHold);
holdBtn.addEventListener('touchstart', startHold, { passive: false });
document.addEventListener('mouseup', stopHold);
document.addEventListener('touchend', stopHold);

// --- 4. LOAD 30 PHOTOS & LIGHTBOX ---
let photosLoaded = false;
function loadThirtyPhotos() {
    if (photosLoaded) return;
    photosLoaded = true;
    const wall = document.getElementById('gallery-wall');
    for (let i = 1; i <= 30; i++) {
        const card = document.createElement('div');
        card.className = 'gallery-item';
        const img = document.createElement('img');
        img.src = `photo${i}.jpg`;
        img.alt = `Memory ${i}`;
        img.loading = 'lazy';
        card.onclick = () => openLightbox(`photo${i}.jpg`, `Memory #${i} ❤️`);
        card.appendChild(img);
        wall.appendChild(card);
    }
}

function openLightbox(src, caption) {
    document.getElementById('lightbox-img').src = src;
    document.getElementById('lightbox-caption').innerText = caption;
    document.getElementById('lightbox').classList.add('show');
}
function closeLightbox() {
    document.getElementById('lightbox').classList.remove('show');
}

// --- 5. LOVE COUPONS ---
function claimCoupon(el) {
    if (el.classList.contains('claimed')) return;
    el.classList.add('claimed');
    el.querySelector('.c-tag').innerText = 'CLAIMED ❤️';
}

// --- 6. ENVELOPE & TYPEWRITER LETTER ---
const anniversaryLetter = "My dearest Khushbu,\n\nIt's been one whole year since 15 December 2025, and honestly, it still feels like a dream that I get to call you mine.\n\nThank you for every laugh, every late-night talk, and for loving me the way you do. You are my favorite person in this entire world.\n\nHappy 1st Anniversary, my love. Here's to forever together. ❤️";
let letterIdx = 0;

function openAnniversaryLetter() {
    document.getElementById('envelope-stage').style.display = 'none';
    document.getElementById('letter-stage').style.display = 'flex';
    document.getElementById('typewriter-text').innerHTML = "";
    letterIdx = 0;
    typeLetter();
}

function typeLetter() {
    if (letterIdx < anniversaryLetter.length) {
        let ch = anniversaryLetter.charAt(letterIdx);
        document.getElementById('typewriter-text').innerHTML += (ch === '\n') ? '<br>' : ch;
        letterIdx++;
        setTimeout(typeLetter, 42);
    } else {
        document.getElementById('letter-next-btn').style.display = 'block';
    }
}

// --- 7. FOREVER PROMISE LOCK ---
let locked = false;
function lockForever() {
    if (locked) return;
    locked = true;
    document.getElementById('lock-shackle').classList.add('locked');
    document.getElementById('lock-hint').innerText = "Locked Forever! M ❤️ K";
    setTimeout(startHeartFireworks, 1200);
}

// --- 8. HEART-SHAPED FIREWORKS FINALE ---
function startHeartFireworks() {
    goToScreen(8);
    document.getElementById('music-widget').style.display = 'none';
    setTimeout(() => {
        document.getElementById('finale-msg').classList.add('show');
        document.getElementById('replay-btn').style.display = 'block';
    }, 800);

    const canvas = document.getElementById('fireworksCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#ff2a85', '#ffd1dc', '#f6c8b3', '#ff4d8d', '#ffd700'];
    let particles = [];

    function spawnHeartFirework(cx, cy) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        const count = 65;
        for (let i = 0; i < count; i++) {
            const t = (Math.PI * 2 * i) / count;
            // Parametric heart shape velocity
            const hx = 16 * Math.pow(Math.sin(t), 3);
            const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            const scale = 0.28 + Math.random() * 0.08;
            particles.push({
                x: cx, y: cy,
                vx: hx * scale,
                vy: hy * scale,
                alpha: 1,
                color: Math.random() > 0.2 ? color : '#ffffff',
                size: Math.random() * 2.5 + 1.5
            });
        }
    }

    function animate() {
        requestAnimationFrame(animate);
        ctx.fillStyle = 'rgba(8, 1, 5, 0.18)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let i = particles.length - 1; i >= 0; i--) {
            let p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.96;
            p.vy *= 0.96;
            p.vy += 0.04;
            p.alpha -= 0.012;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.fill();

            if (p.alpha <= 0) particles.splice(i, 1);
        }
        ctx.globalAlpha = 1;
    }

    spawnHeartFirework(canvas.width / 2, canvas.height * 0.38);
    setInterval(() => {
        spawnHeartFirework(
            Math.random() * (canvas.width * 0.7) + canvas.width * 0.15,
            Math.random() * (canvas.height * 0.45) + canvas.height * 0.15
        );
    }, 950);

    animate();
}