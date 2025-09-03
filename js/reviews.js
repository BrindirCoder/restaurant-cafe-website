// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navbarMenu = document.querySelector('.navbar-menu');
const filterButtons = document.querySelectorAll('.reviews-filter .filter-btn');
const reviewCards = document.querySelectorAll('.review-card');
const loadMoreBtn = document.querySelector('.load-more .btn-primary');
const reviewForm = document.getElementById('reviewForm');
const starRating = document.querySelector('.star-rating');
const ratingInput = document.getElementById('rating');
const imageUpload = document.getElementById('review-images');
const imagePreview = document.querySelector('.image-preview');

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

// Reviews Filtering
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Get filter value
        const filterValue = button.getAttribute('data-filter');
        
        // Filter review cards
        reviewCards.forEach(card => {
            if (filterValue === 'all') {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else if (filterValue === 'with-images') {
                const hasImages = card.querySelector('.review-images');
                if (hasImages) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            } else {
                const cardRating = card.getAttribute('data-rating');
                if (cardRating === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            }
        });
    });
});

// Load More Reviews
loadMoreBtn.addEventListener('click', function() {
    // In a real application, this would load more reviews from a server
    // For demonstration, we'll just show a message
    this.textContent = 'Loading...';
    
    setTimeout(() => {
        alert('In a real application, more reviews would be loaded here.');
        this.textContent = 'Load More Reviews';
    }, 1000);
});

// Star Rating
const stars = starRating.querySelectorAll('i');
stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        const rating = parseInt(star.getAttribute('data-rating'));
        ratingInput.value = rating;
        
        // Update star display
        stars.forEach((s, i) => {
            if (i < rating) {
                s.classList.remove('far');
                s.classList.add('fas');
            } else {
                s.classList.remove('fas');
                s.classList.add('far');
            }
        });
    });
    
    star.addEventListener('mouseover', () => {
        const rating = parseInt(star.getAttribute('data-rating'));
        
        stars.forEach((s, i) => {
            if (i < rating) {
                s.classList.remove('far');
                s.classList.add('fas');
            } else {
                s.classList.remove('fas');
                s.classList.add('far');
            }
        });
    });
});

starRating.addEventListener('mouseleave', () => {
    const currentRating = parseInt(ratingInput.value);
    
    stars.forEach((s, i) => {
        if (i < currentRating) {
            s.classList.remove('far');
            s.classList.add('fas');
        } else {
            s.classList.remove('fas');
            s.classList.add('far');
        }
    });
});

// Image Upload Preview
imageUpload.addEventListener('change', function() {
    imagePreview.innerHTML = '';
    
    if (this.files) {
        Array.from(this.files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    imagePreview.appendChild(img);
                }
                
                reader.readAsDataURL(file);
            }
        });
    }
});

// Review Form Submission
reviewForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('reviewer-name').value;
    const email = document.getElementById('reviewer-email').value;
    const rating = document.getElementById('rating').value;
    const title = document.getElementById('review-title').value;
    const content = document.getElementById('review-content').value;
    
    // Basic validation
    if (!name || !email || !rating || !title || !content) {
        alert('Please fill in all required fields.');
        return;
    }
    
    if (rating === '0') {
        alert('Please select a rating.');
        return;
    }
    
    // In a real application, you would send this data to a server
    // For demonstration, we'll just show a success message
    alert('Thank you for your review! It has been submitted successfully.');
    
    // Reset the form
    reviewForm.reset();
    ratingInput.value = '0';
    stars.forEach(s => {
        s.classList.remove('fas');
        s.classList.add('far');
    });
    imagePreview.innerHTML = '';
});

// Helpful and Reply Buttons
document.querySelectorAll('.helpful-btn').forEach(button => {
    button.addEventListener('click', function() {
        const countText = this.textContent.match(/\d+/)[0];
        let count = parseInt(countText);
        
        if (this.classList.contains('active')) {
            count--;
            this.classList.remove('active');
        } else {
            count++;
            this.classList.add('active');
        }
        
        this.innerHTML = `<i class="far fa-thumbs-up"></i> Helpful (${count})`;
    });
});

document.querySelectorAll('.reply-btn').forEach(button => {
    button.addEventListener('click', function() {
        // In a real application, this would open a reply form or modal
        alert('Reply functionality would be implemented here.');
    });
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