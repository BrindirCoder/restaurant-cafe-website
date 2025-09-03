// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navbarMenu = document.querySelector('.navbar-menu');
const statNumbers = document.querySelectorAll('.stat-number');

// Toggle Mobile Menu
hamburger.addEventListener('click', () => {
    navbarMenu.classList.toggle('active');
    
    // Animate hamburger lines
    hamburger.classList.toggle('active');
    if (hamburger.classList.contains('active')) {
        hamburger.querySelector('span:nth-child(1)').style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        hamburger.querySelector('span:nth-child(2)').style.opacity = '0';
        hamburger.querySelector('span:nth-child(3)').style.transform = 'rotate(45deg) translate(-5px, -6px)';
    } else {
        hamburger.querySelector('span:nth-child(1)').style.transform = 'rotate(0) translate(0, 0)';
        hamburger.querySelector('span:nth-child(2)').style.opacity = '1';
        hamburger.querySelector('span:nth-child(3)').style.transform = 'rotate(0) translate(0, 0)';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.navbar-menu li a').forEach(link => {
    link.addEventListener('click', () => {
        navbarMenu.classList.remove('active');
        
        // Reset hamburger animation
        hamburger.querySelector('span:nth-child(1)').style.transform = 'rotate(0) translate(0, 0)';
        hamburger.querySelector('span:nth-child(2)').style.opacity = '1';
        hamburger.querySelector('span:nth-child(3)').style.transform = 'rotate(0) translate(0, 0)';
    });
});

// Animated Counter for Stats
const animateCounter = () => {
    statNumbers.forEach(stat => {
        const target = +stat.getAttribute('data-target');
        const increment = target / 200;
        
        const updateCount = () => {
            const count = +stat.innerText;
            
            if (count < target) {
                stat.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 10);
            } else {
                stat.innerText = target;
            }
        };
        
        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(stat);
    });
};

// Initialize counter animation
animateCounter();

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '';
        navbar.style.boxShadow = '';
    }
});