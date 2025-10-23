// ========================================
// Initialisation et Variables
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initScrollAnimations();
    initFormValidation();
    initSmoothScroll();
    initHeaderScroll();
    initReviewsScroll();
});

// ========================================
// Menu Mobile
// ========================================

function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenuWrapper = document.querySelector('.mobile-menu-wrapper');
    const links = document.querySelectorAll('.nav-links-mobile a');

    if (mobileMenuToggle && mobileMenuWrapper) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuToggle.classList.toggle('active');
            mobileMenuWrapper.classList.toggle('active');
        });

        // Fermer le menu lors du clic sur un lien
        links.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('active');
                mobileMenuWrapper.classList.remove('active');
            });
        });
    }
}

// ========================================
// Header Scroll Effect
// ========================================

function initHeaderScroll() {
    const header = document.querySelector('.liquid-glass-header');
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        // Désactiver l'effet sur mobile
        if (window.innerWidth <= 968) return;
        
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.style.padding = '0.75rem 0';
            header.style.background = 'rgba(0, 0, 0, 0.5)';
            header.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.4)';
        } else {
            navbar.style.padding = '1.25rem 0';
            header.style.background = 'rgba(0, 0, 0, 0.3)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
        }

        lastScroll = currentScroll;
    });
}

// ========================================
// Smooth Scroll
// ========================================

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Offset plus grand pour la section Contact
                const headerOffset = targetId === '#contact' ? 0 : 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// Intersection Observer pour les animations
// ========================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observer les éléments à animer
    const elementsToAnimate = document.querySelectorAll(
        '.section-title, .section-title-underline, .about-card, .service-card, .about-image, .contact-form, .contact-info'
    );

    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
}

// ========================================
// Validation du Formulaire
// ========================================

function initFormValidation() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    if (!form) return;

    // Validation en temps réel
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });

    // Soumission du formulaire
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Valider tous les champs
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (!isValid) return;

        // Animation de chargement
        const submitButton = form.querySelector('.submit-button');
        submitButton.classList.add('loading');
        submitButton.disabled = true;

        // Simuler l'envoi (remplacer par votre logique d'envoi)
        await simulateFormSubmission();

        // Afficher le message de succès
        submitButton.classList.remove('loading');
        submitButton.disabled = false;
        successMessage.classList.add('show');

        // Réinitialiser le formulaire
        form.reset();

        // Masquer le message après 5 secondes
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
    });
}

// ========================================
// Validation des champs individuels
// ========================================

function validateField(field) {
    const value = field.value.trim();
    const errorMessage = field.parentElement.querySelector('.error-message');
    let error = '';

    // Validation selon le type de champ
    switch (field.type) {
        case 'text':
            if (value.length === 0) {
                error = 'Ce champ est requis';
            } else if (value.length < 2) {
                error = 'Le nom doit contenir au moins 2 caractères';
            }
            break;

        case 'email':
            if (value.length === 0) {
                error = 'L\'email est requis';
            } else if (!isValidEmail(value)) {
                error = 'Veuillez entrer une adresse email valide';
            }
            break;

        case 'tel':
            if (value.length === 0) {
                error = 'Le téléphone est requis';
            } else if (!isValidPhone(value)) {
                error = 'Veuillez entrer un numéro de téléphone valide';
            }
            break;

        case 'textarea':
            if (value.length === 0) {
                error = 'Le message est requis';
            } else if (value.length < 10) {
                error = 'Le message doit contenir au moins 10 caractères';
            }
            break;
    }

    // Afficher ou masquer l'erreur
    if (error) {
        field.classList.add('error');
        errorMessage.textContent = error;
        return false;
    } else {
        field.classList.remove('error');
        errorMessage.textContent = '';
        return true;
    }
}

// ========================================
// Fonctions utilitaires de validation
// ========================================

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    // Accepte différents formats de numéros français
    const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// ========================================
// Simulation d'envoi de formulaire
// ========================================

function simulateFormSubmission() {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Ici, vous pouvez intégrer votre logique d'envoi
            // par exemple avec fetch() pour envoyer à un serveur
            
            // Exemple d'envoi avec fetch (décommenter et adapter) :
            /*
            fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    message: document.getElementById('message').value
                })
            })
            .then(response => response.json())
            .then(data => {
                console.log('Success:', data);
                resolve();
            })
            .catch((error) => {
                console.error('Error:', error);
                resolve();
            });
            */
            
            console.log('Formulaire soumis avec succès (simulation)');
            resolve();
        }, 2000);
    });
}

// ========================================
// Animation des particules (améliorée)
// ========================================

function createParticles() {
    const particlesContainer = document.querySelector('.light-particles');
    if (!particlesContainer) return;

    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Position aléatoire
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Taille aléatoire
        const size = Math.random() * 100 + 50;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Délai d'animation aléatoire
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Appeler la création de particules (optionnel, déjà géré par CSS)
// createParticles();

// ========================================
// Gestion du lazy loading des images
// ========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ========================================
// Performance: Debounce pour les événements de scroll
// ========================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========================================
// Accessibilité: Focus visible pour la navigation au clavier
// ========================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// ========================================
// Gestion des avis défilants
// ========================================

function initReviewsScroll() {
    const reviewsTrack = document.querySelector('.reviews-track');
    if (!reviewsTrack) return;

    // Dupliquer les avis pour l'effet infini
    const reviewCards = reviewsTrack.querySelectorAll('.review-card');
    const originalCards = Array.from(reviewCards).slice(0, 6); // Prendre les 6 premiers (non dupliqués)
    
    // Ajouter les cartes dupliquées si elles n'existent pas déjà
    if (reviewCards.length <= 6) {
        originalCards.forEach(card => {
            const clonedCard = card.cloneNode(true);
            reviewsTrack.appendChild(clonedCard);
        });
    }

    // Gestion de la pause au survol
    const reviewsContainer = document.querySelector('.reviews-container');
    if (reviewsContainer) {
        reviewsContainer.addEventListener('mouseenter', () => {
            reviewsTrack.style.animationPlayState = 'paused';
        });
        
        reviewsContainer.addEventListener('mouseleave', () => {
            reviewsTrack.style.animationPlayState = 'running';
        });
    }
}

// ========================================
// Easter Egg: Console Message
// ========================================

console.log('%c🚗 Dépannage & Carrosserie Montpellier', 'color: #3b82f6; font-size: 20px; font-weight: bold;');
console.log('%cSite développé avec HTML5, CSS3 et JavaScript moderne', 'color: #60a5fa; font-size: 14px;');
console.log('%c💼 Vous cherchez un développeur web ? Contactez-nous !', 'color: #06b6d4; font-size: 12px;');

