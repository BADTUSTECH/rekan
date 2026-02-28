document.addEventListener("DOMContentLoaded", function() {

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileBtn.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('ri-menu-line');
                icon.classList.add('ri-close-line');
            } else {
                icon.classList.remove('ri-close-line');
                icon.classList.add('ri-menu-line');
            }
        });
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Close Mobile Menu on Click
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileBtn.querySelector('i');
            icon.classList.remove('ri-close-line');
            icon.classList.add('ri-menu-line');
        });
    });

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.display = 'none';
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
            const answer = item.querySelector('.faq-answer');
            if (item.classList.contains('active')) {
                answer.style.display = 'block';
            } else {
                answer.style.display = 'none';
            }
        });
    });

    // Scroll Animation Observer (Reveal elements on scroll)
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(element => {
        revealOnScroll.observe(element);
    });

    // Number Counter Animation for Trust Metrics
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const observeCounters = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const target = entry.target;
                const updateCount = () => {
                    const targetNum = +target.innerText.replace(/[^0-9]/g, ''); // Extract number
                    const hasPlus = target.innerText.includes('+');
                    const hasPercent = target.innerText.includes('%');
                    
                    const count = +target.getAttribute('data-count') || 0;
                    const inc = targetNum / speed;

                    if(count < targetNum) {
                        const newCount = Math.ceil(count + inc);
                        target.setAttribute('data-count', newCount);
                        
                        let formattedCount = newCount;
                        if(hasPlus) formattedCount += '+';
                        if(hasPercent) formattedCount += '%';
                        
                        target.innerText = formattedCount;
                        setTimeout(updateCount, 10);
                    } else {
                        // Ensure final value is exactly correct
                        let finalStr = targetNum;
                        if(hasPlus) finalStr += '+';
                        if(hasPercent) finalStr += '%';
                        target.innerText = finalStr;
                    }
                };

                // Initialize data-count
                target.setAttribute('data-count', 0);
                
                // Store original text to know what modifiers (+, %) are appended
                const originalText = target.innerText;
                target.innerText = "0" + (originalText.includes('+') ? '+' : (originalText.includes('%') ? '%' : ''));
                
                // Animate
                updateCount();
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        observeCounters.observe(counter);
    });

});
