/**
 * Portfolio Website - JavaScript
 * Handles navigation, animations, and interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    Navigation.init();
    ScrollEffects.init();
    SkillBars.init();
    ContactForm.init();
    SmoothScroll.init();
});

/**
 * Navigation Module
 * Handles header scroll effects and mobile menu
 */
const Navigation = {
    header: null,
    navToggle: null,
    navMenu: null,
    navLinks: null,
    
    init() {
        this.header = document.getElementById('header');
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.bindEvents();
    },
    
    bindEvents() {
        // Header scroll effect
        window.addEventListener('scroll', () => this.handleScroll());
        
        // Mobile menu toggle
        this.navToggle?.addEventListener('click', () => this.toggleMobileMenu());
        
        // Close menu on link click
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMobileMenu());
        });
        
        // Close menu on outside click
        document.addEventListener('click', (e) => {
            if (!this.navMenu?.contains(e.target) && !this.navToggle?.contains(e.target)) {
                this.closeMobileMenu();
            }
        });
        
        // Active link on scroll
        window.addEventListener('scroll', () => this.updateActiveLink());
    },
    
    handleScroll() {
        if (window.scrollY > 50) {
            this.header?.classList.add('scrolled');
        } else {
            this.header?.classList.remove('scrolled');
        }
    },
    
    toggleMobileMenu() {
        this.navToggle?.classList.toggle('active');
        this.navMenu?.classList.toggle('active');
        document.body.style.overflow = this.navMenu?.classList.contains('active') ? 'hidden' : '';
    },
    
    closeMobileMenu() {
        this.navToggle?.classList.remove('active');
        this.navMenu?.classList.remove('active');
        document.body.style.overflow = '';
    },
    
    updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
};

/**
 * Scroll Effects Module
 * Handles fade-in animations on scroll
 */
const ScrollEffects = {
    elements: null,
    observer: null,
    
    init() {
        this.elements = document.querySelectorAll('.project-card, .skill-card, .about-content, .contact-content');
        
        // Add fade-in class to elements
        this.elements.forEach(el => {
            el.classList.add('fade-in');
        });
        
        this.setupObserver();
    },
    
    setupObserver() {
        const options = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    this.observer?.unobserve(entry.target);
                }
            });
        }, options);
        
        this.elements.forEach(el => {
            this.observer?.observe(el);
        });
    }
};

/**
 * Skill Bars Module
 * Animates skill progress bars on scroll
 */
const SkillBars = {
    progressBars: null,
    animated: false,
    
    init() {
        this.progressBars = document.querySelectorAll('.progress-bar');
        
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animated) {
                    this.animateBars();
                    this.animated = true;
                }
            });
        }, options);
        
        const skillsSection = document.getElementById('skills');
        if (skillsSection) {
            observer.observe(skillsSection);
        }
    },
    
    animateBars() {
        this.progressBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            setTimeout(() => {
                bar.style.width = `${progress}%`;
            }, 200);
        });
    }
};

/**
 * Contact Form Module
 * Handles form submission
 */
const ContactForm = {
    form: null,
    
    init() {
        this.form = document.getElementById('contact-form');
        
        this.form?.addEventListener('submit', (e) => this.handleSubmit(e));
    },
    
    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!this.validateForm(data)) {
            return;
        }
        
        // Log data (for demonstration)
        console.log('Form submitted:', data);
        
        // Reset form
        this.form?.reset();
        
        // Redirect to image3.png
        window.location.href = 'image3.png';
    },
    
    validateForm(data) {
        const { name, email, message } = data;
        
        if (!name || name.trim().length < 2) {
            this.showError('Please enter a valid name');
            return false;
        }
        
        if (!email || !this.isValidEmail(email)) {
            this.showError('Please enter a valid email address');
            return false;
        }
        
        if (!message || message.trim().length < 10) {
            this.showError('Message must be at least 10 characters');
            return false;
        }
        
        return true;
    },
    
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },
    
    showSuccess() {
        this.showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
    },
    
    showError(message) {
        this.showNotification(message, 'error');
    },
    
    showNotification(message, type) {
        // Remove existing notification
        const existing = document.querySelector('.notification');
        existing?.remove();
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            bottom: 24px;
            right: 24px;
            padding: 16px 24px;
            background: ${type === 'success' ? 'var(--success)' : 'var(--error)'};
            color: white;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 12px;
            box-shadow: 0 4px 16px rgba(0,0,0,0.3);
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;
        
        // Add animation keyframes
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes slideOut {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
                .notification-close {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.5rem;
                    cursor: pointer;
                    padding: 0;
                    line-height: 1;
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn?.addEventListener('click', () => this.removeNotification(notification));
        
        // Auto remove after 5 seconds
        setTimeout(() => this.removeNotification(notification), 5000);
    },
    
    removeNotification(notification) {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification?.remove(), 300);
    }
};

/**
 * Smooth Scroll Module
 * Enhanced smooth scrolling for anchor links
 */
const SmoothScroll = {
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => this.handleScroll(e, anchor));
        });
    },
    
    handleScroll(e, anchor) {
        const href = anchor.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') return;
        
        e.preventDefault();
        
        const target = document.querySelector(href);
        
        if (target) {
            const headerHeight = document.getElementById('header')?.offsetHeight || 0;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }
};

/**
 * Typing Effect for Hero (Optional Enhancement)
 * Adds a typing animation to text elements
 */
const TypingEffect = {
    element: null,
    text: '',
    index: 0,
    speed: 50,
    
    init(elementSelector, text, speed = 50) {
        this.element = document.querySelector(elementSelector);
        this.text = text;
        this.speed = speed;
        
        if (this.element) {
            this.type();
        }
    },
    
    type() {
        if (this.index < this.text.length) {
            this.element.textContent += this.text.charAt(this.index);
            this.index++;
            setTimeout(() => this.type(), this.speed);
        }
    }
};

/**
 * Parallax Effect (Optional Enhancement)
 * Adds subtle parallax scrolling to elements
 */
const ParallaxEffect = {
    init() {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const heroVisual = document.querySelector('.hero-visual');
            
            if (heroVisual && scrolled < window.innerHeight) {
                heroVisual.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        });
    }
};

/**
 * Cursor Effect (Optional Enhancement)
 * Custom cursor with trailing effect
 */
const CursorEffect = {
    cursor: null,
    cursorDot: null,
    
    init() {
        // Only enable on desktop
        if (window.innerWidth < 768) return;
        
        this.cursor = document.createElement('div');
        this.cursor.className = 'cursor';
        this.cursor.style.cssText = `
            position: fixed;
            width: 40px;
            height: 40px;
            border: 2px solid rgba(99, 102, 241, 0.5);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
        `;
        
        this.cursorDot = document.createElement('div');
        this.cursorDot.className = 'cursor-dot';
        this.cursorDot.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: rgba(99, 102, 241, 1);
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
        `;
        
        document.body.appendChild(this.cursor);
        document.body.appendChild(this.cursorDot);
        
        document.addEventListener('mousemove', (e) => this.move(e));
        
        // Add hover effects for interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => this.hover(true));
            el.addEventListener('mouseleave', () => this.hover(false));
        });
    },
    
    move(e) {
        this.cursor.style.left = e.clientX - 20 + 'px';
        this.cursor.style.top = e.clientY - 20 + 'px';
        this.cursorDot.style.left = e.clientX - 4 + 'px';
        this.cursorDot.style.top = e.clientY - 4 + 'px';
    },
    
    hover(isHovering) {
        if (isHovering) {
            this.cursor.style.transform = 'scale(1.5)';
            this.cursor.style.borderColor = 'rgba(99, 102, 241, 1)';
        } else {
            this.cursor.style.transform = 'scale(1)';
            this.cursor.style.borderColor = 'rgba(99, 102, 241, 0.5)';
        }
    }
};

// Uncomment to enable optional effects
// ParallaxEffect.init();
// CursorEffect.init();
