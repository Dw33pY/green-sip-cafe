// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize the application
function initializeApp() {
    // Initialize preloader
    initPreloader();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize scroll events
    initScrollEvents();
    
    // Initialize counter animations
    initCounters();
    
    // Initialize animations
    initAnimations();
    
    // Initialize form handling
    initForms();
    
    // Initialize gallery
    initGallery();
    
    // Initialize button functionality
    initButtons();
}

// Preloader functionality
function initPreloader() {
    const preloader = document.getElementById('preloader');
    
    // Hide preloader when page is fully loaded
    window.addEventListener('load', function() {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.classList.add('loaded');
        }, 1000); // Show preloader for at least 1 second
    });
}

// Mobile Menu functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMobileMenuBtn = document.getElementById('close-mobile-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('overlay');
    
    function openMobileMenu() {
        mobileMenu.classList.add('open');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    
    function closeMobileMenu() {
        mobileMenu.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = 'auto';
    }
    
    mobileMenuBtn.addEventListener('click', openMobileMenu);
    closeMobileMenuBtn.addEventListener('click', closeMobileMenu);
    overlay.addEventListener('click', closeMobileMenu);
    
    // Close mobile menu when clicking on links
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = mobileMenu.contains(event.target) || mobileMenuBtn.contains(event.target);
        if (!isClickInsideNav && mobileMenu.classList.contains('open')) {
            closeMobileMenu();
        }
    });
}

// Scroll events
function initScrollEvents() {
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    
    window.addEventListener('scroll', () => {
        // Show/hide scroll to top button
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
        
        // Animate elements on scroll
        animateOnScroll();
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Counter animation
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const counterItems = document.querySelectorAll('.counter-item');
    
    function animateCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / 100;
            
            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(animateCounters, 20);
            } else {
                counter.innerText = target.toLocaleString();
            }
        });
    }
    
    // Intersection Observer for counter animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (entry.target.classList.contains('counter-item')) {
                    animateCounters();
                }
            }
        });
    }, { threshold: 0.5 });
    
    counterItems.forEach(item => {
        observer.observe(item);
    });
}

// Animations
function initAnimations() {
    // Add animation class to elements on page load
    const animatedElements = document.querySelectorAll('.menu-card, .testimonial-card, .gallery-item');
    animatedElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
        element.classList.add('animate-fade-in');
    });
    
    // Logo animation
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('mouseover', () => {
            logo.style.transform = 'rotate(10deg)';
        });
        
        logo.addEventListener('mouseout', () => {
            logo.style.transform = 'rotate(0)';
        });
    }
    
    // Nav link animations
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('mouseover', () => {
            link.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseout', () => {
            link.style.transform = 'translateY(0)';
        });
    });
}

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.counter-item, .feature-item');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.classList.add('visible');
        }
    });
}

// Form handling
function initForms() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple form validation
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            let isValid = true;
            
            if (!nameInput.value.trim()) {
                showError(nameInput, 'Please enter your name');
                isValid = false;
            } else {
                clearError(nameInput);
            }
            
            if (!emailInput.value.trim() || !isValidEmail(emailInput.value)) {
                showError(emailInput, 'Please enter a valid email address');
                isValid = false;
            } else {
                clearError(emailInput);
            }
            
            if (!messageInput.value.trim()) {
                showError(messageInput, 'Please enter your message');
                isValid = false;
            } else {
                clearError(messageInput);
            }
            
            if (isValid) {
                // Simulate form submission
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.innerHTML = '<div class="loading mx-auto"></div>';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    submitBtn.textContent = 'Message Sent!';
                    submitBtn.style.backgroundColor = '#10b981';
                    
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.style.backgroundColor = '';
                        submitBtn.disabled = false;
                        contactForm.reset();
                    }, 2000);
                }, 1500);
            }
        });
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            
            if (!emailInput.value.trim() || !isValidEmail(emailInput.value)) {
                alert('Please enter a valid email address');
                return;
            }
            
            // Simulate subscription
            const subscribeBtn = this.querySelector('button');
            const originalHtml = subscribeBtn.innerHTML;
            
            subscribeBtn.innerHTML = '<div class="loading mx-auto"></div>';
            
            setTimeout(() => {
                subscribeBtn.innerHTML = '<i class="fas fa-check"></i>';
                subscribeBtn.style.backgroundColor = '#10b981';
                
                setTimeout(() => {
                    subscribeBtn.innerHTML = originalHtml;
                    subscribeBtn.style.backgroundColor = '';
                    emailInput.value = '';
                }, 2000);
            }, 1500);
        });
    }
}

// Email validation
function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// Show form error
function showError(input, message) {
    clearError(input);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#e76f51';
    errorDiv.style.fontSize = '0.875rem';
    errorDiv.style.marginTop = '0.25rem';
    errorDiv.textContent = message;
    
    input.parentNode.appendChild(errorDiv);
    input.style.borderColor = '#e76f51';
}

// Clear form error
function clearError(input) {
    const errorDiv = input.parentNode.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
    input.style.borderColor = '';
}

// Gallery functionality
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // Create modal for image view
            createImageModal(this.querySelector('img').src);
        });
    });
}

// Create image modal
function createImageModal(src) {
    // Check if modal already exists
    if (document.getElementById('image-modal')) {
        return;
    }
    
    const modal = document.createElement('div');
    modal.id = 'image-modal';
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.width = '100%';
    modal.style.height = '100%';
    modal.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
    modal.style.display = 'flex';
    modal.style.alignItems = 'center';
    modal.style.justifyContent = 'center';
    modal.style.zIndex = '1000';
    modal.style.opacity = '0';
    modal.style.transition = 'opacity 0.3s ease';
    
    const img = document.createElement('img');
    img.src = src;
    img.style.maxWidth = '90%';
    img.style.maxHeight = '90%';
    img.style.objectFit = 'contain';
    img.style.borderRadius = '0.5rem';
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '1rem';
    closeBtn.style.right = '1rem';
    closeBtn.style.background = 'rgba(0, 0, 0, 0.5)';
    closeBtn.style.color = 'white';
    closeBtn.style.border = 'none';
    closeBtn.style.borderRadius = '50%';
    closeBtn.style.width = '3rem';
    closeBtn.style.height = '3rem';
    closeBtn.style.fontSize = '1.5rem';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.display = 'flex';
    closeBtn.style.alignItems = 'center';
    closeBtn.style.justifyContent = 'center';
    
    closeBtn.addEventListener('click', function() {
        document.body.removeChild(modal);
        document.body.style.overflow = 'auto';
    });
    
    modal.appendChild(img);
    modal.appendChild(closeBtn);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
            document.body.style.overflow = 'auto';
        }
    });
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Fade in modal
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

// Button functionality
function initButtons() {
    // View Menu button
    const viewMenuBtn = document.getElementById('view-menu-btn');
    if (viewMenuBtn) {
        viewMenuBtn.addEventListener('click', function() {
            document.getElementById('menu').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
    
    // Book Table button
    const bookTableBtn = document.getElementById('book-table-btn');
    if (bookTableBtn) {
        bookTableBtn.addEventListener('click', function() {
            document.getElementById('contact').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
    
    // Full Menu button
    const fullMenuBtn = document.getElementById('full-menu-btn');
    if (fullMenuBtn) {
        fullMenuBtn.addEventListener('click', function() {
            // Create modal with full menu
            createFullMenuModal();
        });
    }
    
    // Reserve table button
    const reserveBtn = document.querySelector('.reserve-btn');
    if (reserveBtn) {
        reserveBtn.addEventListener('click', function() {
            // Scroll to contact section
            document.getElementById('contact').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
    
    // Mobile menu reserve button
    const mobileReserveBtn = document.querySelector('.mobile-menu-btn');
    if (mobileReserveBtn) {
        mobileReserveBtn.addEventListener('click', function() {
            // Close mobile menu and scroll to contact
            document.getElementById('mobile-menu').classList.remove('open');
            document.getElementById('overlay').classList.remove('open');
            document.body.style.overflow = 'auto';
            
            document.getElementById('contact').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
}

// Create full menu modal
function createFullMenuModal() {
    // Check if modal already exists
    if (document.getElementById('full-menu-modal')) {
        return;
    }
    
    const modal = document.createElement('div');
    modal.id = 'full-menu-modal';
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.width = '100%';
    modal.style.height = '100%';
    modal.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
    modal.style.display = 'flex';
    modal.style.alignItems = 'center';
    modal.style.justifyContent = 'center';
    modal.style.zIndex = '1000';
    modal.style.opacity = '0';
    modal.style.transition = 'opacity 0.3s ease';
    
    const modalContent = document.createElement('div');
    modalContent.style.background = 'white';
    modalContent.style.padding = '2rem';
    modalContent.style.borderRadius = '0.5rem';
    modalContent.style.maxWidth = '90%';
    modalContent.style.maxHeight = '90%';
    modalContent.style.overflow = 'auto';
    modalContent.style.position = 'relative';
    
    modalContent.innerHTML = `
        <h2 class="text-2xl font-bold mb-4 text-center">Full Menu</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <h3 class="text-xl font-bold mb-3 text-primary">Coffee & Drinks</h3>
                <div class="space-y-2">
                    <div class="flex justify-between"><span>Ethiopian Pour Over</span><span>$5.50</span></div>
                    <div class="flex justify-between"><span>Oat Milk Latte</span><span>$6.00</span></div>
                    <div class="flex justify-between"><span>Cold Brew</span><span>$5.00</span></div>
                    <div class="flex justify-between"><span>Cappuccino</span><span>$5.25</span></div>
                    <div class="flex justify-between"><span>Matcha Latte</span><span>$6.50</span></div>
                    <div class="flex justify-between"><span>Herbal Tea</span><span>$4.00</span></div>
                    <div class="flex justify-between"><span>Fresh Juice</span><span>$7.00</span></div>
                </div>
            </div>
            <div>
                <h3 class="text-xl font-bold mb-3 text-primary">Food & Pastries</h3>
                <div class="space-y-2">
                    <div class="flex justify-between"><span>Avocado Toast</span><span>$10.50</span></div>
                    <div class="flex justify-between"><span>Acai Bowl</span><span>$9.50</span></div>
                    <div class="flex justify-between"><span>Vegan Croissant</span><span>$4.50</span></div>
                    <div class="flex justify-between"><span>Breakfast Burrito</span><span>$12.00</span></div>
                    <div class="flex justify-between"><span>Quinoa Bowl</span><span>$11.50</span></div>
                    <div class="flex justify-between"><span>Vegan Muffin</span><span>$4.00</span></div>
                    <div class="flex justify-between"><span>Seasonal Salad</span><span>$13.00</span></div>
                </div>
            </div>
        </div>
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '1rem';
    closeBtn.style.right = '1rem';
    closeBtn.style.background = '#2a9d8f';
    closeBtn.style.color = 'white';
    closeBtn.style.border = 'none';
    closeBtn.style.borderRadius = '50%';
    closeBtn.style.width = '2.5rem';
    closeBtn.style.height = '2.5rem';
    closeBtn.style.fontSize = '1.25rem';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.display = 'flex';
    closeBtn.style.alignItems = 'center';
    closeBtn.style.justifyContent = 'center';
    
    closeBtn.addEventListener('click', function() {
        document.body.removeChild(modal);
        document.body.style.overflow = 'auto';
    });
    
    modalContent.appendChild(closeBtn);
    modal.appendChild(modalContent);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
            document.body.style.overflow = 'auto';
        }
    });
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Fade in modal
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

// Initialize when page is fully loaded
window.addEventListener('load', function() {
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElement = document.querySelector('.hero-section');
        
        if (parallaxElement) {
            parallaxElement.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
        }
    });
});