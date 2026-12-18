// Bootstrap form validation + UI micro-interactions & navigation transitions
(() => {
    'use strict'

    // 1. Top route-loading bar & page exit/redirect cleanup
    const routeLoader = document.createElement('div');
    routeLoader.className = 'route-loader-bar';
    document.body.appendChild(routeLoader);

    const startRouteLoader = () => {
      routeLoader.classList.add('is-loading');
    };

    const resetTransitionState = () => {
      document.body.classList.remove('page-leaving');
      routeLoader.classList.remove('is-loading');
      document.querySelectorAll('.btn.btn-loading').forEach(btn => {
        btn.classList.remove('btn-loading');
      });
    };

    // Ensure browser Back/Forward (bfcache) restores cleanly
    window.addEventListener('pageshow', resetTransitionState);

    // 2. Highlight active navbar tab based on current route
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      const linkPath = href.replace(/\/+$/, '') || '/';
      if (currentPath === linkPath) {
        link.classList.add('active-nav');
      }
    });

    // 3. Smooth dynamic page transition on internal link clicks
    const supportsViewTransition = CSS.supports && CSS.supports('view-transition-name: none');
    document.addEventListener('click', event => {
      const anchor = event.target.closest('a[href]');
      if (!anchor) return;
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        anchor.target === '_blank' ||
        anchor.hasAttribute('download')
      ) {
        return;
      }

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      let destUrl;
      try {
        destUrl = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }
      if (destUrl.origin !== window.location.origin) return;
      if (destUrl.pathname === window.location.pathname && destUrl.search === window.location.search && destUrl.hash) {
        return;
      }

      startRouteLoader();

      // Let native @view-transition handle cross-document animation when supported
      if (!supportsViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        event.preventDefault();
        document.body.classList.add('page-leaving');
        setTimeout(() => {
          window.location.href = destUrl.href;
        }, 160);
      }
    });

    // 4. Bootstrap validation + dynamic redirect loading state on form submit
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

    document.addEventListener('submit', event => {
      const form = event.target;
      if (!form || event.defaultPrevented) return;
      if (form.classList.contains('needs-validation') && !form.checkValidity()) return;

      startRouteLoader();
      const submitBtn = event.submitter || form.querySelector('button[type="submit"], button:not([type])');
      if (submitBtn && submitBtn.classList.contains('btn')) {
        submitBtn.classList.add('btn-loading');
      }
    });

    // 5. Scroll progress bar, navbar glass effect & back-to-top button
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

    // 6. Scroll-reveal animations via IntersectionObserver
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
        if (el.classList.contains('listing-card') || el.classList.contains('feature-box')) {
          el.style.transitionDelay = `${(idx % 6) * 45}ms`;
        }
        observer.observe(el);
      });
    }

    // 7. Active state toggle on listings filter bar
    const filterItems = document.querySelectorAll('#filters .filter');
    if (filterItems.length > 0) {
      filterItems.forEach(item => {
        item.addEventListener('click', () => {
          filterItems.forEach(f => f.classList.remove('active-filter'));
          item.classList.add('active-filter');
        });
      });
    }

    // 8. Browser tab switch dynamic title & return pulse
    const originalTitle = document.title;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        document.title = 'WanderLust — Your next stay awaits';
        document.body.classList.remove('tab-returned');
      } else {
        document.title = originalTitle;
        document.body.classList.add('tab-returned');
        setTimeout(() => document.body.classList.remove('tab-returned'), 700);
      }
    });

    // 9. Tactile ripple feedback on buttons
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
