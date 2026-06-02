document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Intersection Observer for Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once animated to keep it visible
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Elements to animate
    const animatedElements = document.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right');
    animatedElements.forEach(el => observer.observe(el));

    // Typewriter Effect
    const words = ["Potential", "Strength", "Fitness", "Energy"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typewriterElement = document.querySelector('.typewriter');
    
    function typeEffect() {
        if(!typewriterElement) return;
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 100 : 200;
        
        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before new word
        }
        
        setTimeout(typeEffect, typeSpeed);
    }
    
    // Start typing effect
    setTimeout(typeEffect, 1000);

    // Booking Form Submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate form submission
            const btn = bookingForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Processing...';
            btn.disabled = true;
            
            setTimeout(() => {
                alert('Thank you for booking! Our team will contact you shortly to confirm your membership.');
                bookingForm.reset();
                btn.textContent = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }

    // Preloader
    window.addEventListener('load', () => {
        const preloader = document.querySelector('.preloader');
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 800); // 800ms minimum display time for effect
    });

    // Scroll Progress Bar
    window.addEventListener('scroll', () => {
        const scrollProgress = document.querySelector('.scroll-progress');
        const scrollTotal = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTotal / height) * 100;
        if(scrollProgress) {
            scrollProgress.style.width = scrolled + '%';
        }
    });

    // BMI Calculator Logic
    const heightInput = document.getElementById('bmiHeight');
    const weightInput = document.getElementById('bmiWeight');
    const heightVal = document.getElementById('heightVal');
    const weightVal = document.getElementById('weightVal');
    const bmiScore = document.getElementById('bmiScore');
    const bmiStatus = document.getElementById('bmiStatus');
    const bmiProgressFill = document.getElementById('bmiProgressFill');
    const bmiPointer = document.getElementById('bmiPointer');
    const bmiAdvice = document.getElementById('bmiAdvice');

    function calculateBMI() {
        if(!heightInput || !weightInput) return;
        
        const h = parseInt(heightInput.value);
        const w = parseInt(weightInput.value);
        
        heightVal.textContent = h + ' cm';
        weightVal.textContent = w + ' kg';
        
        const hm = h / 100;
        const bmi = (w / (hm * hm)).toFixed(1);
        bmiScore.textContent = bmi;
        
        let status = '';
        let color = '';
        let advice = '';
        
        if (bmi < 18.5) {
            status = 'Underweight';
            color = '#3b82f6'; // blue
            advice = 'Focus on a caloric surplus and structured strength training to build healthy mass.';
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            status = 'Normal';
            color = '#4ade80'; // green
            advice = 'Excellent shape! Maintain your current routine of strength, cardio, and balanced nutrition.';
        } else if (bmi >= 25 && bmi <= 29.9) {
            status = 'Overweight';
            color = '#facc15'; // yellow
            advice = 'Incorporate more HIIT and cardio sessions while maintaining a slight caloric deficit.';
        } else {
            status = 'Obese';
            color = '#ef4444'; // red
            advice = 'Start with low-impact cardio and a structured nutrition plan. Our personal trainers can help.';
        }
        
        bmiStatus.textContent = status;
        bmiStatus.style.color = color;
        bmiScore.style.color = color;
        
        // Calculate pointer position (clamped 0 to 100)
        // Let's assume <18.5 is 0-25%, 18.5-24.9 is 25-50%, 25-29.9 is 50-75%, 30+ is 75-100%
        let percent = 0;
        if (bmi < 18.5) percent = (bmi / 18.5) * 25;
        else if (bmi < 25) percent = 25 + ((bmi - 18.5) / 6.4) * 25;
        else if (bmi < 30) percent = 50 + ((bmi - 25) / 4.9) * 25;
        else {
            percent = 75 + ((bmi - 30) / 10) * 25;
            if(percent > 100) percent = 100;
        }
        
        bmiProgressFill.style.width = percent + '%';
        bmiProgressFill.style.backgroundColor = color;
        bmiPointer.style.left = percent + '%';
        bmiPointer.style.borderTopColor = color;
        bmiAdvice.textContent = advice;
    }

    if(heightInput && weightInput) {
        heightInput.addEventListener('input', calculateBMI);
        weightInput.addEventListener('input', calculateBMI);
        calculateBMI(); // Init
    }

    // --- LIVE STATUS LOGIC ---
    function updateGymStatus() {
        const now = new Date();
        const hours = now.getHours();
        
        let isOpen = false;
        let statusText = '';
        let detailedDesc = '';

        // Hours: 6 AM to 11 AM, and 4 PM (16:00) to 10 PM (22:00)
        if (hours >= 6 && hours < 11) {
            isOpen = true;
            statusText = 'Open Now';
            detailedDesc = 'We are currently open! Morning session closes at 11:00 AM.';
        } else if (hours >= 11 && hours < 16) {
            isOpen = false;
            statusText = 'Closed';
            detailedDesc = 'We are currently closed for the afternoon. Reopening at 4:00 PM.';
        } else if (hours >= 16 && hours < 22) {
            isOpen = true;
            statusText = 'Open Now';
            detailedDesc = 'We are currently open! Evening session closes at 10:00 PM.';
        } else {
            isOpen = false;
            statusText = 'Closed';
            detailedDesc = 'We are currently closed for the night. Reopening tomorrow at 6:00 AM.';
        }

        // Update Navbar Status
        const navStatus = document.getElementById('navStatus');
        const navDot = navStatus.querySelector('.status-dot');
        const navText = navStatus.querySelector('.status-text');
        
        navDot.className = `status-dot ${isOpen ? 'open' : 'closed'}`;
        navText.textContent = statusText;

        // Update Floating Status Card
        const floatingCard = document.querySelector('.floating-status-card');
        const floatingTitle = document.getElementById('floatingStatusTitle');
        const floatingDesc = document.getElementById('floatingStatusDesc');

        if(floatingCard) {
            floatingCard.className = `floating-status-card ${isOpen ? 'open' : 'closed'}`;
            floatingTitle.textContent = isOpen ? '🟢 Open Now' : '🔴 Currently Closed';
            floatingDesc.textContent = detailedDesc;
        }
    }
    
    updateGymStatus();
    setInterval(updateGymStatus, 60000); // Check every minute
});

// --- LIGHTBOX LOGIC ---
let currentImageIndex = 0;
const images = [
    "assets/images/img1.jpg", "assets/images/img2.jpg", "assets/images/img3.jpg", 
    "assets/images/img4.jpg", "assets/images/img5.jpg", "assets/images/img6.jpg", 
    "assets/images/img7.jpg", "assets/images/img8.jpg", "assets/images/img9.jpg", 
    "assets/images/img10.jpg", "assets/images/img11.jpg", "assets/images/img12.jpg", 
    "assets/images/img13.jpg", "assets/images/img14.jpg"
];

function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImage");
    lightbox.style.display = "block";
    lightboxImg.src = images[currentImageIndex];
    document.body.style.overflow = "hidden"; // Prevent scrolling
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
    document.body.style.overflow = "auto";
}

function changeImage(step) {
    currentImageIndex += step;
    if (currentImageIndex >= images.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = images.length - 1;
    }
    document.getElementById("lightboxImage").src = images[currentImageIndex];
}

// Close lightbox on clicking outside the image
document.getElementById("lightbox").addEventListener('click', function(e) {
    if (e.target === this) {
        closeLightbox();
    }
});

// --- GO TO TOP BUTTON LOGIC ---
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    // Show button after scrolling down 300px
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollTopBtn.classList.add("show");
    } else {
        scrollTopBtn.classList.remove("show");
    }
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
