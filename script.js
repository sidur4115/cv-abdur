// Theme and navigation functionality for CV website

document.addEventListener('DOMContentLoaded', function() {

    
    // Navigation functionality with enhanced animations
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get target section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Remove active class from all nav items
                document.querySelectorAll('.nav-link').forEach(navLink => {
                    navLink.classList.remove('active');
                });
                
                // Add active class to clicked nav item
                this.classList.add('active');
                
                // Scroll to the section smoothly
                window.scrollTo({
                    top: targetSection.offsetTop - 70, // Account for fixed header
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Initialize active state for home section
    const homeSection = document.getElementById('home');
    if (homeSection) {
        // Add active class to home nav link by default
        const homeNavLink = document.querySelector('a[href="#home"]');
        if (homeNavLink) {
            homeNavLink.classList.add('active');
        }
    }
    
    // Main contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // In a real implementation, you would send this data to a server
            // For now, we'll provide a more professional message
            alert(`Thank you ${name} for contacting me! For immediate responses, please feel free to email me directly at abdurrohmanmuhammad56@gmail.com`);
            
            // Reset form
            contactForm.reset();
        });
    }
    
    // Email modal functionality
    const emailModal = document.getElementById('emailModal');
    const mailtoLinks = document.querySelectorAll('a[href^="mailto:"]');
    const modalLinks = document.querySelectorAll('.email-modal-link');
    const socialLargeEmailLinks = document.querySelectorAll('.social-link-large[href="#"]');
    const closeModal = document.querySelector('.modal .close');
    const emailForm = document.getElementById('emailForm');
    
    // Open modal when clicking any email link (mailto or email-modal-link)
    mailtoLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default mailto behavior
            emailModal.style.display = 'block';
        });
    });
    
    modalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default behavior
            emailModal.style.display = 'block';
        });
    });
    
    // Open modal when clicking the email icon in the home section
    socialLargeEmailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default behavior
            emailModal.style.display = 'block';
        });
    });
    
    // Close modal when clicking the X
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            emailModal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside the modal content
    window.addEventListener('click', function(e) {
        if (e.target === emailModal) {
            emailModal.style.display = 'none';
        }
    });
    
    // Handle email form submission
    if (emailForm) {
        emailForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('emailName').value;
            const email = document.getElementById('emailAddress').value;
            const subject = document.getElementById('emailSubject').value;
            const message = document.getElementById('emailMessage').value;
            
            // In a real implementation, you would send this data to a server
            // For now, we'll simulate a successful send
            alert(`Thank you ${name}! Your message has been received. I'll get back to you at ${email} soon.`);
            
            // Reset form and close modal
            emailForm.reset();
            emailModal.style.display = 'none';
        });
    }
    
    // Add scroll animation to elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add staggered animations for elements in cards
                const cardItems = entry.target.querySelectorAll('.detail-card, .portfolio-item, .article-card, .contact-card, .education-item, .experience-item');
                cardItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                        item.classList.add('animated');
                    }, index * 100);
                });
                
                // Add animation to the observed element itself
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe elements that should have animations
    document.querySelectorAll('.profile-details, .portfolio-grid, .articles-grid, .contact-content').forEach(el => {
        // Set initial state for elements
        const cardItems = el.querySelectorAll('.detail-card, .portfolio-item, .article-card, .contact-card, .education-item, .experience-item');
        cardItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        
        observer.observe(el);
    });
    
    // Add floating animation to profile image
    const profilePlaceholder = document.querySelector('.profile-placeholder');
    if (profilePlaceholder) {
        profilePlaceholder.classList.add('floating');
    }
    
    // Add subtle animation to social links
    const socialLinks = document.querySelectorAll('.social-link-large');
    socialLinks.forEach((link, index) => {
        // Add delay to each link for a cascading effect
        setTimeout(() => {
            link.style.opacity = '1';
            link.style.transform = 'translateY(0)';
        }, index * 100);
        
        link.style.opacity = '0';
        link.style.transform = 'translateY(20px)';
        link.style.transition = 'all 0.5s ease';
    });
    
    // Add particles effect to home section
    createFloatingElements();
    
    // Add parallax effect to home section
    addParallaxEffect();
});

// Add smooth scrolling for anchor links (excluding navigation links to avoid conflicts)
document.querySelectorAll('a[href^="#"]:not(.nav-link)').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Account for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Function to create floating elements for home section
function createFloatingElements() {
    const homeSection = document.querySelector('.section-home');
    if (!homeSection) return;
    
    // Create multiple floating elements
    for (let i = 0; i < 8; i++) {
        const element = document.createElement('div');
        element.classList.add('floating-element');
        
        // Random position and size
        const size = Math.floor(Math.random() * 30) + 10;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        
        element.style.width = `${size}px`;
        element.style.height = `${size}px`;
        element.style.left = `${posX}%`;
        element.style.top = `${posY}%`;
        
        // Random animation duration and delay
        const duration = Math.floor(Math.random() * 10) + 5;
        const delay = Math.random() * 5;
        
        element.style.animation = `floatRandom ${duration}s ease-in-out infinite`;
        element.style.animationDelay = `${delay}s`;
        
        // Random color based on theme colors
        const colors = ['var(--accent-primary)', 'var(--accent-secondary)', 'var(--accent-tertiary)'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        element.style.backgroundColor = color;
        element.style.opacity = '0.2';
        element.style.borderRadius = '50%';
        element.style.position = 'absolute';
        element.style.zIndex = '1';
        
        homeSection.appendChild(element);
    }
}

// Function to add parallax effect to home section
function addParallaxEffect() {
    const homeSection = document.querySelector('.section-home');
    if (!homeSection) return;
    
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        const opacity = 1 - (scrollPosition / 500);
        
        // Apply parallax effect to background elements
        const elements = homeSection.querySelectorAll('.floating-element');
        elements.forEach((element, index) => {
            const speed = 0.2 + (index * 0.05);
            element.style.transform = `translateY(${scrollPosition * speed}px)`;
        });
        
        // Fade effect as user scrolls
        homeSection.style.opacity = opacity;
    });
}

// Add CSS for floating elements
const style = document.createElement('style');
style.textContent = `
    @keyframes floatRandom {
        0% {
            transform: translate(0, 0) rotate(0deg);
        }
        25% {
            transform: translate(20px, -15px) rotate(10deg);
        }
        50% {
            transform: translate(-15px, 20px) rotate(-10deg);
        }
        75% {
            transform: translate(15px, 15px) rotate(5deg);
        }
        100% {
            transform: translate(0, 0) rotate(0deg);
        }
    }
    
    @keyframes rotate {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }
    
    .floating-element {
        pointer-events: none;
    }
`;
document.head.appendChild(style);