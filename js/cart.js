// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navbarMenu = document.querySelector('.navbar-menu');
const decreaseButtons = document.querySelectorAll('.decrease');
const increaseButtons = document.querySelectorAll('.increase');
const quantityInputs = document.querySelectorAll('.quantity-input');
const removeButtons = document.querySelectorAll('.remove-item');
const clearCartButton = document.querySelector('.clear-cart');
const checkoutButton = document.querySelector('.checkout-btn');
const subtotalElement = document.querySelector('.subtotal');
const totalPriceElement = document.querySelector('.total-price');
const cartItems = document.querySelectorAll('.cart-item');
const cartGrid = document.querySelector('.cart-grid');
const emptyCart = document.querySelector('.empty-cart');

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

// Quantity Controls
decreaseButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        const input = quantityInputs[index];
        const currentValue = parseInt(input.value);
        
        if (currentValue > 1) {
            input.value = currentValue - 1;
            updateCartTotal();
        }
    });
});

increaseButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        const input = quantityInputs[index];
        const currentValue = parseInt(input.value);
        
        if (currentValue < 99) {
            input.value = currentValue + 1;
            updateCartTotal();
        }
    });
});

quantityInputs.forEach((input, index) => {
    input.addEventListener('change', () => {
        let value = parseInt(input.value);
        
        if (isNaN(value) || value < 1) {
            value = 1;
        } else if (value > 99) {
            value = 99;
        }
        
        input.value = value;
        updateCartTotal();
    });
});

// Remove Item
removeButtons.forEach(button => {
    button.addEventListener('click', function() {
        const cartItem = this.closest('.cart-item');
        cartItem.style.opacity = '0';
        cartItem.style.transform = 'translateX(20px)';
        
        setTimeout(() => {
            cartItem.remove();
            updateCartTotal();
            checkEmptyCart();
        }, 300);
    });
});

// Clear Cart
clearCartButton.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear your cart?')) {
        cartItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(20px)';
        });
        
        setTimeout(() => {
            cartItems.forEach(item => {
                item.remove();
            });
            updateCartTotal();
            checkEmptyCart();
        }, 300);
    }
});

// Checkout
checkoutButton.addEventListener('click', () => {
    alert('Thank you for your order! In a real application, this would take you to the payment page.');
});

// Update Cart Total
function updateCartTotal() {
    let subtotal = 0;
    
    cartItems.forEach(item => {
        const priceText = item.querySelector('.cart-item-price').textContent;
        const price = parseFloat(priceText.replace('$', ''));
        const quantity = parseInt(item.querySelector('.quantity-input').value);
        
        subtotal += price * quantity;
    });
    
    const deliveryFee = 5.00;
    const taxRate = 0.0865; // 8.65% tax
    const tax = subtotal * taxRate;
    const total = subtotal + deliveryFee + tax;
    
    subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    totalPriceElement.textContent = `$${total.toFixed(2)}`;
}

// Check if cart is empty
function checkEmptyCart() {
    if (cartItems.length === 0) {
        cartGrid.style.display = 'none';
        emptyCart.style.display = 'block';
    }
}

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