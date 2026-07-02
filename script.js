// Premium Preloader Controller
const initPreloader = () => {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const liquid = preloader.querySelector('.preloader-liquid');
    let pageLoaded = false;
    let minTimePassed = false;
    let completed = false;

    const completePreloader = () => {
        if (completed) return;
        completed = true;
        
        if (liquid) {
            liquid.style.animation = 'none';
            // Trigger reflow to apply the styling change instantly
            void liquid.offsetWidth;
            liquid.style.transform = 'translateY(0%)'; // Rise to 100% full
        }
        
        // Wait for the final fill transition, then fade out the preloader overlay
        setTimeout(() => {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 300);
    };

    const checkAndComplete = () => {
        if (pageLoaded && minTimePassed) {
            completePreloader();
        }
    };

    // Mark page as loaded
    const onPageLoad = () => {
        pageLoaded = true;
        checkAndComplete();
    };

    // Check if the page is already loaded (common in fast local environments)
    if (document.readyState === 'complete') {
        pageLoaded = true;
    } else {
        window.addEventListener('load', onPageLoad);
    }

    // Enforce a minimum display time of 1.2s to showcase the premium fill animation
    setTimeout(() => {
        minTimePassed = true;
        checkAndComplete();
    }, 1200);

    // Hard fallback after 3s in case window load hangs completely
    setTimeout(() => {
        pageLoaded = true;
        minTimePassed = true;
        completePreloader();
    }, 3000);
};

initPreloader();

// Initialize Lucide Icons (Ensures safe loading across all browsers)
function initLucide() {
    lucide.createIcons();
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLucide);
} else {
    initLucide();
}

// Sticky Header
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle (Utilizes CSS transition classes)
const menuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if(menuToggle) {
    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        
        if (!isExpanded) {
            navLinks.classList.add('mobile-active');
        } else {
            navLinks.classList.remove('mobile-active');
        }
    });
}

// Close mobile menu when links or CTA buttons are clicked
const allInteractiveLinks = document.querySelectorAll('.nav-links a, .nav-cta-btn, .header-cta a');
allInteractiveLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 991 && navLinks) {
            navLinks.classList.remove('mobile-active');
            if (menuToggle) {
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        }
    });
});

// Mobile Accordion Toggle for Touch Devices
const initMobileAccordions = () => {
    const accordionItems = document.querySelectorAll('.capability-item');
    
    accordionItems.forEach(item => {
        // Toggle on click/touch
        item.addEventListener('click', (e) => {
            if (window.innerWidth <= 991) {
                const isActive = item.classList.contains('active');
                
                // Close all items
                accordionItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    otherItem.setAttribute('aria-expanded', 'false');
                });
                
                // Toggle clicked item
                if (!isActive) {
                    item.classList.add('active');
                    item.setAttribute('aria-expanded', 'true');
                }
            }
        });
        
        // Accessibility (Aria attributes + keyboard navigation)
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-expanded', 'false');
        
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                item.click();
            }
        });
    });
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileAccordions);
} else {
    initMobileAccordions();
}
