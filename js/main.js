/**
 * Clones PAW — Main JavaScript
 * Handles: navigation, scroll effects, animations, form, language switcher
 */
(function () {
  'use strict';

  // ===== DOM References =====
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const goTop = document.getElementById('goTop');
  const ctaForm = document.getElementById('ctaForm');
  const toast = document.getElementById('toast');
  const langOptions = document.querySelectorAll('.lang-option');

  // ===== Mobile Menu Toggle =====
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileNav.getAttribute('aria-hidden') === 'false';
      mobileNav.setAttribute('aria-hidden', isOpen);
      menuToggle.setAttribute('aria-expanded', !isOpen);
      menuToggle.setAttribute('aria-label', isOpen ? 'Buka menu' : 'Tutup menu');
    });

    // Close mobile nav on link click
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.setAttribute('aria-hidden', 'true');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Buka menu');
      });
    });
  }

  // ===== Header Scroll Effect =====
  window.addEventListener('scroll', function () {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  // ===== Go Top Button =====
  if (goTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 600) {
        goTop.classList.add('visible');
      } else {
        goTop.classList.remove('visible');
      }
    }, { passive: true });

    goTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== Language Switcher =====
  langOptions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      langOptions.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      showToast('Bahasa diubah ke ' + (btn.dataset.lang === 'id' ? 'Indonesia' : 'English'));
    });
  });

  // ===== CTA Form =====
  if (ctaForm) {
    ctaForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = ctaForm.querySelector('[name="name"]').value.trim();
      const email = ctaForm.querySelector('[name="email"]').value.trim();

      if (!name || !email) {
        showToast('Mohon isi nama dan email Anda', 'error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Format email tidak valid', 'error');
        return;
      }

      showToast('Terima kasih, ' + name + '! Tim kami akan menghubungi Anda dalam 1×24 jam.', 'success');
      ctaForm.reset();
    });
  }

  // ===== Toast Notification =====
  function showToast(message, type) {
    if (!toast) return;

    type = type || '';
    toast.textContent = '';
    var span = document.createElement('span');
    span.className = 'toast-message';
    span.textContent = message;
    toast.appendChild(span);

    toast.className = 'toast ' + type + ' show';
    toast.hidden = false;

    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () {
        toast.hidden = true;
      }, 300);
    }, 3000);
  }

  // ===== Scroll-Triggered Animations (GSAP + Intersection Observer fallback) =====
  function initAnimations() {
    var animateElements = document.querySelectorAll('[data-animate]');

    if (!animateElements.length) return;

    // Use GSAP ScrollTrigger if available
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      gsap.utils.toArray('[data-animate]').forEach(function (el, i) {
        gsap.fromTo(el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
    } else {
      // Intersection Observer fallback
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

      animateElements.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  // ===== GSAP Hero Animations =====
  function initHeroAnimations() {
    if (typeof gsap === 'undefined') return;

    var tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.fromTo('.hero-badge',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 }
    )
    .fromTo('.hero-title-line',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.15 },
      '-=0.3'
    )
    .fromTo('.hero-subtitle',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.4'
    )
    .fromTo('.hero-cta-group',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5 },
      '-=0.3'
    )
    .fromTo('.hero-stats',
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      '-=0.2'
    )
    .fromTo('.hero-card',
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.5, stagger: 0.15 },
      '-=0.3'
    );
  }

  // ===== Smooth Nav Scroll (offset for fixed header) =====
  function initSmoothNav() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;

        var target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();
        var headerHeight = header ? header.offsetHeight : 0;
        var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      });
    });
  }

  // ===== Active Nav Link on Scroll =====
  function initActiveNav() {
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    window.addEventListener('scroll', function () {
      var current = '';
      sections.forEach(function (section) {
        var sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
          link.classList.add('active');
        }
      });
    }, { passive: true });
  }

  // ===== Init =====
  function init() {
    initSmoothNav();
    initActiveNav();
    initAnimations();
    // Delay hero animations to ensure fonts loaded
    if (document.readyState === 'complete') {
      initHeroAnimations();
    } else {
      window.addEventListener('load', initHeroAnimations);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
