// =====================================================
// SCROLL INDICATOR
// =====================================================

function updateScrollBar() {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;
    document.querySelector('.scroll-bar').style.height = scrolled + '%';
}

window.addEventListener('scroll', updateScrollBar);

// =====================================================
// HAMBURGER MENU
// =====================================================

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger) {
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Fermer le menu quand on clique sur un lien
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Fermer le menu au redimensionnement si on passe en desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth > 767) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// =====================================================
// THEME TOGGLE
// =====================================================

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Charger le thème sauvegardé
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    themeToggle.querySelector('.theme-icon').textContent = '☀️';
}

themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('light-theme');
    const icon = themeToggle.querySelector('.theme-icon');
    
    if (document.body.classList.contains('light-theme')) {
        icon.textContent = '☀️';
        localStorage.setItem('theme', 'light');
    } else {
        icon.textContent = '🌙';
        localStorage.setItem('theme', 'dark');
    }
});

// =====================================================
// BACK TO TOP BUTTON
// =====================================================

const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// =====================================================
// MAIL BUTTON
// =====================================================

const mailLink = document.querySelector('a[href="#"]');
if (mailLink && mailLink.textContent === 'Mail') {
    mailLink.href = 'mailto:aylan.haddouchi@gmail.com';
    mailLink.title = 'Envoyer un email';
}

// =====================================================
// INTERSECTION OBSERVER POUR ANIMATIONS AU SCROLL
// =====================================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = entry.target.dataset.animation || '';
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .animation-box, .effect-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// =====================================================
// SLIDER COULEUR
// =====================================================

const colorSlider = document.getElementById('colorSlider');
const colorBox = document.getElementById('colorBox');

colorSlider.addEventListener('input', function() {
    const hue = this.value;
    colorBox.style.backgroundColor = `hsl(${hue}, 100%, 50%)`;
    colorBox.style.boxShadow = `0 0 30px hsl(${hue}, 100%, 50%)`;
});

// Couleur initiale
colorBox.style.backgroundColor = `hsl(0, 100%, 50%)`;

// =====================================================
// PARTICULES SUIVEUR DE SOURIS
// =====================================================

const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

let particles = [];
let mouseX = 0;
let mouseY = 0;

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 2;
        this.speedX = Math.random() * 4 - 2;
        this.speedY = Math.random() * 4 - 2;
        this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
        this.alpha = 1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= 0.01;
    }

    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

function createParticles(x, y, count = 5) {
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y));
    }
}

canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    createParticles(mouseX, mouseY, 3);
});

canvas.addEventListener('mouseleave', () => {
    // Réinitialiser
});

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dessiner les particules
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();

        if (particles[i].alpha <= 0) {
            particles.splice(i, 1);
        }
    }

    // Dessiner le curseur
    ctx.fillStyle = 'rgba(99, 102, 241, 0.5)';
    ctx.beginPath();
    ctx.arc(mouseX, mouseY, 5, 0, Math.PI * 2);
    ctx.fill();

    requestAnimationFrame(animateParticles);
}

animateParticles();

// =====================================================
// TYPING ANIMATION
// =====================================================

const typingText = document.getElementById('typingText');
const fullText = 'Bienvenue dans ce monde merveilleux de web design et d\'animations CSS3 ! 🚀';
let currentIndex = 0;
let isDeleting = false;

function typeText() {
    if (!isDeleting) {
        if (currentIndex < fullText.length) {
            typingText.textContent += fullText[currentIndex];
            currentIndex++;
            setTimeout(typeText, 50);
        } else {
            // Commence à effacer après 2 secondes
            setTimeout(() => {
                isDeleting = true;
                deleteText();
            }, 2000);
        }
    }
}

function deleteText() {
    if (isDeleting) {
        if (currentIndex > 0) {
            typingText.textContent = fullText.substring(0, currentIndex - 1);
            currentIndex--;
            setTimeout(deleteText, 30);
        } else {
            isDeleting = false;
            setTimeout(typeText, 500);
        }
    }
}

typeText();

// =====================================================
// HOVER EFFECTS AVANCÉS
// =====================================================

// Effet de suivi de souris sur les cartes
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = (y - rect.height / 2) / 10;
        const rotateY = -(x - rect.width / 2) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
});

// =====================================================
// CONFETTI EFFECT AU CLICK BOUTONS
// =====================================================

function createConfetti(x, y) {
    const confettiPieces = [];
    for (let i = 0; i < 10; i++) {
        confettiPieces.push({
            x: x,
            y: y,
            vx: Math.random() * 8 - 4,
            vy: Math.random() * -12 - 5,
            life: 1,
            size: Math.random() * 4 + 2,
            color: `hsl(${Math.random() * 360}, 100%, 50%)`
        });
    }
    return confettiPieces;
}

let allConfetti = [];

document.querySelectorAll('.btn-hover').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        allConfetti = allConfetti.concat(createConfetti(x, y));
    });
});

// Animation du confetti
function animateConfetti() {
    allConfetti = allConfetti.filter(piece => {
        piece.y += piece.vy;
        piece.vy += 0.2; // gravité
        piece.vx *= 0.99;
        piece.life -= 0.02;
        return piece.life > 0;
    });
}

setInterval(animateConfetti, 16);

// Dessiner le confetti
const tempCanvas = document.createElement('canvas');
tempCanvas.style.position = 'fixed';
tempCanvas.style.top = '0';
tempCanvas.style.left = '0';
tempCanvas.style.pointerEvents = 'none';
tempCanvas.style.zIndex = '999';
tempCanvas.width = window.innerWidth;
tempCanvas.height = window.innerHeight;
document.body.appendChild(tempCanvas);

const tempCtx = tempCanvas.getContext('2d');

window.addEventListener('resize', () => {
    tempCanvas.width = window.innerWidth;
    tempCanvas.height = window.innerHeight;
});

function drawConfetti() {
    tempCtx.clearRect(0, 0, tempCanvas.width, tempCanvas.height);
    allConfetti.forEach(piece => {
        tempCtx.globalAlpha = piece.life;
        tempCtx.fillStyle = piece.color;
        tempCtx.fillRect(piece.x, piece.y, piece.size, piece.size);
    });
    tempCtx.globalAlpha = 1;
    requestAnimationFrame(drawConfetti);
}

drawConfetti();

// =====================================================
// PARALLAX EFFECT
// =====================================================

window.addEventListener('scroll', () => {
    const shapes = document.querySelectorAll('.shape');
    const scrollY = window.scrollY;

    shapes.forEach((shape, index) => {
        shape.style.transform = `translateY(${scrollY * (0.3 + index * 0.1)}px)`;
    });
});

// =====================================================
// CURSOR GLOW EFFECT
// =====================================================

const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
    position: fixed;
    width: 40px;
    height: 40px;
    border: 2px solid rgba(99, 102, 241, 0.5);
    border-radius: 50%;
    pointer-events: none;
    z-index: 999;
    display: none;
    box-shadow: 0 0 20px rgba(99, 102, 241, 0.3);
`;
document.body.appendChild(cursorGlow);

let mouseX_global = 0;
let mouseY_global = 0;

document.addEventListener('mousemove', (e) => {
    mouseX_global = e.clientX;
    mouseY_global = e.clientY;
    cursorGlow.style.left = (e.clientX - 20) + 'px';
    cursorGlow.style.top = (e.clientY - 20) + 'px';
    cursorGlow.style.display = 'block';
});

document.addEventListener('mouseleave', () => {
    cursorGlow.style.display = 'none';
});

// =====================================================
// RIPPLE EFFECT SUR LES BUTTONS
// =====================================================

document.querySelectorAll('.btn-primary, .btn-hover').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const ripple = document.createElement('span');
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;

        btn.style.position = 'relative';
        btn.style.overflow = 'hidden';
        btn.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Ajouter l'animation ripple au CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// =====================================================
// LAZY LOADING SIMULATION
// =====================================================

const lazyElements = document.querySelectorAll('.card, .animation-box, .effect-item');
const lazyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            lazyObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

lazyElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.5s ease';
    lazyObserver.observe(el);
});

// =====================================================
// KEYBOARD INTERACTIONS
// ===================================================== 

document.addEventListener('keydown', (e) => {
    if (e.key === ' ') {
        e.preventDefault();
        const allButtons = document.querySelectorAll('.btn-primary, .btn-hover');
        if (allButtons.length > 0) {
            allButtons[0].click();
        }
    }
});

// =====================================================
// 1. PARALLAXE AVANCÉE
// =====================================================

const parallaxSections = document.querySelectorAll(
    '.cards-section, .animations-section, .effects-section, .stats-section, .gallery-section, .interactive-section'
);

function updateParallax() {
    const scrollY = window.scrollY;
    
    parallaxSections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const distance = scrollY - sectionTop;
        const offset = distance * 0.02; // Intensité du parallaxe
        
        if (distance > -window.innerHeight && distance < window.innerHeight) {
            section.style.transform = `translateY(${offset}px)`;
        }
    });
}

window.addEventListener('scroll', updateParallax, { passive: true });

// =====================================================
// 2. WAVE TEXT ANIMATION
// =====================================================

function createWaveText(element) {
    if (!element) return;
    
    const text = element.textContent;
    element.innerHTML = '';
    
    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.className = 'wave-text-letter';
        span.style.animationDelay = index * 0.08 + 's';
        element.appendChild(span);
    });
}

const waveElements = document.querySelectorAll('.wave-text');
waveElements.forEach(el => createWaveText(el));

// =====================================================
// 3. EFFET GLITCH
// =====================================================

document.querySelectorAll('.glitch-text').forEach(el => {
    // L'effet glitch est en CSS, on peut ajouter interactivité ici si besoin
    el.addEventListener('mouseenter', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = '';
        }, 10);
    });
});

// =====================================================
// 4. COMPTEURS STATISTIQUES
// =====================================================

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    let current = 0;
    const duration = 2000; // 2 secondes
    const increment = target / (duration / 16);
    
    function update() {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }
    
    update();
}

// Déclencher les compteurs au scroll
const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = document.querySelectorAll('.stat-number');
                statNumbers.forEach(num => {
                    if (!num.hasAttribute('data-animated')) {
                        animateCounter(num);
                        num.setAttribute('data-animated', 'true');
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statsObserver.observe(statsSection);
}

// =====================================================
// 5. GALERIE ANIMATIONS
// =====================================================

const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach((item, index) => {
    item.style.animation = `scaleIn 0.6s ease-out ${index * 0.1}s both`;
});

// =====================================================
// 6. CARTES 3D FLIP
// =====================================================

document.querySelectorAll('.card').forEach(card => {
    // Ajouter un effet de light suiveur
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const rotateX = (y - rect.height / 2) / 5;
        const rotateY = -(x - rect.width / 2) / 5;
        
        card.style.transform = `
            perspective(1000px) 
            rotateX(${rotateX}deg) 
            rotateY(${rotateY}deg) 
            translateZ(30px)
        `;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
});

// =====================================================
// 7. ORBES SUPPLÉMENTAIRES - PULSE RENFORCÉ
// =====================================================

const shapes = document.querySelectorAll('.shape');
shapes.forEach((shape, index) => {
    shape.style.setProperty('--pulse-delay', index * 0.3 + 's');
});

// =====================================================
// SMOOTH SCROLL AVEC OFFSET
// =====================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offsetTop = target.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// =====================================================
// INTERSECTION OBSERVER POUR ANIMATIONS AU SCROLL
// =====================================================

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'scaleIn 0.6s ease-out both';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

document.querySelectorAll('.stat-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    revealObserver.observe(el);
});

// =====================================================
// STATS DE PERFORMANCE
// ===================================================== 

console.log('%c🎨 Page Web Spectaculaire Chargée!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%c✨ 7 Améliorations Avancées Activées:', 'color: #ec4899; font-size: 14px; font-weight: bold;');
console.log('%c1️⃣ Parallaxe Avancée', 'color: #00f5ff;');
console.log('%c2️⃣ Wave Text Animation', 'color: #00f5ff;');
console.log('%c3️⃣ Cartes 3D Flip', 'color: #00f5ff;');
console.log('%c4️⃣ Compteurs Statistiques', 'color: #00f5ff;');
console.log('%c5️⃣ Galerie avec Blur', 'color: #00f5ff;');
console.log('%c6️⃣ Effet Glitch Futuriste', 'color: #00f5ff;');
console.log('%c7️⃣ Orbes Lumineuses Avancées', 'color: #00f5ff;');
