// Matrix Rain Animation
class MatrixRain {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.chars = 'أبتثجحخدذرزسشصضطظعغفقكلمنهوي01010101';
        this.charArray = this.chars.split('');
        this.fontSize = 14;
        this.columns = 0;
        this.drops = [];
        
        this.init();
        this.animate();
    }

    init() {
        this.canvas.width = this.canvas.parentElement.offsetWidth;
        this.canvas.height = this.canvas.parentElement.offsetHeight;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        
        // Initialize drops
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = Math.random() * -100;
        }
    }

    draw() {
        // Create trailing effect
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Set text properties
        this.ctx.fillStyle = '#00d4ff';
        this.ctx.font = `${this.fontSize}px 'Courier New'`;
        
        // Draw characters
        for (let i = 0; i < this.drops.length; i++) {
            const char = this.charArray[Math.floor(Math.random() * this.charArray.length)];
            const x = i * this.fontSize;
            const y = this.drops[i] * this.fontSize;
            
            this.ctx.fillText(char, x, y);
            
            // Reset drop when it reaches bottom
            if (y > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            
            this.drops[i]++;
        }
    }

    animate() {
        this.draw();
        requestAnimationFrame(() => this.animate());
    }

    resize() {
        this.init();
    }
}

// Particle System
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.mousePosition = { x: 0, y: 0 };
        
        this.init();
        this.animate();
        this.bindEvents();
    }

    init() {
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
        
        // Create particles
        for (let i = 0; i < 50; i++) {
            this.particles.push(new Particle(this.canvas));
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update and draw particles
        this.particles.forEach(particle => {
            particle.update(this.mousePosition);
            particle.draw(this.ctx);
        });
        
        // Draw connections
        this.drawConnections();
        
        requestAnimationFrame(() => this.animate());
    }

    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    this.ctx.strokeStyle = `rgba(0, 212, 255, ${0.2 - distance / 500})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }

    bindEvents() {
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mousePosition.x = e.clientX - rect.left;
            this.mousePosition.y = e.clientY - rect.top;
        });
    }
}

class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.reset();
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
    }

    reset() {
        this.x = Math.random() * this.canvas.width;
        this.y = Math.random() * this.canvas.height;
        this.size = Math.random() * 3 + 1;
        this.life = 1;
    }

    update(mouse) {
        // Move particle
        this.x += this.vx;
        this.y += this.vy;
        
        // Mouse interaction
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
            const force = (100 - distance) / 100;
            this.vx -= (dx / distance) * force * 0.5;
            this.vy -= (dy / distance) * force * 0.5;
        }
        
        // Boundaries
        if (this.x < 0 || this.x > this.canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > this.canvas.height) this.vy *= -1;
        
        // Friction
        this.vx *= 0.99;
        this.vy *= 0.99;
    }

    draw(ctx) {
        ctx.fillStyle = `rgba(0, 212, 255, ${this.life})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Typing Animation
class TypeWriter {
    constructor(element, text, speed = 50) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.index = 0;
        
        this.type();
    }

    type() {
        if (this.index < this.text.length) {
            this.element.textContent += this.text.charAt(this.index);
            this.index++;
            setTimeout(() => this.type(), this.speed);
        }
    }
}

// Code Rain Effect
class CodeRain {
    constructor(element) {
        this.element = element;
        this.codeLines = [
            'function createMagic() {',
            '  const inspiration = new Array();',
            '  while(coding) {',
            '    inspiration.push(creativity++);',
            '  }',
            '  return masterpiece;',
            '}',
            '',
            'console.log("✨ Art Created!");'
        ];
        this.currentLine = 0;
        this.createRain();
    }

    createRain() {
        setInterval(() => {
            const line = document.createElement('div');
            line.className = 'code-line';
            line.textContent = this.codeLines[this.currentLine % this.codeLines.length];
            line.style.cssText = `
                position: absolute;
                top: -20px;
                left: ${Math.random() * 100}%;
                color: #00d4ff;
                font-family: 'Courier New', monospace;
                font-size: 12px;
                opacity: 0.7;
                white-space: nowrap;
                pointer-events: none;
                animation: matrixRain 3s linear forwards;
            `;
            
            this.element.appendChild(line);
            this.currentLine++;
            
            // Remove element after animation
            setTimeout(() => {
                if (line.parentNode) {
                    line.parentNode.removeChild(line);
                }
            }, 3000);
        }, 200);
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.scroll-animate');
        this.bindEvents();
        this.checkElements();
    }

    bindEvents() {
        window.addEventListener('scroll', () => this.checkElements());
        window.addEventListener('resize', () => this.checkElements());
    }

    checkElements() {
        const windowHeight = window.innerHeight;
        
        this.elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('in-view');
            }
        });
    }
}

// Counter Animation
class CounterAnimation {
    constructor(element, target, duration = 2000) {
        this.element = element;
        this.target = parseInt(target);
        this.duration = duration;
        this.start = 0;
        this.startTime = null;
        
        this.animate();
    }

    animate(currentTime) {
        if (!this.startTime) this.startTime = currentTime;
        
        const elapsed = currentTime - this.startTime;
        const progress = Math.min(elapsed / this.duration, 1);
        
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(this.start + (this.target - this.start) * easeOut);
        
        this.element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame((time) => this.animate(time));
        }
    }
}

// Progress Bar Animation
class ProgressBar {
    constructor(element, width, delay = 0) {
        this.element = element;
        this.targetWidth = width;
        this.delay = delay;
        
        setTimeout(() => this.animate(), this.delay);
    }

    animate() {
        this.element.style.width = `${this.targetWidth}%`;
    }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Matrix rain
    const matrixCanvas = document.getElementById('matrix-canvas');
    if (matrixCanvas) {
        new MatrixRain(matrixCanvas);
    }

    // Code rain in about section
    const codeRainElement = document.querySelector('.code-rain');
    if (codeRainElement) {
        new CodeRain(codeRainElement);
    }

    // Scroll animations
    new ScrollAnimations();

    // Typing animation for hero title
    const heroTitle = document.querySelector('.typing-text');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        new TypeWriter(heroTitle, text);
    }

    // Counter animations
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target.dataset.target;
                new CounterAnimation(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // Progress bar animations
    const progressBars = document.querySelectorAll('.progress-bar');
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.dataset.width;
                const delay = Array.from(progressBars).indexOf(entry.target) * 200;
                new ProgressBar(entry.target, width, delay);
                progressObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
});

// Handle window resize
window.addEventListener('resize', () => {
    const matrixCanvas = document.getElementById('matrix-canvas');
    if (matrixCanvas && matrixCanvas.matrixRain) {
        matrixCanvas.matrixRain.resize();
    }
});