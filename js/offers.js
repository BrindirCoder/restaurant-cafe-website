// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navbarMenu = document.querySelector('.navbar-menu');
const addToCartButtons = document.querySelectorAll('.add-to-cart');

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

// Add to Cart functionality for seasonal items
addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
        const seasonalItem = this.closest('.seasonal-item');
        const itemName = seasonalItem.querySelector('h3').textContent;
        const itemPrice = seasonalItem.querySelector('.seasonal-price').textContent;
        
        // For demonstration, we'll just show an alert
        // In a real application, this would add the item to a cart array and update the cart UI
        alert(`${itemName} (${itemPrice}) has been added to your cart!`);
        
        // Visual feedback
        this.textContent = 'Added!';
        this.style.backgroundColor = '#27ae60';
        
        setTimeout(() => {
            this.textContent = 'Add to Cart';
            this.style.backgroundColor = '';
        }, 2000);
    });
});

// Order Now functionality for offers
document.querySelectorAll('.offer-card .btn-primary').forEach(button => {
    button.addEventListener('click', function() {
        const offerCard = this.closest('.offer-card');
        const offerTitle = offerCard.querySelector('h3').textContent;
        
        // For demonstration, we'll just show an alert
        // In a real application, this would navigate to the menu or cart page
        alert(`You've selected the ${offerTitle} offer! Redirecting to menu...`);
        
        // Simulate redirect after a short delay
        setTimeout(() => {
            // In a real application, you would use:
            // window.location.href = 'menu.html';
            alert('In a real application, you would be redirected to the menu page.');
        }, 1000);
    });
});

// Sign Up for Loyalty Program
document.querySelector('.loyalty-text .btn-primary').addEventListener('click', function() {
    // For demonstration, we'll just show an alert
    // In a real application, this would open a signup form or modal
    alert('Thank you for your interest in our loyalty program! In a real application, a signup form would appear here.');
});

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