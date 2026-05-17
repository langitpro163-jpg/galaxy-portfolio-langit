// Interactive Starfield with Mouse Interaction
const canvas = document.getElementById('stars-canvas');
const ctx = canvas.getContext('2d');

let stars = [];
let mouse = { x: 0, y: 0, radius: 120 };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Create stars
function createStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2.2 + 0.6,
            speed: Math.random() * 0.4 + 0.1,
            opacity: Math.random() * 0.7 + 0.4,
            twinkleSpeed: Math.random() * 0.03 + 0.01
        });
    }
}

createStars(420);

// Mouse interaction
window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// Draw and animate stars
function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    stars.forEach(star => {
        // Twinkle effect
        star.opacity += Math.sin(Date.now() * star.twinkleSpeed) * 0.015;
        star.opacity = Math.max(0.3, Math.min(1, star.opacity));
        
        // Mouse repulsion
        const dx = mouse.x - star.x;
        const dy = mouse.y - star.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        let vx = 0, vy = 0;
        
        if (distance < mouse.radius && distance > 0) {
            const force = (mouse.radius - distance) / mouse.radius;
            vx = (dx / distance) * force * -1.8;
            vy = (dy / distance) * force * -1.8;
        }
        
        star.x += vx * 0.8;
        star.y += vy * 0.8;
        
        // Gentle drift
        star.x += star.speed * 0.3;
        star.y += star.speed * 0.2;
        
        // Wrap around edges
        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;
        if (star.y < 0) star.y = canvas.height;
        if (star.y > canvas.height) star.y = 0;
        
        // Draw star
        ctx.save();
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#ffffff';
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });
    
    requestAnimationFrame(animateStars);
}

animateStars();

// Contact form handler
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const btn = this.querySelector('button');
        const originalText = btn.textContent;
        
        btn.textContent = 'Transmitting...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.textContent = 'Transmission Sent ✓';
            btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
            
            setTimeout(() => {
                this.reset();
                btn.textContent = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 2400);
        }, 1600);
    });
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Subtle parallax on scroll for hero
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.scrollY;
        hero.style.transform = `translateY(${scrolled * 0.15}px)`;
    }
});