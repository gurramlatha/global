document.addEventListener('DOMContentLoaded', () => {
    // === 1. Mobile Menu Toggle ===
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-nav a');

    // Toggle function
    function toggleMenu() {
        mobileNav.classList.toggle('open');
        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times'); // Change icon to 'X' when open
    }

    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked (for navigation)
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNav.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // === 2. Scroll to Top Button Functionality ===
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    // Show or hide the button based on scroll position
    window.onscroll = function() { scrollFunction() };

    function scrollFunction() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            scrollToTopBtn.style.display = "block";
        } else {
            scrollToTopBtn.style.display = "none";
        }
    }

    // When the user clicks on the button, scroll to the top of the document
    scrollToTopBtn.addEventListener('click', () => {
        document.body.scrollTop = 0; // For Safari
        document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
    });

    // === 3. Simple Contact Form Submission (Prevent Default) ===
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            // In a real application, you would send this data to a backend service (e.g., Formspree, Netlify Forms, or your own server)
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        });
    }
});