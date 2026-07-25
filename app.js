document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. DYNAMIC TYPING ANIMATION
       ========================================================================== */
    const typedTextSpan = document.getElementById("typed-text");
    const phrases = [
        "Java Full Stack Developer",
        "Spring Boot Developer",
        "Problem Solver",
        "Software Engineer",
        "Open Source Learner"
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            // Deleting characters
            typedTextSpan.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deleting speed
        } else {
            // Typing characters
            typedTextSpan.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        // If phrase is completely typed
        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000; // Pause at the end of the phrase
            isDeleting = true;
        } 
        // If phrase is completely deleted
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Pause before typing next phrase
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start the typing animation loop
    if (typedTextSpan) {
        typeEffect();
    }


    /* ==========================================================================
       2. MOBILE NAVIGATION DRAWER
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMenu() {
        mobileToggle.classList.toggle('open');
        mobileDrawer.classList.toggle('open');
        
        // Prevent body scroll when drawer is open
        if (mobileDrawer.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMenu);
    }

    // Close drawer when links are clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileDrawer.classList.contains('open')) {
                toggleMenu();
            }
        });
    });


    /* ==========================================================================
       3. SCROLL EFFECTS (NAVBAR SHADOW & BACK-TO-TOP BUTTON)
       ========================================================================== */
    const header = document.querySelector('.navbar-header');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Navbar Scrolled styles
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top button show/hide
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    /* ==========================================================================
       4. INTERSECTION OBSERVER FOR TRANSITIONS & REVEALS
       ========================================================================== */
    // Scroll reveal sections
    const revealElements = document.querySelectorAll('.scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-up');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Reveal animation occurs only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Active Section Indicator in Navbar on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    const activeSectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.35
    });

    sections.forEach(section => activeSectionObserver.observe(section));


    /* ==========================================================================
       5. SKILL PROGRESS BAR ANIMATIONS
       ========================================================================== */
    const skillProgressBars = document.querySelectorAll('.progress-bar-fill');

    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetPercentage = bar.getAttribute('data-percent');
                bar.style.width = `${targetPercentage}%`;
                observer.unobserve(bar);
            }
        });
    }, {
        threshold: 0.1
    });

    skillProgressBars.forEach(bar => skillObserver.observe(bar));


    /* ==========================================================================
       6. ACHIEVEMENT COUNTER ANIMATIONS
       ========================================================================== */
    const counterElements = document.querySelectorAll('.achievement-card');
    
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const counterDisplay = card.querySelector('.counter');
                const target = parseInt(card.getAttribute('data-target'), 10);
                let current = 0;
                
                // Animation settings
                const duration = 2000; // 2 seconds animation duration
                const increment = Math.ceil(target / (duration / 16)); // ~60fps
                
                const updateCounter = () => {
                    current += increment;
                    if (current >= target) {
                        counterDisplay.textContent = target + (target >= 400 || target === 200 ? '+' : '');
                    } else {
                        counterDisplay.textContent = current;
                        requestAnimationFrame(updateCounter);
                    }
                };
                
                updateCounter();
                observer.unobserve(card);
            }
        });
    }, {
        threshold: 0.2
    });

    counterElements.forEach(card => counterObserver.observe(card));


    /* ==========================================================================
       7. RESUME MODAL CONTROL
       ========================================================================== */
    const resumeBtn = document.getElementById('open-resume-btn');
    const resumeModal = document.getElementById('resume-modal');
    const modalClose = document.getElementById('modal-close');

    function openModal() {
        resumeModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        resumeModal.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (resumeBtn) resumeBtn.addEventListener('click', openModal);
    if (modalClose) modalClose.addEventListener('click', closeModal);

    // Close modal if user clicks outside of the card content
    window.addEventListener('click', (e) => {
        if (e.target === resumeModal) {
            closeModal();
        }
    });


    /* ==========================================================================
       8. CONTACT FORM HANDLING & VALIDATION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const successModal = document.getElementById('success-modal');
    const successClose = document.getElementById('success-close');

    // Simple Email Regex validation
    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // Helper to toggle invalid styling class
    function validateField(element, condition) {
        const formGroup = element.parentElement;
        if (condition) {
            formGroup.classList.remove('invalid');
            return true;
        } else {
            formGroup.classList.add('invalid');
            return false;
        }
    }

    if (contactForm) {
        // Clear invalid classes on input/type action
        contactForm.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', () => {
                input.parentElement.classList.remove('invalid');
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name');
            const email = document.getElementById('form-email');
            const subject = document.getElementById('form-subject');
            const message = document.getElementById('form-message');

            const isNameValid = validateField(name, name.value.trim() !== "");
            const isEmailValid = validateField(email, isValidEmail(email.value.trim()));
            const isSubjectValid = validateField(subject, subject.value.trim() !== "");
            const isMessageValid = validateField(message, message.value.trim() !== "");

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                // Submit Simulation
                const submitBtn = contactForm.querySelector('.btn-submit');
                const btnText = submitBtn.querySelector('.btn-text');
                const spinner = submitBtn.querySelector('.loading-spinner');

                // Toggle loading state
                submitBtn.disabled = true;
                btnText.style.display = 'none';
                spinner.style.display = 'inline-block';

                // Simulate AJAX response
                setTimeout(() => {
                    // Reset button states
                    submitBtn.disabled = false;
                    btnText.style.display = 'inline-block';
                    spinner.style.display = 'none';

                    // Clear inputs
                    contactForm.reset();

                    // Open success modal
                    successModal.classList.add('open');
                    document.body.style.overflow = 'hidden';
                }, 1500);
            }
        });
    }

    // Close success modal
    if (successClose) {
        successClose.addEventListener('click', () => {
            successModal.classList.remove('open');
            document.body.style.overflow = '';
        });
    }
});
