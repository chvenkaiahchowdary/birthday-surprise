/**
 * script.js - Interactive Functionality for Romantic Birthday Surprise Website
 * Fixed: Music player, smooth navigation, Photos folder integration
 */

document.addEventListener('DOMContentLoaded', () => {
    // Hide loading screen after 1 second
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('fade-out');
            setTimeout(() => loadingScreen.remove(), 800);
        }
    }, 1000);

    // Initialize Background Particles (Floating Hearts)
    initBackgroundParticles();

    // Load Configuration from photos.js
    const config = window.websiteConfig || {
        wifeName: "My Love",
        birthdayDate: "2026-12-15T00:00:00",
        letterMessage: "My Dearest Love,\n\nHappy Birthday! You are my everything.",
        photos: [],
        timeline: [],
        musicUrl: "",
        finalMessage: "I love you forever.",
        signatureName: "Forever Yours"
    };

    // Apply configuration to DOM
    applyConfiguration(config);

    // Countdown Timer
    initCountdown(config.birthdayDate);

    // Navigation & Section Switching (FIXED)
    initNavigation();

    // Love Letter
    initLoveLetter(config.letterMessage);

    // Photo Gallery & Uploads / Drag-and-Drop / Lightbox
    initPhotoGallery(config.photos);

    // Special wedding album spotlight from Photos/Main Photos
    initWeddingSpotlight();

    // Timeline
    initTimeline(config.timeline);

    // Birthday Cake & Candles
    initCake();

    // Special Message & Final Surprise
    initSurpriseSections(config);

    // Background Music Player (FIXED - unified player)
    initMusicPlayer(config.musicUrl);
});

/* --- Background Floating Hearts --- */
function initBackgroundParticles() {
    const container = document.getElementById('backgroundParticles');
    if (!container) return;

    const heartSymbols = ['❤️', '💖', '✨', '💕', '🌸', '💫'];
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-heart-particle';
        particle.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.fontSize = `${Math.random() * 1.5 + 0.8}rem`;
        particle.style.animationDuration = `${Math.random() * 6 + 6}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(particle);
    }
}

/* --- Apply Configuration --- */
function applyConfiguration(config) {
    const wifeNameEl = document.getElementById('wifeName');
    const letterWifeNameEl = document.getElementById('letterWifeName');
    const signatureNameEl = document.getElementById('signatureName');
    const finalMessageTextEl = document.getElementById('finalMessageText');
    const finalSignatureNameEl = document.getElementById('finalSignatureName');

    if (wifeNameEl) wifeNameEl.textContent = config.wifeName;
    if (letterWifeNameEl) letterWifeNameEl.textContent = config.wifeName;
    if (signatureNameEl) signatureNameEl.textContent = config.signatureName || "Forever Yours";
    if (finalMessageTextEl) finalMessageTextEl.textContent = config.finalMessage;
    if (finalSignatureNameEl) finalSignatureNameEl.textContent = config.signatureName || "Forever Yours";
}

/* --- Countdown Timer --- */
function initCountdown(targetDateStr) {
    const targetDate = new Date(targetDateStr).getTime();

    const daysEl = document.getElementById('countdownDays');
    const hoursEl = document.getElementById('countdownHours');
    const minutesEl = document.getElementById('countdownMinutes');
    const secondsEl = document.getElementById('countdownSeconds');

    function updateTimer() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            if (daysEl) daysEl.textContent = "00";
            if (hoursEl) hoursEl.textContent = "00";
            if (minutesEl) minutesEl.textContent = "00";
            if (secondsEl) secondsEl.textContent = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

/* --- Navigation & Section Switching (FIXED) --- */
function initNavigation() {
    const openBtn = document.getElementById('openSurpriseBtn');
    const navigation = document.querySelector('.navigation');
    const landingSection = document.getElementById('landingSection');
    const navLinks = document.querySelectorAll('.nav-link');
    const navLogo = document.getElementById('navLogo');

    const sections = {
        'loveLetter': document.getElementById('letterSection'),
        'photoGallery': document.getElementById('gallerySection'),
        'timeline': document.getElementById('timelineSection'),
        'cake': document.getElementById('cakeSection'),
        'specialMessage': document.getElementById('messageSection')
    };

    function showSection(sectionKey, pushState = true) {
        // Hide landing
        if (landingSection) {
            landingSection.classList.remove('active-section');
            landingSection.style.display = 'none';
        }

        // Show nav
        if (navigation) navigation.style.display = 'flex';

        // Hide all main sections with smooth transition
        Object.values(sections).forEach(sec => {
            if (sec) {
                sec.classList.remove('active-section');
                sec.classList.add('hidden-section');
                sec.style.display = 'none';
            }
        });

        // Hide final surprise if open
        const finalSec = document.getElementById('finalSurpriseSection');
        if (finalSec) {
            finalSec.classList.remove('active-section');
            finalSec.classList.add('hidden-section');
            finalSec.style.display = 'none';
        }

        // Show target section
        const target = sections[sectionKey];
        if (target) {
            target.style.display = 'flex';
            // Force reflow for animation
            target.offsetHeight;
            target.classList.remove('hidden-section');
            target.classList.add('active-section');
        }

        // Update nav active link
        navLinks.forEach(link => {
            if (link.getAttribute('data-section') === sectionKey) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (openBtn) {
        openBtn.addEventListener('click', () => {
            showSection('loveLetter');
            triggerHeartExplosion();
        });
    }

    if (navLogo) {
        navLogo.addEventListener('click', () => {
            showSection('loveLetter');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const secKey = link.getAttribute('data-section');
            showSection(secKey);
        });
    });
}

/* --- Love Letter --- */
function initLoveLetter(messageText) {
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    const letterBody = document.getElementById('letterBody');
    const closeLetterBtn = document.querySelector('.close-letter-btn');

    let isTyped = false;

    if (envelope) {
        envelope.addEventListener('click', () => {
            envelope.classList.add('open');
            setTimeout(() => {
                letter.classList.remove('hidden');
                letter.classList.add('show');
                if (!isTyped && letterBody) {
                    isTyped = true;
                    typeWriter(letterBody, messageText, 25);
                }
            }, 400);
        });
    }

    if (closeLetterBtn) {
        closeLetterBtn.addEventListener('click', () => {
            letter.classList.remove('show');
            setTimeout(() => {
                letter.classList.add('hidden');
                envelope.classList.remove('open');
            }, 400);
        });
    }
}

function typeWriter(element, text, speed) {
    element.innerHTML = '';
    let i = 0;
    function type() {
        if (i < text.length) {
            if (text.charAt(i) === '\n') {
                element.innerHTML += '<br>';
            } else {
                element.innerHTML += text.charAt(i);
            }
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

/* --- Photo Gallery & Uploads / Drag-Drop / Lightbox --- */
let currentPhotos = [];
let lightboxIndex = 0;

function initPhotoGallery(initialPhotos) {
    currentPhotos = [...initialPhotos];
    renderPhotoGrid();

    const addPhotosBtn = document.getElementById('addPhotosBtn');
    const photoInput = document.getElementById('photoInput');
    const dropZone = document.getElementById('dropZone');
    const photoInputHidden = document.getElementById('photoInputHidden');

    if (addPhotosBtn && photoInput) {
        addPhotosBtn.addEventListener('click', () => photoInput.click());
        photoInput.addEventListener('change', handleFileSelect);
    }

    if (photoInputHidden) {
        photoInputHidden.addEventListener('change', handleFileSelect);
    }

    if (dropZone) {
        dropZone.addEventListener('click', () => photoInput.click());
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.style.borderColor = 'var(--primary-pink)';
            dropZone.style.background = 'rgba(255, 101, 132, 0.1)';
        });
        dropZone.addEventListener('dragleave', () => {
            dropZone.style.borderColor = 'var(--secondary-pink)';
            dropZone.style.background = 'rgba(255, 255, 255, 0.4)';
        });
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.style.borderColor = 'var(--secondary-pink)';
            dropZone.style.background = 'rgba(255, 255, 255, 0.4)';
            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                processFiles(e.dataTransfer.files);
            }
        });
    }

    // Lightbox controls
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    }
    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => navigateLightbox(1));
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }
}

function handleFileSelect(e) {
    const files = e.target.files;
    if (files && files.length > 0) {
        processFiles(files);
    }
}

function processFiles(files) {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

    Array.from(files).forEach(file => {
        if (!validTypes.includes(file.type)) {
            alert(`Invalid file type (${file.name}). Please select JPG, PNG, or WEBP images.`);
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            currentPhotos.push({
                url: e.target.result,
                caption: file.name.substring(0, file.name.lastIndexOf('.')) || 'Special Memory ❤️',
                isLocal: true
            });
            renderPhotoGrid();
        };
        reader.readAsDataURL(file);
    });
}

function renderPhotoGrid() {
    const grid = document.getElementById('photoGrid');
    if (!grid) return;

    grid.innerHTML = '';

    if (currentPhotos.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--lavender);">No photos yet. Click "Add Photos" to upload your memories!</p>';
        return;
    }

    currentPhotos.forEach((photo, index) => {
        const card = document.createElement('div');
        card.className = 'photo-card';
        card.innerHTML = `
            <div class="photo-wrapper" data-index="${index}">
                <img src="${photo.url}" alt="${photo.caption}" loading="lazy">
            </div>
            <div class="photo-caption-box">
                <span class="photo-caption" contenteditable="true" title="Click to edit caption">${photo.caption}</span>
                ${photo.isLocal ? `<button class="delete-photo-btn" data-index="${index}" title="Remove photo"><i class="fas fa-trash"></i></button>` : `<i class="fas fa-heart" style="color:var(--primary-pink)"></i>`}
            </div>
        `;

        // Click image to open lightbox
        card.querySelector('.photo-wrapper').addEventListener('click', () => {
            openLightbox(index);
        });

        // Delete button
        const delBtn = card.querySelector('.delete-photo-btn');
        if (delBtn) {
            delBtn.addEventListener('click', (ev) => {
                ev.stopPropagation();
                currentPhotos.splice(index, 1);
                renderPhotoGrid();
            });
        }

        // Caption edit sync
        const captionSpan = card.querySelector('.photo-caption');
        captionSpan.addEventListener('blur', () => {
            currentPhotos[index].caption = captionSpan.textContent;
        });

        grid.appendChild(card);
    });
}

function openLightbox(index) {
    lightboxIndex = index;
    updateLightboxContent();
    const lightbox = document.getElementById('lightbox');
    if (lightbox) lightbox.classList.remove('hidden');
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) lightbox.classList.add('hidden');
}

function navigateLightbox(direction) {
    lightboxIndex += direction;
    if (lightboxIndex < 0) {
        lightboxIndex = currentPhotos.length - 1;
    } else if (lightboxIndex >= currentPhotos.length) {
        lightboxIndex = 0;
    }
    updateLightboxContent();
}

function updateLightboxContent() {
    const img = document.getElementById('lightboxImage');
    const caption = document.getElementById('lightboxCaption');
    if (currentPhotos[lightboxIndex]) {
        if (img) img.src = currentPhotos[lightboxIndex].url;
        if (caption) caption.textContent = currentPhotos[lightboxIndex].caption;
    }
}

/* --- Timeline --- */
function initTimeline(timelineData) {
    const container = document.getElementById('timeline');
    if (!container || !timelineData) return;

    container.innerHTML = '';

    timelineData.forEach((item, index) => {
        const el = document.createElement('div');
        el.className = 'timeline-item';
        el.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <span class="timeline-date" contenteditable="true">${item.date}</span>
                <h3 contenteditable="true">${item.title}</h3>
                <p contenteditable="true">${item.description}</p>
                ${item.image ? `
                    <div class="timeline-image">
                        <img src="${item.image}" alt="${item.title}" loading="lazy">
                    </div>
                ` : ''}
            </div>
        `;
        container.appendChild(el);
    });
}

/* --- Birthday Cake & Candles --- */
function initCake() {
    const candleContainer = document.getElementById('candleContainer');
    const blowBtn = document.getElementById('blowCandlesBtn');
    const birthdayMusicBtn = document.getElementById('birthdayMusicBtn');
    const birthdayMessage = document.getElementById('birthdayMessage');

    const candleCount = 5;
    if (candleContainer) {
        candleContainer.innerHTML = '';
        for (let i = 0; i < candleCount; i++) {
            const candle = document.createElement('div');
            candle.className = 'candle';
            candle.innerHTML = `<div class="flame"></div>`;
            candle.addEventListener('click', () => {
                const flame = candle.querySelector('.flame');
                if (flame) flame.classList.toggle('extinguished');
                checkAllCandlesOut();
            });
            candleContainer.appendChild(candle);
        }
    }

    if (blowBtn) {
        blowBtn.addEventListener('click', () => {
            const flames = document.querySelectorAll('.flame');
            flames.forEach(f => f.classList.add('extinguished'));
            triggerConfetti();
            triggerHeartExplosion();
            if (birthdayMessage) birthdayMessage.classList.remove('hidden');
        });
    }

    if (birthdayMusicBtn) {
        birthdayMusicBtn.addEventListener('click', () => {
            const audio = document.getElementById('backgroundMusic');
            const playBtn = document.getElementById('musicPlayBtn');
            if (audio) {
                audio.play().then(() => {
                    if (playBtn) playBtn.innerHTML = '<i class="fas fa-pause"></i>';
                }).catch(e => console.log("Audio play error:", e));
            }
        });
    }
}

function checkAllCandlesOut() {
    const flames = document.querySelectorAll('.flame');
    const allOut = Array.from(flames).every(f => f.classList.contains('extinguished'));
    const birthdayMessage = document.getElementById('birthdayMessage');
    if (allOut && birthdayMessage) {
        triggerConfetti();
        triggerHeartExplosion();
        birthdayMessage.classList.remove('hidden');
    }
}

/* --- Confetti & Heart Explosion Effects --- */
function triggerConfetti() {
    const colors = ['#ff6584', '#ff8fab', '#ffd166', '#ffb703', '#e0c3fc', '#ffffff'];
    for (let i = 0; i < 80; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = `${Math.random() * 100}vw`;
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = `${Math.random() * 2 + 2}s`;
        piece.style.animationDelay = `${Math.random() * 0.5}s`;
        document.body.appendChild(piece);
        setTimeout(() => piece.remove(), 4000);
    }
}

function triggerHeartExplosion() {
    const symbols = ['❤️', '💖', '💕', '✨', '🌹'];
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
        heart.style.position = 'fixed';
        heart.style.left = '50vw';
        heart.style.top = '50vh';
        heart.style.fontSize = `${Math.random() * 2 + 1}rem`;
        heart.style.zIndex = '9999';
        heart.style.pointerEvents = 'none';

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 300 + 100;
        const targetX = Math.cos(angle) * distance;
        const targetY = Math.sin(angle) * distance;

        heart.style.transition = 'all 1.2s cubic-bezier(0.1, 0.8, 0.3, 1)';
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.transform = `translate(${targetX}px, ${targetY}px) scale(1.5)`;
            heart.style.opacity = '0';
        }, 20);

        setTimeout(() => heart.remove(), 1200);
    }
}

/* --- Special Message & Final Surprise --- */
function initSurpriseSections(config) {
    const oneMoreBtn = document.getElementById('oneMoreSurpriseBtn');
    const messageSection = document.getElementById('messageSection');
    const finalSection = document.getElementById('finalSurpriseSection');

    if (oneMoreBtn && messageSection && finalSection) {
        oneMoreBtn.addEventListener('click', () => {
            messageSection.classList.remove('active-section');
            messageSection.classList.add('hidden-section');
            messageSection.style.display = 'none';

            finalSection.style.display = 'flex';
            setTimeout(() => {
                finalSection.classList.remove('hidden-section');
                finalSection.classList.add('active-section');
                triggerConfetti();
                triggerHeartExplosion();
            }, 50);

            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

/* --- Background Music Player (FIXED - Unified) --- */
function initMusicPlayer(musicUrl) {
    const audio = document.getElementById('backgroundMusic');
    const playBtn = document.getElementById('musicPlayBtn');
    const musicToggle = document.getElementById('musicToggle');
    const volumeControl = document.getElementById('volumeControl');

    if (!audio) return;

    if (musicUrl) {
        audio.src = musicUrl;
    }

    // Set up audio event listeners
    audio.addEventListener('play', () => {
        updatePlayButtons(true);
    });
    audio.addEventListener('pause', () => {
        updatePlayButtons(false);
    });
    audio.addEventListener('ended', () => {
        updatePlayButtons(false);
    });

    function updatePlayButtons(playing) {
        if (playBtn) playBtn.innerHTML = playing ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
        if (musicToggle) musicToggle.innerHTML = playing ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
    }

    // Main play/pause button (bottom player)
    if (playBtn) {
        playBtn.addEventListener('click', togglePlay);
    }

    // Nav toggle button
    if (musicToggle) {
        musicToggle.addEventListener('click', togglePlay);
    }

    function togglePlay() {
        if (audio.paused) {
            audio.play().catch(e => {
                console.log("Audio play error:", e);
                alert("Please add your background MP3 file in Photos/birthday-music.mp3");
            });
        } else {
            audio.pause();
        }
    }

    if (volumeControl && audio) {
        volumeControl.addEventListener('input', (e) => {
            audio.volume = e.target.value / 100;
        });
        audio.volume = 0.5;
    }
}

/* --- Wedding Day Spotlight Album --- */
function initWeddingSpotlight() {
    const photos = [
        { src: 'Photos/Main%20Photos/web/1000004974.webp', caption: 'The ceremony — a promise for a lifetime' },
        { src: 'Photos/Main%20Photos/web/1000004985.webp', caption: 'Side by side, always' },
        { src: 'Photos/Main%20Photos/web/1000004963.webp', caption: 'Our first chapter — and my favourite beginning' },
        { src: 'Photos/Main%20Photos/web/1000004967.webp', caption: 'Two hearts, one promise' },
        { src: 'Photos/Main%20Photos/web/1000004656.webp', caption: 'The smile I fell for' }
    ];
    const viewer = document.getElementById('weddingViewer');
    const viewerImage = document.getElementById('weddingViewerImage');
    const viewerCaption = document.getElementById('weddingViewerCaption');
    const viewerCount = document.getElementById('weddingViewerCount');
    const strip = document.getElementById('weddingFilmstrip');
    if (!viewer || !viewerImage || !strip) return;

    let activeIndex = 0;
    let lastFocusedElement = null;

    function showPhoto(index) {
        activeIndex = (index + photos.length) % photos.length;
        viewerImage.src = photos[activeIndex].src;
        viewerCaption.textContent = photos[activeIndex].caption;
        viewerCount.textContent = `${activeIndex + 1} / ${photos.length}`;
    }
    function openViewer(index) {
        lastFocusedElement = document.activeElement;
        showPhoto(index);
        viewer.classList.add('is-open');
        viewer.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        document.getElementById('weddingViewerClose')?.focus();
    }
    function closeViewer() {
        viewer.classList.remove('is-open');
        viewer.setAttribute('aria-hidden', 'true');
        viewerImage.src = '';
        document.body.style.overflow = '';
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
    }

    document.querySelectorAll('[data-wedding-photo]').forEach(button => {
        button.addEventListener('click', () => openViewer(Number(button.dataset.weddingPhoto)));
    });
    document.getElementById('weddingViewerClose')?.addEventListener('click', closeViewer);
    document.getElementById('weddingViewerPrev')?.addEventListener('click', () => showPhoto(activeIndex - 1));
    document.getElementById('weddingViewerNext')?.addEventListener('click', () => showPhoto(activeIndex + 1));
    viewer.addEventListener('click', event => { if (event.target === viewer) closeViewer(); });
    document.addEventListener('keydown', event => {
        if (!viewer.classList.contains('is-open')) return;
        if (event.key === 'Escape') closeViewer();
        if (event.key === 'ArrowLeft') showPhoto(activeIndex - 1);
        if (event.key === 'ArrowRight') showPhoto(activeIndex + 1);
    });

    document.getElementById('weddingScrollPrev')?.addEventListener('click', () => {
        strip.scrollBy({ left: -strip.clientWidth * 0.75, behavior: 'smooth' });
    });
    document.getElementById('weddingScrollNext')?.addEventListener('click', () => {
        strip.scrollBy({ left: strip.clientWidth * 0.75, behavior: 'smooth' });
    });
}
