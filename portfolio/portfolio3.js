document.addEventListener('DOMContentLoaded', () => {
    // === 1. Mobile Menu Toggle ===
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    function toggleMenu() {
        mobileNav.classList.toggle('open');
        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times'); // Change icon to 'X' when open
    }

    menuToggle.addEventListener('click', toggleMenu);

    // No need to worry about closing on link click here, as clicking the link navigates to a new page entirely.
    // If you use a JavaScript router later, you would add that closing logic back.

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
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            document.body.scrollTop = 0; // For Safari
            document.documentElement.scrollTop = 0; // For other browsers
        });
    }

    // === 3. Simple Contact Form Submission (Specific to contact.html) ===
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            // In a real application, this is where you send data to an email service.
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        });
    }
});