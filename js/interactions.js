// Interactive Code Playground
class CodePlayground {
    constructor() {
        this.canvas = document.getElementById('playground-canvas');
        this.textarea = document.getElementById('code-playground');
        this.runButton = document.getElementById('run-code');
        
        if (this.canvas && this.textarea && this.runButton) {
            this.ctx = this.canvas.getContext('2d');
            this.setupCanvas();
            this.bindEvents();
        }
    }

    setupCanvas() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        this.clearCanvas();
    }

    clearCanvas() {
        this.ctx.fillStyle = '#0a0a0a';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    bindEvents() {
        this.runButton.addEventListener('click', () => this.executeCode());
        
        // Auto-resize canvas
        window.addEventListener('resize', () => this.setupCanvas());
    }

    executeCode() {
        const code = this.textarea.value;
        this.clearCanvas();
        
        try {
            // Create safe execution environment
            const safeEnv = {
                canvas: this.canvas,
                ctx: this.ctx,
                width: this.canvas.width,
                height: this.canvas.height,
                Math: Math,
                console: {
                    log: (...args) => console.log(...args)
                },
                createParticle: (options) => this.createParticle(options),
                drawCircle: (x, y, radius, color) => this.drawCircle(x, y, radius, color),
                drawRect: (x, y, width, height, color) => this.drawRect(x, y, width, height, color),
                drawLine: (x1, y1, x2, y2, color, width) => this.drawLine(x1, y1, x2, y2, color, width),
                animate: (callback) => this.animate(callback),
                random: (min, max) => Math.random() * (max - min) + min
            };

            // Execute code in safe environment
            const func = new Function(...Object.keys(safeEnv), code);
            func.apply(null, Object.values(safeEnv));
            
        } catch (error) {
            this.showError(`خطا در اجرای کد: ${error.message}`);
        }
    }

    createParticle(options) {
        const particle = {
            x: options.x || Math.random() * this.canvas.width,
            y: options.y || Math.random() * this.canvas.height,
            vx: options.vx || (Math.random() - 0.5) * 4,
            vy: options.vy || (Math.random() - 0.5) * 4,
            size: options.size || Math.random() * 3 + 1,
            color: options.color || '#00d4ff',
            life: options.life || 1
        };

        this.drawCircle(particle.x, particle.y, particle.size, particle.color);
        return particle;
    }

    drawCircle(x, y, radius, color = '#00d4ff') {
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fill();
    }

    drawRect(x, y, width, height, color = '#00d4ff') {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x, y, width, height);
    }

    drawLine(x1, y1, x2, y2, color = '#00d4ff', width = 1) {
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = width;
        this.ctx.beginPath();
        this.ctx.moveTo(x1, y1);
        this.ctx.lineTo(x2, y2);
        this.ctx.stroke();
    }

    animate(callback) {
        const animateFrame = () => {
            try {
                callback();
                requestAnimationFrame(animateFrame);
            } catch (error) {
                console.error('Animation error:', error);
            }
        };
        requestAnimationFrame(animateFrame);
    }

    showError(message) {
        this.ctx.fillStyle = '#ff6b6b';
        this.ctx.font = '16px Vazirmatn';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(message, this.canvas.width / 2, this.canvas.height / 2);
    }
}

// Smooth Scrolling Navigation
class SmoothScroll {
    constructor() {
        this.bindEvents();
    }

    bindEvents() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Mobile Navigation
class MobileNav {
    constructor() {
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.isOpen = false;
        
        if (this.hamburger && this.navMenu) {
            this.bindEvents();
        }
    }

    bindEvents() {
        this.hamburger.addEventListener('click', () => this.toggle());
        
        // Close menu when clicking on a link
        this.navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => this.close());
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.hamburger.contains(e.target) && !this.navMenu.contains(e.target)) {
                this.close();
            }
        });
    }

    toggle() {
        this.isOpen ? this.close() : this.open();
    }

    open() {
        this.navMenu.classList.add('active');
        this.hamburger.classList.add('active');
        this.isOpen = true;
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.navMenu.classList.remove('active');
        this.hamburger.classList.remove('active');
        this.isOpen = false;
        document.body.style.overflow = '';
    }
}

// Skill Card Interactions
class SkillCards {
    constructor() {
        this.cards = document.querySelectorAll('.skill-card');
        this.bindEvents();
    }

    bindEvents() {
        this.cards.forEach(card => {
            card.addEventListener('mouseenter', (e) => this.handleHover(e));
            card.addEventListener('mouseleave', (e) => this.handleLeave(e));
            card.addEventListener('click', (e) => this.handleClick(e));
        });
    }

    handleHover(e) {
        const card = e.currentTarget;
        const skill = card.dataset.skill;
        
        // Add glow effect
        card.style.boxShadow = '0 20px 40px rgba(0, 212, 255, 0.3)';
        
        // Create floating icons
        this.createFloatingIcons(card, skill);
    }

    handleLeave(e) {
        const card = e.currentTarget;
        card.style.boxShadow = '';
        
        // Remove floating icons
        const floatingIcons = card.querySelectorAll('.floating-icon');
        floatingIcons.forEach(icon => icon.remove());
    }

    handleClick(e) {
        const card = e.currentTarget;
        const skill = card.dataset.skill;
        
        // Pulse animation
        card.style.animation = 'pulse 0.6s ease-out';
        setTimeout(() => {
            card.style.animation = '';
        }, 600);
        
        // Show skill details (could be expanded)
        console.log(`Skill selected: ${skill}`);
    }

    createFloatingIcons(card, skill) {
        const icons = {
            javascript: ['💛', '⚡', '🚀'],
            python: ['🐍', '🧠', '📊'],
            react: ['⚛️', '🔄', '💙'],
            nodejs: ['🟢', '⚡', '🔧']
        };

        const skillIcons = icons[skill] || ['✨', '🎯', '🔥'];
        
        skillIcons.forEach((icon, index) => {
            setTimeout(() => {
                const floatingIcon = document.createElement('div');
                floatingIcon.className = 'floating-icon';
                floatingIcon.textContent = icon;
                floatingIcon.style.cssText = `
                    position: absolute;
                    font-size: 20px;
                    pointer-events: none;
                    animation: float 2s ease-in-out infinite;
                    animation-delay: ${index * 0.2}s;
                    z-index: 10;
                    top: ${Math.random() * 50}%;
                    left: ${Math.random() * 50}%;
                `;
                card.appendChild(floatingIcon);
            }, index * 200);
        });
    }
}

// Project Card Interactions
class ProjectCards {
    constructor() {
        this.cards = document.querySelectorAll('.project-card');
        this.bindEvents();
    }

    bindEvents() {
        this.cards.forEach((card, index) => {
            card.addEventListener('click', () => this.showProjectDetails(index));
            card.addEventListener('mouseenter', () => this.handleHover(card));
            card.addEventListener('mouseleave', () => this.handleLeave(card));
        });
    }

    handleHover(card) {
        const overlay = card.querySelector('.project-overlay');
        if (overlay) {
            overlay.style.transform = 'scale(1.1) rotate(5deg)';
        }
    }

    handleLeave(card) {
        const overlay = card.querySelector('.project-overlay');
        if (overlay) {
            overlay.style.transform = 'scale(1) rotate(0deg)';
        }
    }

    showProjectDetails(index) {
        const projects = [
            {
                title: 'AI هنرمند',
                description: 'سیستم هوش مصنوعی پیشرفته که با استفاده از شبکه‌های مولد متخاصم (GAN) آثار هنری منحصر به فرد تولید می‌کند.',
                features: ['تولید تصاویر خلاقانه', 'یادگیری سبک‌های هنری', 'رابط کاربری تعاملی']
            },
            {
                title: 'بازی واقعیت مجازی',
                description: 'تجربه‌ای نوآورانه در دنیای واقعیت مجازی با فیزیک پیشرفته و گرافیک فوق‌العاده.',
                features: ['فیزیک واقع‌گرایانه', 'تعامل چند کاربره', 'محیط‌های پویا']
            },
            {
                title: 'اپلیکیشن هوشمند',
                description: 'رابط کاربری انقلابی با تجربه کاربری بی‌نظیر و قابلیت‌های هوشمند.',
                features: ['UI/UX پیشرفته', 'یادگیری ماشین', 'عملکرد بالا']
            }
        ];

        const project = projects[index];
        this.showModal(project);
    }

    showModal(project) {
        // Create modal (simplified version)
        const modal = document.createElement('div');
        modal.className = 'project-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <h2>${project.title}</h2>
                <p>${project.description}</p>
                <ul>
                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
        `;
        
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease-out;
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        // Close modal
        const closeBtn = modal.querySelector('.modal-close');
        closeBtn.addEventListener('click', () => {
            modal.remove();
            document.body.style.overflow = '';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
                document.body.style.overflow = '';
            }
        });
    }
}

// Contact Form Handler
class ContactForm {
    constructor() {
        this.form = document.querySelector('.contact-form');
        if (this.form) {
            this.bindEvents();
        }
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());
        
        // Simulate form submission
        this.showLoading();
        
        setTimeout(() => {
            this.showSuccess();
            this.form.reset();
        }, 2000);
    }

    showLoading() {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<div class="loading-spinner"></div> در حال ارسال...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }

    showSuccess() {
        const message = document.createElement('div');
        message.className = 'success-message';
        message.textContent = 'پیام شما با موفقیت ارسال شد!';
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #27ca3f;
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            z-index: 1000;
            animation: slideInRight 0.3s ease-out;
        `;
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.remove();
        }, 3000);
    }
}

// Parallax Effects
class ParallaxEffects {
    constructor() {
        this.elements = document.querySelectorAll('[data-parallax]');
        this.bindEvents();
    }

    bindEvents() {
        window.addEventListener('scroll', () => this.updateParallax());
    }

    updateParallax() {
        const scrollTop = window.pageYOffset;
        
        this.elements.forEach(element => {
            const speed = parseFloat(element.dataset.parallax) || 0.5;
            const yPos = -(scrollTop * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }
}

// Initialize all interactions when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CodePlayground();
    new SmoothScroll();
    new MobileNav();
    new SkillCards();
    new ProjectCards();
    new ContactForm();
    new ParallaxEffects();
});

// Add CSS for modal and other dynamic elements
const dynamicStyles = `
    .modal-content {
        background: var(--card-bg);
        padding: 2rem;
        border-radius: 12px;
        max-width: 500px;
        width: 90%;
        border: 1px solid rgba(255, 255, 255, 0.1);
        position: relative;
        color: white;
    }
    
    .modal-close {
        position: absolute;
        top: 10px;
        right: 15px;
        font-size: 24px;
        cursor: pointer;
        color: #ccc;
    }
    
    .modal-close:hover {
        color: var(--primary-color);
    }
    
    .success-message {
        font-family: 'Vazirmatn', sans-serif;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideInRight {
        from { 
            opacity: 0;
            transform: translateX(100px);
        }
        to { 
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .nav-menu.active {
        display: flex !important;
        position: fixed;
        top: 70px;
        left: 0;
        width: 100%;
        background: var(--darker-bg);
        flex-direction: column;
        padding: 2rem;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        animation: slideInFromTop 0.3s ease-out;
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
`;

// Inject dynamic styles
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);