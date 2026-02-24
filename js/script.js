// ==========================================
// RAM Store - JavaScript з анімаціями
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // === NAVIGATION ===
    const navbar = document.querySelector('.navbar');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    // Scroll effect для navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Burger menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu при кліку на посилання
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close menu при кліку поза меню
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // === PAGE TRANSITIONS ===
    const createPageTransition = () => {
        const transition = document.createElement('div');
        transition.className = 'page-transition';
        transition.innerHTML = '<div class="transition-loader"></div>';
        document.body.appendChild(transition);
        return transition;
    };

    const pageTransition = createPageTransition();

    // Smooth page transitions
    const links = document.querySelectorAll('a[href^="index.html"], a[href^="catalog.html"], a[href^="types.html"], a[href^="guide.html"], a[href^="contact.html"], a[href^="portfolio.html"], a[href^="multik.html"], a[href^="about.html"], a[href^="delivery.html"], a[href^="payment.html"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href && !href.startsWith('#')) {
                e.preventDefault();
                
                pageTransition.classList.add('active');
                
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            }
        });
    });

    // Видаляємо transition overlay при завантаженні
    window.addEventListener('load', () => {
        setTimeout(() => {
            pageTransition.classList.remove('active');
        }, 300);
    });

    // === SCROLL ANIMATIONS ===
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Спостерігаємо за всіма елементами з анімаціями
    const animatedElements = document.querySelectorAll(
        '.section-title, .category-card, .feature-item, .product-card, .fade-in-up'
    );

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Додаткова анімація з затримкою для cards
    document.querySelectorAll('.category-card, .product-card, .feature-item').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    // === PARTICLES EFFECT ===
    const createParticles = () => {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles-container';
        particlesContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 0;
            overflow: hidden;
        `;

        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = Math.random() * 4 + 2;
            const x = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;
            const opacity = Math.random() * 0.3 + 0.1;

            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: radial-gradient(circle, var(--primary-color), transparent);
                border-radius: 50%;
                left: ${x}%;
                bottom: -10px;
                opacity: ${opacity};
                animation: floatUp ${duration}s linear ${delay}s infinite;
            `;

            particlesContainer.appendChild(particle);
        }

        document.body.appendChild(particlesContainer);

        // CSS для анімації particles
        if (!document.getElementById('particles-style')) {
            const style = document.createElement('style');
            style.id = 'particles-style';
            style.textContent = `
                @keyframes floatUp {
                    0% {
                        transform: translateY(0) translateX(0) scale(1);
                        opacity: 0;
                    }
                    10% {
                        opacity: 0.3;
                    }
                    90% {
                        opacity: 0.3;
                    }
                    100% {
                        transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px) scale(0);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    };

    createParticles();

    // === SMOOTH GRADIENT CURSOR (OPTIMIZED) ===
    const createSmoothCursor = () => {
        const cursor = document.createElement('div');
        cursor.className = 'smooth-cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: 0;
            background: radial-gradient(circle, 
                rgba(0, 255, 135, 0.6) 0%, 
                rgba(12, 207, 255, 0.4) 50%, 
                transparent 100%);
            box-shadow: 0 0 20px rgba(0, 255, 135, 0.6);
            will-change: transform;
            transition: opacity 0.2s ease, width 0.2s ease, height 0.2s ease;
        `;
        document.body.appendChild(cursor);

        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;

        // Використовуємо requestAnimationFrame для плавності
        const updateCursor = () => {
            // Плавне слідування за курсором
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            
            cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
            requestAnimationFrame(updateCursor);
        };

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX - 10;
            mouseY = e.clientY - 10;
            cursor.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });

        // Збільшення при hover
        const interactiveElements = document.querySelectorAll('a, button, .btn, .product-card, .category-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '40px';
                cursor.style.height = '40px';
                cursor.style.background = `radial-gradient(circle, 
                    rgba(0, 255, 135, 0.8) 0%, 
                    rgba(12, 207, 255, 0.6) 50%, 
                    transparent 100%)`;
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '20px';
                cursor.style.height = '20px';
                cursor.style.background = `radial-gradient(circle, 
                    rgba(0, 255, 135, 0.6) 0%, 
                    rgba(12, 207, 255, 0.4) 50%, 
                    transparent 100%)`;
            });
        });

        updateCursor();
    };

    // Увімкнути тільки на desktop
    if (window.innerWidth > 768) {
        createSmoothCursor();
    }

    // === HOVER SOUND EFFECTS (опціонально) ===
    const addHoverEffects = () => {
        const hoverElements = document.querySelectorAll('.btn, .product-card, .category-card, .feature-item');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                el.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            });
        });
    };

    addHoverEffects();

    // === PRODUCT CARD TILT EFFECT ===
    const addTiltEffect = () => {
        const cards = document.querySelectorAll('.product-card, .category-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            });
        });
    };

    if (window.innerWidth > 768) {
        addTiltEffect();
    }

    // === LIQUID BUTTON EFFECT ===
    const addLiquidEffect = () => {
        const buttons = document.querySelectorAll('.btn');

        buttons.forEach(btn => {
            btn.addEventListener('mouseenter', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    width: 0;
                    height: 0;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.5);
                    transform: translate(-50%, -50%);
                    left: ${x}px;
                    top: ${y}px;
                    animation: ripple 0.6s ease-out;
                    pointer-events: none;
                `;

                btn.appendChild(ripple);

                setTimeout(() => ripple.remove(), 600);
            });
        });

        // CSS для ripple
        if (!document.getElementById('ripple-style')) {
            const style = document.createElement('style');
            style.id = 'ripple-style';
            style.textContent = `
                @keyframes ripple {
                    to {
                        width: 500px;
                        height: 500px;
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    };

    addLiquidEffect();

    // === SCROLL PROGRESS INDICATOR ===
    const createScrollProgress = () => {
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color), var(--accent-color));
            z-index: 10000;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const progress = (scrollTop / scrollHeight) * 100;
            progressBar.style.width = `${progress}%`;
        });
    };

    createScrollProgress();

    // === PARALLAX EFFECT ===
    const addParallax = () => {
        const parallaxElements = document.querySelectorAll('.hero-visual, .ram-stick');

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;

            parallaxElements.forEach(el => {
                const speed = 0.5;
                const yPos = -(scrolled * speed);
                el.style.transform = `translateY(${yPos}px)`;
            });
        });
    };

    addParallax();

    // === TYPING EFFECT для заголовків (опціонально) ===
    const addTypingEffect = () => {
        const title = document.querySelector('.hero-title');
        
        if (title && !title.dataset.typed) {
            title.dataset.typed = 'true';
            const lines = title.querySelectorAll('.title-line');
            
            lines.forEach((line, index) => {
                const text = line.textContent;
                line.textContent = '';
                line.style.opacity = '1';

                setTimeout(() => {
                    let charIndex = 0;
                    const typing = setInterval(() => {
                        if (charIndex < text.length) {
                            line.textContent += text.charAt(charIndex);
                            charIndex++;
                        } else {
                            clearInterval(typing);
                        }
                    }, 50);
                }, index * 500);
            });
        }
    };

    // Розкоментуйте для ефекту друкування
    // addTypingEffect();

    // === SMOOTH SCROLL для внутрішніх посилань ===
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

    // === COUNTER ANIMATION для статистики ===
    const animateCounters = () => {
        const counters = document.querySelectorAll('.stat-number');
        const speed = 200;

        counters.forEach(counter => {
            const updateCount = () => {
                const target = parseInt(counter.getAttribute('data-target') || counter.textContent);
                const count = parseInt(counter.textContent);
                const increment = target / speed;

                if (count < target) {
                    counter.textContent = Math.ceil(count + increment);
                    setTimeout(updateCount, 1);
                } else {
                    counter.textContent = target;
                }
            };

            counter.setAttribute('data-target', counter.textContent);
            
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !counter.dataset.animated) {
                        counter.dataset.animated = 'true';
                        counter.textContent = '0';
                        updateCount();
                    }
                });
            }, { threshold: 0.5 });

            counterObserver.observe(counter);
        });
    };

    animateCounters();

    // === IMAGE LAZY LOADING ===
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));

    // === ФОРМИ (якщо є) ===
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Додайте тут логіку відправки форми
            const formData = new FormData(form);
            
            // Показуємо повідомлення успіху
            const successMessage = document.createElement('div');
            successMessage.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: var(--primary-color);
                color: var(--dark-bg);
                padding: 20px 40px;
                border-radius: 10px;
                font-weight: 600;
                z-index: 10001;
                animation: fadeIn 0.3s ease;
            `;
            successMessage.textContent = 'Дякуємо! Ваше повідомлення відправлено.';
            document.body.appendChild(successMessage);

            setTimeout(() => {
                successMessage.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => successMessage.remove(), 300);
            }, 3000);

            form.reset();
        });
    });

    // === КНОПКА "ДОДАТИ В КОШИК" ===
    const addToCartButtons = document.querySelectorAll('.btn-primary.btn-full');
    
    addToCartButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (this.textContent.includes('Додати')) {
                e.preventDefault();
                
                // Анімація додавання
                this.textContent = 'Додано! ✓';
                this.style.background = 'var(--primary-color)';
                
                // Створюємо ефект "летить в кошик"
                const rect = this.getBoundingClientRect();
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: fixed;
                    left: ${rect.left + rect.width / 2}px;
                    top: ${rect.top}px;
                    width: 20px;
                    height: 20px;
                    background: var(--primary-color);
                    border-radius: 50%;
                    z-index: 10000;
                    pointer-events: none;
                    animation: flyToCart 0.8s ease-out forwards;
                `;
                document.body.appendChild(particle);

                setTimeout(() => particle.remove(), 800);
                
                setTimeout(() => {
                    this.textContent = 'Додати в кошик';
                    this.style.background = '';
                }, 2000);
            }
        });
    });

    // CSS для анімації "fly to cart"
    if (!document.getElementById('cart-animation-style')) {
        const style = document.createElement('style');
        style.id = 'cart-animation-style';
        style.textContent = `
            @keyframes flyToCart {
                to {
                    transform: translateY(-100vh) translateX(50vw) scale(0);
                    opacity: 0;
                }
            }
            @keyframes fadeOut {
                to {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.8);
                }
            }
        `;
        document.head.appendChild(style);
    }

    // === PERFORMANCE OPTIMIZATION ===
    // Debounce для scroll events
    let scrollTimeout;
    const debouncedScroll = (callback) => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(callback, 10);
    };

    // === CONSOLE MESSAGE ===
    console.log('%c🚀 RAM Store - Powered by Advanced Animations', 'color: #00ff87; font-size: 16px; font-weight: bold;');
    console.log('%c✨ Всі анімації працюють!', 'color: #0ccfff; font-size: 14px;');
});
