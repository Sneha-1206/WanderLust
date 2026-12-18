// Bootstrap form validation + UI micro-interactions
(() => {
    'use strict'

    // 1. Bootstrap validation
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
      form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }
        form.classList.add('was-validated');
      }, false);
    });

    // 2. Scroll progress bar & navbar scroll glass effect & back-to-top button
    const navbar = document.querySelector('.navbar');
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    document.body.appendChild(progressBar);

    const backToTopBtn = document.createElement('button');
    backToTopBtn.type = 'button';
    backToTopBtn.className = 'back-to-top-btn';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    backToTopBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(backToTopBtn);

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;

      if (navbar) {
        navbar.classList.toggle('navbar-scrolled', scrollTop > 12);
      }
      backToTopBtn.classList.toggle('show', scrollTop > 320);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // 3. Scroll-reveal animations via IntersectionObserver
    const revealTargets = document.querySelectorAll(
      '.home-section, .listing-card, .feature-box, .cta-banner, .show-card'
    );
    if ('IntersectionObserver' in window && revealTargets.length > 0) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
      );

      revealTargets.forEach((el, idx) => {
        el.classList.add('reveal-on-scroll');
        // Subtle stagger for cards in a grid
        if (el.classList.contains('listing-card') || el.classList.contains('feature-box')) {
          el.style.transitionDelay = `${(idx % 6) * 45}ms`;
        }
        observer.observe(el);
      });
    }

    // 4. Active state toggle on listings filter bar
    const filterItems = document.querySelectorAll('#filters .filter');
    if (filterItems.length > 0) {
      filterItems.forEach(item => {
        item.addEventListener('click', () => {
          filterItems.forEach(f => f.classList.remove('active-filter'));
          item.classList.add('active-filter');
        });
      });
    }

    // 5. Tactile ripple feedback on buttons
    document.addEventListener('click', event => {
      const btn = event.target.closest('.btn');
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  })()
