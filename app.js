// DOM Elements
const menuToggle = document.querySelector('.menuToggle');
const mainNav = document.querySelector('.mainNav');
const dropdownItems = document.querySelectorAll('.navItem');
const searchInput = document.querySelector('.searchInput');
const searchButton = document.querySelector('.searchButton');
const testimonialSlides = document.querySelectorAll('.testimonialSlide');
const slideIndicators = document.querySelectorAll('.slideIndicator');
const prevButton = document.querySelector('.prevButton');
const nextButton = document.querySelector('.nextButton');
const newsletterForm = document.querySelector('.newsletterForm');
const newsletterInput = document.querySelector('.newsletterInput');
const formMessage = document.querySelector('.formMessage');
const conditionCards = document.querySelectorAll('.conditionCard');
const doctorCards = document.querySelectorAll('.doctorCard');
const articleCards = document.querySelectorAll('.articleCard');
const toolCards = document.querySelectorAll('.toolCard');

// Current testimonial slide index
let currentSlide = 0;
let slideInterval;

// Toggle mobile menu
menuToggle.addEventListener('click', function() {
    this.classList.toggle('activeMenu');
    mainNav.classList.toggle('activeMenu');
    document.body.style.overflow = mainNav.classList.contains('activeMenu') ? 'hidden' : '';
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    if (window.innerWidth <= 992) {
        const isClickInsideNav = mainNav.contains(event.target);
        const isClickOnToggle = menuToggle.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnToggle && mainNav.classList.contains('activeMenu')) {
            menuToggle.classList.remove('activeMenu');
            mainNav.classList.remove('activeMenu');
            document.body.style.overflow = '';
        }
    }
});

// Handle dropdown menus on touch devices
dropdownItems.forEach(item => {
    const dropdownLink = item.querySelector('.navLink');
    
    dropdownLink.addEventListener('click', function(e) {
        if (window.innerWidth <= 992) {
            e.preventDefault();
            const dropdown = item.querySelector('.dropdownContent');
            
            // Close other open dropdowns
            dropdownItems.forEach(otherItem => {
                if (otherItem !== item) {
                    const otherDropdown = otherItem.querySelector('.dropdownContent');
                    if (otherDropdown) {
                        otherDropdown.style.display = 'none';
                    }
                }
            });
            
            // Toggle current dropdown
            if (dropdown.style.display === 'block') {
                dropdown.style.display = 'none';
            } else {
                dropdown.style.display = 'block';
            }
        }
    });
});

// Search functionality
searchButton.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        performSearch();
    }
});

function performSearch() {
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm) {
        // In a real application, this would trigger an API call or page navigation
        console.log(`Searching for: ${searchTerm}`);
        searchInput.value = '';
        
        // Show a temporary success message
        const originalText = searchButton.textContent;
        searchButton.textContent = 'Searching...';
        searchButton.disabled = true;
        
        setTimeout(() => {
            searchButton.textContent = 'Search Complete!';
            setTimeout(() => {
                searchButton.textContent = originalText;
                searchButton.disabled = false;
            }, 1000);
        }, 800);
    } else {
        // Add shake animation to indicate error
        searchInput.style.borderColor = '#e53e3e';
        searchInput.style.animation = 'shake 0.5s ease';
        
        setTimeout(() => {
            searchInput.style.borderColor = '';
            searchInput.style.animation = '';
        }, 500);
    }
}

// Testimonial slider functionality
function showSlide(index) {
    // Hide all slides
    testimonialSlides.forEach(slide => {
        slide.classList.remove('activeSlide');
    });
    
    // Remove active class from all indicators
    slideIndicators.forEach(indicator => {
        indicator.classList.remove('activeIndicator');
    });
    
    // Show the selected slide
    currentSlide = (index + testimonialSlides.length) % testimonialSlides.length;
    testimonialSlides[currentSlide].classList.add('activeSlide');
    slideIndicators[currentSlide].classList.add('activeIndicator');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Add click events to slide indicators
slideIndicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        showSlide(index);
        resetSlideInterval();
    });
});

// Add click events to navigation buttons
prevButton.addEventListener('click', () => {
    prevSlide();
    resetSlideInterval();
});

nextButton.addEventListener('click', () => {
    nextSlide();
    resetSlideInterval();
});

// Auto-advance slides
function startSlideInterval() {
    slideInterval = setInterval(nextSlide, 5000);
}

function resetSlideInterval() {
    clearInterval(slideInterval);
    startSlideInterval();
}

// Newsletter form validation
newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = newsletterInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Reset message
    formMessage.textContent = '';
    formMessage.style.color = '';
    
    if (!email) {
        showFormMessage('Please enter your email address.', 'error');
        return;
    }
    
    if (!emailRegex.test(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
    }
    
    // Simulate form submission
    showFormMessage('Submitting...', 'info');
    newsletterInput.disabled = true;
    
    setTimeout(() => {
        showFormMessage('Thank you for subscribing to our newsletter!', 'success');
        newsletterInput.value = '';
        newsletterInput.disabled = false;
        
        // Clear message after 5 seconds
        setTimeout(() => {
            formMessage.textContent = '';
        }, 5000);
    }, 1000);
});

function showFormMessage(message, type) {
    formMessage.textContent = message;
    
    if (type === 'error') {
        formMessage.style.color = '#e53e3e';
    } else if (type === 'success') {
        formMessage.style.color = '#38b2ac';
    } else {
        formMessage.style.color = '#2a7de1';
    }
}

// Add hover effects to cards with delays for a natural feel
conditionCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transitionDelay = '0s';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transitionDelay = '0.1s';
    });
});

doctorCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transitionDelay = '0s';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transitionDelay = '0.1s';
    });
});

articleCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transitionDelay = '0s';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transitionDelay = '0.1s';
    });
});

toolCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transitionDelay = '0s';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transitionDelay = '0.1s';
    });
});

// Add scroll-based animations
function checkScroll() {
    const elements = document.querySelectorAll('.conditionCard, .doctorCard, .articleCard, .toolCard');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight * 0.85) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize elements with hidden state for scroll animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.conditionCard, .doctorCard, .articleCard, .toolCard');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Initial check
    setTimeout(checkScroll, 100);
    
    // Start testimonial slider
    startSlideInterval();
});

// Listen for scroll events
window.addEventListener('scroll', checkScroll);

// Add shake animation for search error
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Handle window resize
window.addEventListener('resize', function() {
    // Close mobile menu if resizing to larger screen
    if (window.innerWidth > 992 && mainNav.classList.contains('activeMenu')) {
        menuToggle.classList.remove('activeMenu');
        mainNav.classList.remove('activeMenu');
        document.body.style.overflow = '';
        
        // Reset dropdown displays
        document.querySelectorAll('.dropdownContent').forEach(dropdown => {
            dropdown.style.display = '';
        });
    }
});

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (mainNav.classList.contains('activeMenu')) {
                menuToggle.classList.remove('activeMenu');
                mainNav.classList.remove('activeMenu');
                document.body.style.overflow = '';
            }
        }
    });
});

// Add active state to navigation links based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navLink');
    
    let currentSection = '';
    const scrollPosition = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.id;
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Initial scroll check
    checkScroll();
    updateActiveNavLink();
    
    // Start testimonial slider
    startSlideInterval();
});

// Update active nav link on scroll
window.addEventListener('scroll', updateActiveNavLink);