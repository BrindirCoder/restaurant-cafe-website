// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navbarMenu = document.querySelector('.navbar-menu');
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightboxModal = document.querySelector('.lightbox-modal');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxCaption = document.querySelector('.lightbox-caption');
const closeLightbox = document.querySelector('.close-lightbox');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

// Gallery data for lightbox
const galleryData = [
    {
        category: 'food',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Signature Appetizer',
        description: 'Our most popular starter'
    },
    {
        category: 'food',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Grilled Salmon',
        description: 'Fresh Atlantic salmon'
    },
    {
        category: 'food',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Chocolate Lava Cake',
        description: 'Decadent chocolate dessert'
    },
    {
        category: 'food',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Truffle Pasta',
        description: 'Homemade pasta with truffle sauce'
    },
    {
        category: 'food',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Caesar Salad',
        description: 'Fresh romaine with Caesar dressing'
    },
    {
        category: 'food',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Ribeye Steak',
        description: 'Premium cut with seasonal vegetables'
    },
    {
        category: 'interior',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Main Dining Area',
        description: 'Comfortable and elegant atmosphere'
    },
    {
        category: 'interior',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Bar Area',
        description: 'Extensive selection of beverages'
    },
    {
        category: 'interior',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Private Dining Room',
        description: 'Perfect for special occasions'
    },
    {
        category: 'interior',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Outdoor Patio',
        description: 'Al fresco dining in good weather'
    },
    {
        category: 'events',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Birthday Celebration',
        description: 'Making memories with us'
    },
    {
        category: 'events',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Corporate Dinner',
        description: 'Professional events with style'
    },
    {
        category: 'events',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Wedding Reception',
        description: 'Your special day, perfectly catered'
    },
    {
        category: 'team',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Chef Team',
        description: 'Our talented culinary experts'
    },
    {
        category: 'team',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Service Team',
        description: 'Dedicated to your experience'
    },
    {
        category: 'team',
        src: 'https://via.placeholder.com/1200x800',
        title: 'Management Team',
        description: 'Leading with passion'
    }
];

let currentImageIndex = 0;
let filteredIndices = [];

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

// Gallery Filtering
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
        
        // Filter gallery items
        galleryItems.forEach((item, index) => {
            if (filterValue === 'all') {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                if (item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            }
        });
    });
});

// Lightbox functionality
function openLightbox(index) {
    currentImageIndex = index;
    updateLightboxImage();
    lightboxModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeLightboxModal() {
    lightboxModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function updateLightboxImage() {
    const imageData = galleryData[filteredIndices[currentImageIndex]];
    lightboxImage.src = imageData.src;
    lightboxCaption.querySelector('h3').textContent = imageData.title;
    lightboxCaption.querySelector('p').textContent = imageData.description;
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredIndices.length;
    updateLightboxImage();
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredIndices.length) % filteredIndices.length;
    updateLightboxImage();
}

// Initialize filtered indices with all images
function updateFilteredIndices() {
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
    
    if (activeFilter === 'all') {
        filteredIndices = Array.from({length: galleryData.length}, (_, i) => i);
    } else {
        filteredIndices = [];
        galleryData.forEach((item, index) => {
            if (item.category === activeFilter) {
                filteredIndices.push(index);
            }
        });
    }
}

// Event listeners for gallery items
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        updateFilteredIndices();
        
        // Find the actual index in the galleryData array
        const category = item.getAttribute('data-category');
        const itemTitle = item.querySelector('h3').textContent;
        
        for (let i = 0; i < galleryData.length; i++) {
            if (galleryData[i].category === category && galleryData[i].title === itemTitle) {
                // Find the index in the filtered array
                const filteredIndex = filteredIndices.indexOf(i);
                openLightbox(filteredIndex);
                break;
            }
        }
    });
});

// Event listeners for lightbox controls
closeLightbox.addEventListener('click', closeLightboxModal);
lightboxNext.addEventListener('click', showNextImage);
lightboxPrev.addEventListener('click', showPrevImage);

// Close lightbox when clicking outside the image
lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
        closeLightboxModal();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightboxModal.style.display === 'block') {
        if (e.key === 'Escape') {
            closeLightboxModal();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        }
    }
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