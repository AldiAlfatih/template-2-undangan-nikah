document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Handle Guest Name from URL (?to=Bapak%20Budi)
    const urlParams = new URLSearchParams(window.location.search);
    const guestNameParam = urlParams.get('to');
    const guestNameElement = document.getElementById('guest-name');
    
    if (guestNameParam) {
        guestNameElement.innerText = guestNameParam;
    } else {
        guestNameElement.innerText = "Tamu Undangan";
    }

    // 2. Open Invitation Logic
    const btnOpen = document.getElementById('open-invitation');
    const coverSection = document.getElementById('cover');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');
    
    btnOpen.addEventListener('click', () => {
        // Slide up animation
        coverSection.classList.add('slide-up');
        
        // Show main content
        mainContent.classList.remove('hidden');
        
        // Play music (starts from beginning or specific time)
        bgMusic.currentTime = 45; // Start at 0:45 (Reff: "Buat apalah susah...")
        bgMusic.play().catch(e => console.log("Audio autoplay was prevented:", e));
        
        // Remove cover from DOM after animation completes to free up scroll
        setTimeout(() => {
            coverSection.style.display = 'none';
        }, 1000);
    });

    // 3. Audio Control Logic
    const audioControl = document.getElementById('audio-control');
    const iconPlay = document.getElementById('icon-play');
    const iconPause = document.getElementById('icon-pause');
    
    audioControl.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            iconPlay.classList.add('hidden');
            iconPause.classList.remove('hidden');
        } else {
            bgMusic.pause();
            iconPause.classList.add('hidden');
            iconPlay.classList.remove('hidden');
        }
    });

    // 4. Countdown Logic (Target: 08 August 2026, 09:00:00)
    const targetDate = new Date('2026-08-08T09:00:00').getTime();
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            daysEl.innerText = "00";
            hoursEl.innerText = "00";
            minutesEl.innerText = "00";
            secondsEl.innerText = "00";
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        daysEl.innerText = days.toString().padStart(2, '0');
        hoursEl.innerText = hours.toString().padStart(2, '0');
        minutesEl.innerText = minutes.toString().padStart(2, '0');
        secondsEl.innerText = seconds.toString().padStart(2, '0');
    };
    
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // 5. Intersection Observer for AOS-like Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });

    // 6. Copy to Clipboard
    const copyBtns = document.querySelectorAll('.copy-btn');
    
    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const textToCopy = document.getElementById(targetId).innerText;
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalText = btn.innerText;
                btn.innerText = 'Tersalin!';
                btn.style.backgroundColor = 'var(--color-sage-dark)';
                btn.style.color = 'var(--color-white)';
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.backgroundColor = 'transparent';
                    btn.style.color = 'var(--color-sage-dark)';
                }, 2000);
            }).catch(err => console.error('Failed to copy: ', err));
        });
    });

    // 7. Forms handling
    const rsvpForm = document.getElementById('rsvp-form');
    const rsvpAttendance = document.getElementById('rsvp-attendance');
    const guestCountGroup = document.getElementById('guest-count-group');

    if(rsvpAttendance) {
        rsvpAttendance.addEventListener('change', (e) => {
            if(e.target.value === 'Tidak Hadir') {
                guestCountGroup.style.display = 'none';
            } else {
                guestCountGroup.style.display = 'block';
            }
        });
    }

    if(rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = rsvpForm.querySelector('button[type="submit"]');
            btn.innerText = 'Terkirim!';
            btn.style.backgroundColor = '#4CAF50';
            btn.style.borderColor = '#4CAF50';
            
            setTimeout(() => {
                btn.innerText = 'Kirim Konfirmasi';
                btn.style.backgroundColor = 'var(--color-sage-dark)';
                btn.style.borderColor = 'var(--color-sage-dark)';
                rsvpForm.reset();
            }, 3000);
        });
    }

    const wishesForm = document.getElementById('wishes-form');
    const wishesList = document.getElementById('wishes-list');
    
    if(wishesForm) {
        wishesForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('wish-name').value;
            const message = document.getElementById('wish-message').value;
            
            const newWish = document.createElement('div');
            newWish.className = 'wish-item';
            newWish.innerHTML = `<h4>${name.replace(/</g, "&lt;")}</h4><p>${message.replace(/</g, "&lt;")}</p>`;
            
            wishesList.insertBefore(newWish, wishesList.firstChild);
            
            const btn = wishesForm.querySelector('button[type="submit"]');
            btn.innerText = 'Terkirim!';
            
            setTimeout(() => {
                btn.innerText = 'Kirim Ucapan';
                wishesForm.reset();
            }, 3000);
        });
    }
});
