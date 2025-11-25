// Batman Blog Interactive Features

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNav');
    
    if (window.scrollY > 50) {
        navbar.style.background = 'linear-gradient(180deg, rgba(10, 10, 10, 0.95) 0%, rgba(26, 26, 26, 0.95) 100%)';
        navbar.style.boxShadow = '0 6px 30px rgba(255, 215, 0, 0.5)';
    } else {
        navbar.style.background = 'linear-gradient(180deg, var(--bat-black) 0%, var(--bat-dark-gray) 100%)';
        navbar.style.boxShadow = '0 4px 20px rgba(255, 215, 0, 0.3)';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        }
    });
});

// Card hover sound effect (optional - using console log instead of actual sound)
const cards = document.querySelectorAll('.bat-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        console.log('🦇 Batman card activated!');
        this.style.borderColor = '#ffb700';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.borderColor = '#ffd700';
    });
});

// Dynamic bat symbol animation in hero
const batSymbol = document.querySelector('.bat-symbol');

if (batSymbol) {
    setInterval(() => {
        batSymbol.style.transform = `rotate(${Math.random() * 10 - 5}deg)`;
        setTimeout(() => {
            batSymbol.style.transform = 'rotate(0deg)';
        }, 200);
    }, 5000);
}

// Bat-Signal activation effect
const subscribeBtn = document.querySelector('.bat-signal-section .btn-batman');
const emailInput = document.querySelector('.bat-input');

if (subscribeBtn && emailInput) {
    subscribeBtn.addEventListener('click', function() {
        const email = emailInput.value;
        
        if (email && email.includes('@')) {
            // Create bat signal flash effect
            createBatSignalFlash();
            
            // Show success message
            showNotification('Bat-Signal Activated! 🦇', 'success');
            
            // Clear input
            emailInput.value = '';
        } else {
            showNotification('Please enter a valid email address', 'error');
        }
    });
}

// Create bat signal flash effect
function createBatSignalFlash() {
    const flash = document.createElement('div');
    flash.style.position = 'fixed';
    flash.style.top = '0';
    flash.style.left = '0';
    flash.style.width = '100vw';
    flash.style.height = '100vh';
    flash.style.background = 'radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, transparent 70%)';
    flash.style.pointerEvents = 'none';
    flash.style.zIndex = '9999';
    flash.style.animation = 'flashEffect 1s ease-out';
    
    document.body.appendChild(flash);
    
    setTimeout(() => {
        flash.remove();
    }, 1000);
}

// Add flash animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes flashEffect {
        0% { opacity: 0; }
        50% { opacity: 1; }
        100% { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Show notification function
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = 'bat-notification';
    notification.textContent = message;
    
    // Style the notification
    notification.style.position = 'fixed';
    notification.style.top = '100px';
    notification.style.right = '20px';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = '10px';
    notification.style.fontWeight = 'bold';
    notification.style.zIndex = '10000';
    notification.style.animation = 'slideIn 0.5s ease-out';
    notification.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(45deg, #ffd700, #ffb700)';
        notification.style.color = '#0a0a0a';
    } else {
        notification.style.background = 'linear-gradient(45deg, #dc143c, #ff6347)';
        notification.style.color = 'white';
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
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
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// Read More button effects
const readMoreBtns = document.querySelectorAll('.btn-batman-outline');

readMoreBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Add click effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
        
        // Show notification
        const cardTitle = this.closest('.card-body').querySelector('.card-title').textContent;
        showNotification(`Opening: ${cardTitle} 🦇`, 'success');
        
        console.log('Opening article:', cardTitle);
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const batSignalBg = document.querySelector('.bat-signal-bg');
    
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / 500);
    }
    
    if (batSignalBg) {
        batSignalBg.style.transform = `translate(-50%, -50%) scale(${1 + scrolled / 1000})`;
    }
});

// Random bat flying effect (Easter egg)
function createFlyingBat() {
    const bat = document.createElement('div');
    bat.textContent = '🦇';
    bat.style.position = 'fixed';
    bat.style.fontSize = '2rem';
    bat.style.top = Math.random() * window.innerHeight + 'px';
    bat.style.left = '-50px';
    bat.style.zIndex = '9998';
    bat.style.pointerEvents = 'none';
    bat.style.transition = 'all 3s linear';
    
    document.body.appendChild(bat);
    
    setTimeout(() => {
        bat.style.left = window.innerWidth + 'px';
        bat.style.transform = 'rotate(360deg)';
    }, 100);
    
    setTimeout(() => {
        bat.remove();
    }, 3100);
}

// Trigger random bat every 15 seconds
setInterval(createFlyingBat, 15000);

// Active nav link highlighting on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Console message for developers
console.log('%c🦇 THE DARK KNIGHT CHRONICLES 🦇', 'font-size: 20px; font-weight: bold; color: #ffd700; text-shadow: 0 0 10px #ffd700;');
console.log('%cWelcome to Gotham City, Detective!', 'font-size: 14px; color: #ffb700;');
console.log('%cI am vengeance. I am the night. I am Batman.', 'font-size: 12px; color: #888; font-style: italic;');

// Page load animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Prevent right-click on images (Batman security!)
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        showNotification('Protected by Wayne Security 🦇', 'error');
    });
});

// Easter egg: Konami code activation
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        activateBatmode();
    }
});

function activateBatmode() {
    showNotification('🦇 BATMODE ACTIVATED! 🦇', 'success');
    
    // Create multiple flying bats
    for (let i = 0; i < 10; i++) {
        setTimeout(createFlyingBat, i * 300);
    }
    
    // Change page title temporarily
    const originalTitle = document.title;
    document.title = '🦇 I AM BATMAN 🦇';
    
    setTimeout(() => {
        document.title = originalTitle;
    }, 5000);
}

console.log('%cHint: Try the Konami Code for a surprise! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA', 'font-size: 10px; color: #666;');