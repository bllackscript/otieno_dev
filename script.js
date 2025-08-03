// Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Track menu toggle event
    if (typeof gtag === 'function') {
        gtag('event', 'menu_toggle', {
            'event_category': 'Navigation',
            'event_label': navMenu.classList.contains('active') ? 'Open' : 'Close'
        });
    }
});

// Close menu when clicking on a nav link
const navLinks = document.querySelectorAll('.nav-menu a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY;
    
    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    if (scrollPosition > 50) {
        navbar.style.padding = '10px 0';
    } else {
        navbar.style.padding = '15px 0';
    }
    
    // Update active nav link
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Form submission with analytics tracking
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Here you would typically send the form data to a server
        // For now, we'll just log it to the console
        console.log('Form submitted:', { name, email, subject, message });
        
        // Track form submission event
        if (typeof gtag === 'function') {
            gtag('event', 'form_submission', {
                'event_category': 'Contact',
                'event_label': subject
            });
        }
        
        // Show success message (in a real app, do this after successful submission)
        alert('Thank you for your message! I will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// Add animation on scroll
function revealOnScroll() {
    const elements = document.querySelectorAll('.project-card, .skill-category, .strength-card, .passion-card, .reference-card, .timeline-item');
    const windowHeight = window.innerHeight;
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Set initial styles for animation
function initAnimations() {
    const elements = document.querySelectorAll('.project-card, .skill-category, .strength-card, .passion-card, .reference-card, .timeline-item');
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initAnimations();
    // Trigger once on load
    setTimeout(revealOnScroll, 300);
    
    // Track outbound link clicks
    const trackOutboundLinks = () => {
        const links = document.querySelectorAll('a[href^="http"]');
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const url = this.getAttribute('href');
                if (typeof gtag === 'function') {
                    gtag('event', 'outbound_link', {
                        'event_category': 'Outbound Links',
                        'event_label': url,
                        'transport_type': 'beacon'
                    });
                }
            });
        });
    };
    
    // Track section views
    const trackSectionViews = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.getAttribute('id');
                    if (typeof gtag === 'function' && sectionId) {
                        gtag('event', 'section_view', {
                            'event_category': 'Content',
                            'event_label': sectionId
                        });
                    }
                }
            });
        }, { threshold: 0.5 });
        
        document.querySelectorAll('section[id]').forEach(section => {
            observer.observe(section);
        });
    };
    
    trackOutboundLinks();
    trackSectionViews();
});

// Listen for scroll events
window.addEventListener('scroll', revealOnScroll);