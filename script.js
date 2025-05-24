document.addEventListener('DOMContentLoaded', () => {
    // Custom smooth scrolling with easing
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80; // Adjust this value based on your header height
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth',
                    duration: 2000 // Duration in milliseconds
                });
            }
        });
    });

    // Form submission handling
    const commentForm = document.getElementById('commentForm');
    const successMessage = document.getElementById('successMessage');

    commentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(commentForm);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const comment = formData.get('comment');

        // Here you would typically send the data to a server
        // For now, we'll just show the success message
        commentForm.reset();
        successMessage.style.display = 'block';
        
        // Hide success message after 3 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 3000);
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        observer.observe(card);
    });

    // Add fade-in class to CSS
    const style = document.createElement('style');
    style.textContent = `
        .feature-card {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .feature-card.fade-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    // Add scroll-based animations for the header
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
            return;
        }
        
        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            // Scrolling down
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            // Scrolling up
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }
        
        lastScroll = currentScroll;
    });

    // Add header animation styles
    const headerStyle = document.createElement('style');
    headerStyle.textContent = `
        .header {
            transition: transform 0.3s ease;
        }
        
        .header.scroll-down {
            transform: translateY(-100%);
        }
        
        .header.scroll-up {
            transform: translateY(0);
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
    `;
    document.head.appendChild(headerStyle);

    // Add copy-to-clipboard functionality for phone numbers
    document.querySelectorAll('.team-contact').forEach(contact => {
        contact.addEventListener('click', async () => {
            const phoneNumber = contact.textContent.trim();
            try {
                await navigator.clipboard.writeText(phoneNumber);
                contact.classList.add('copied');
                
                // Remove the copied class after animation
                setTimeout(() => {
                    contact.classList.remove('copied');
                }, 2000);
            } catch (err) {
                console.error('Failed to copy phone number:', err);
            }
        });
    });
}); 