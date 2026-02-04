// ===== CONFIGURATION =====
const LOGIN_CREDENTIALS = {
    username: 'tanushrestha',
    password: '1022' 
};

// ===== DOM ELEMENTS =====
const loginScreen = document.getElementById('loginScreen');
const doorScreen = document.getElementById('doorScreen');
const mainContent = document.getElementById('mainContent');
const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');

// ===== STATE =====
let musicPlaying = false;

// ===== LOGIN HANDLING =====
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    // Validate credentials
    if (username === LOGIN_CREDENTIALS.username && password === LOGIN_CREDENTIALS.password) {
        // Success - trigger door opening animation
        errorMessage.textContent = '';
        openTheDoors();
    } else {
        // Error - show message
        errorMessage.textContent = '❌ Invalid credentials. Try again, my love.';
        
        // Shake the login box
        const loginBox = document.querySelector('.login-box');
        loginBox.style.animation = 'none';
        setTimeout(() => {
            loginBox.style.animation = 'fadeInUp 0.8s ease';
        }, 10);
    }
});

// ===== DOOR OPENING ANIMATION =====
function openTheDoors() {
    // Hide login screen
    loginScreen.classList.remove('active');
    
    // Show door screen
    doorScreen.classList.add('active');
    
    // Trigger door opening after a brief delay
    setTimeout(() => {
        const doors = document.querySelectorAll('.door');
        doors.forEach(door => door.classList.add('open'));
    }, 500);
    
    // Transition to main content after animation completes
    setTimeout(() => {
        doorScreen.classList.remove('active');
        mainContent.classList.add('active');
        
        // Initialize scroll animations
        initScrollAnimations();
        
        // Auto-play music (browsers may block this)
        tryAutoPlayMusic();
    }, 4000);
}

// ===== MUSIC CONTROL =====
musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
        backgroundMusic.pause();
        musicToggle.querySelector('.music-icon').textContent = '🔇';
        musicPlaying = false;
    } else {
        // Try to play with user interaction
        backgroundMusic.play()
            .then(() => {
                musicToggle.querySelector('.music-icon').textContent = '🎵';
                musicPlaying = true;
            })
            .catch(err => {
                console.log('Audio playback failed:', err);
                alert('Unable to play audio. Please check if the audio file path is correct.');
            });
    }
});

function tryAutoPlayMusic() {
    // Note: Most browsers block autoplay without user interaction
    // This will only work if user has interacted with the page
    backgroundMusic.play()
        .then(() => {
            musicPlaying = true;
            musicToggle.querySelector('.music-icon').textContent = '🎵';
        })
        .catch(err => {
            console.log('Auto-play blocked. Click the music button to play audio.');
            musicPlaying = false;
            musicToggle.querySelector('.music-icon').textContent = '🔇';
        });
}

// ===== PHOTO GALLERY LIGHTBOX =====
let currentImageIndex = 0;
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

// Open lightbox when clicking gallery item
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentImageIndex = index;
        openLightbox();
    });
});

function openLightbox() {
    const img = galleryItems[currentImageIndex].querySelector('img');
    const caption = galleryItems[currentImageIndex].querySelector('.gallery-caption');
    
    lightbox.classList.add('active');
    lightboxImg.src = img.src;
    lightboxCaption.textContent = caption ? caption.textContent : '';
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
    openLightbox();
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
    openLightbox();
}

// Lightbox controls
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrevImage);
lightboxNext.addEventListener('click', showNextImage);

// Close lightbox when clicking outside image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    }
});

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const memoryCards = document.querySelectorAll('.memory-card');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, observerOptions);
    
    memoryCards.forEach(card => {
        observer.observe(card);
    });
    
    // Animate gallery items on scroll
    galleryItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        observer.observe(item);
        
        item.addEventListener('reveal', () => {
            setTimeout(() => {
                item.style.transition = 'all 0.6s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 50);
        });
    });
}

// ===== PARALLAX EFFECT FOR HERO =====
window.addEventListener('scroll', () => {
    if (mainContent.classList.contains('active')) {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            const heroContent = hero.querySelector('.hero-content');
            if (heroContent && scrolled < hero.offsetHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
                heroContent.style.opacity = 1 - (scrolled / hero.offsetHeight);
            }
        }
    }
});

// ===== HEART CURSOR EFFECT (Optional) =====
let heartTimeout;

document.addEventListener('click', (e) => {
    if (mainContent.classList.contains('active')) {
        createClickHeart(e.pageX, e.pageY);
    }
});

function createClickHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'click-heart';
    heart.innerHTML = '❤️';
    heart.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        font-size: 20px;
        pointer-events: none;
        z-index: 9999;
        animation: floatUpHeart 1.5s ease-out forwards;
    `;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 1500);
}

// Add the animation for click hearts
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUpHeart {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) scale(0.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== TYPEWRITER EFFECT FOR HERO SUBTITLE =====
function typeWriterEffect() {
    const subtitle = document.querySelector('.hero-subtitle');
    if (!subtitle) return;
    
    const text = subtitle.textContent;
    subtitle.textContent = '';
    subtitle.style.opacity = '1';
    
    let i = 0;
    const speed = 50;
    
    function type() {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    setTimeout(type, 1000);
}

// ===== PARTICLE HEARTS BACKGROUND =====
function createFloatingHearts() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'particle-heart';
        heart.innerHTML = '💕';
        heart.style.cssText = `
            position: absolute;
            left: ${Math.random() * 100}%;
            bottom: -50px;
            font-size: ${Math.random() * 20 + 10}px;
            opacity: ${Math.random() * 0.5 + 0.2};
            pointer-events: none;
            animation: riseUp ${Math.random() * 3 + 4}s linear forwards;
        `;
        
        hero.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }, 3000);
}

// Add rise up animation
const riseStyle = document.createElement('style');
riseStyle.textContent = `
    @keyframes riseUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.6;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(riseStyle);

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== INITIALIZE ON LOAD =====
window.addEventListener('load', () => {
    // Set initial music icon
    musicToggle.querySelector('.music-icon').textContent = '🔇';
});

// ===== MEMORY CARD HOVER EFFECTS =====
document.addEventListener('DOMContentLoaded', () => {
    const memoryCards = document.querySelectorAll('.memory-card');
    
    memoryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
});

// ===== EASTER EGG: Konami Code =====
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        triggerEasterEgg();
    }
});

function triggerEasterEgg() {
    // Create heart explosion
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.cssText = `
                position: fixed;
                left: 50%;
                top: 50%;
                font-size: 30px;
                pointer-events: none;
                z-index: 10000;
                animation: explodeHeart ${Math.random() * 2 + 1}s ease-out forwards;
            `;
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 3000);
        }, i * 50);
    }
}

// Add explosion animation
const explodeStyle = document.createElement('style');
explodeStyle.textContent = `
    @keyframes explodeHeart {
        0% {
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(
                calc(-50% + ${Math.random() * 400 - 200}px),
                calc(-50% + ${Math.random() * 400 - 200}px)
            ) scale(2) rotate(${Math.random() * 720}deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(explodeStyle);

// ===== ADD MORE INTERACTIVITY =====
// Letter paper hover effect
const letterPaper = document.querySelector('.letter-paper');
if (letterPaper) {
    letterPaper.addEventListener('mousemove', (e) => {
        const rect = letterPaper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 30;
        const rotateY = (centerX - x) / 30;
        
        letterPaper.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    letterPaper.addEventListener('mouseleave', () => {
        letterPaper.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
}

// ===== CONFETTI ON SUCCESSFUL LOGIN =====
function createConfetti() {
    const colors = ['#ff6b9d', '#ffa8c5', '#c44569', '#f4c430', '#ff6b9d'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}vw;
                top: -10px;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                opacity: 0.8;
                pointer-events: none;
                z-index: 10000;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                animation: fallConfetti ${Math.random() * 3 + 2}s linear forwards;
            `;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 5000);
        }, i * 30);
    }
}

// Add confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes fallConfetti {
        0% {
            transform: translateY(0) rotate(0deg);
        }
        100% {
            transform: translateY(100vh) rotate(${Math.random() * 720}deg);
        }
    }
`;
document.head.appendChild(confettiStyle);

// Update openTheDoors to include confetti
const originalOpenTheDoors = openTheDoors;
openTheDoors = function() {
    createConfetti();
    originalOpenTheDoors();
};

