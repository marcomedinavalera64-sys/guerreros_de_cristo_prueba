/* ════════════════════════════════════════════════════════════════
   GUERREROS DE CRISTO — JavaScript principal
   ════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── PRELOADER ─────────────────────────────────────────────── */
  window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      setTimeout(function () {
        preloader.classList.add('hidden');
      }, 600);
    }
  });

  /* ─── AÑO ACTUAL EN EL FOOTER ───────────────────────────────── */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ─── CTA de sesión en la navegación ───────────────────────── */
  const loginCta = document.querySelector('.nav-actions .btn-primary[href$="login.html"]');
  if (loginCta) {
    try {
      const rawSession = sessionStorage.getItem('gc_user');
      const session = rawSession ? JSON.parse(rawSession) : null;
      if (session && session.estado === 'aprobado') {
        loginCta.href = 'panel.html';
        loginCta.innerHTML = '<i class="fas fa-gauge-high"></i>Mi Panel';
      }
    } catch (e) {
      /* sesión inválida: se mantiene el CTA normal */
    }
  }

  /* ─── NAVBAR: cambio de estilo al hacer scroll ──────────────── */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  function handleScroll() {
    const scrolled = window.scrollY > 60;

    if (navbar) {
      navbar.classList.toggle('scrolled', scrolled);
    }
    if (backToTop) {
      backToTop.classList.toggle('show', window.scrollY > 500);
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ─── MENÚ MÓVIL (hamburguesa) ──────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('mobile-open');
      document.body.style.overflow = navLinks.classList.contains('mobile-open')
        ? 'hidden'
        : '';
    });

    // Cerrar el menú al hacer clic en un enlace
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('mobile-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ─── BACK TO TOP ───────────────────────────────────────────── */
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ─── SCROLL REVEAL (IntersectionObserver) ─────────────────── */
  const revealEls = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: mostrar todo
    revealEls.forEach(function (el) {
      el.classList.add('revealed');
    });
  }

  /* ─── ACTIVE LINK al hacer scroll (scroll spy) ──────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinkItems = document.querySelectorAll('.nav-links a');

  function setActiveLink() {
    let current = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop) {
        current = section.getAttribute('id');
      }
    });

    navLinkItems.forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', setActiveLink, { passive: true });

  /* ─── CONTADORES ANIMADOS (hero stats) ──────────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  let countersStarted = false;

  function animateCounters() {
    if (countersStarted) return;
    const heroStats = document.querySelector('.hero-stats');
    if (!heroStats) return;

    const rect = heroStats.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      countersStarted = true;
      counters.forEach(function (counter) {
        const target = parseInt(counter.getAttribute('data-count'), 10);
        const suffix = counter.getAttribute('data-suffix') || '';
        const duration = 1800;
        const startTime = performance.now();

        function update(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          // easeOutExpo
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          counter.textContent = Math.floor(eased * target) + suffix;
          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            counter.textContent = target + suffix;
          }
        }
        requestAnimationFrame(update);
      });
    }
  }
  window.addEventListener('scroll', animateCounters, { passive: true });
  window.addEventListener('load', animateCounters);

  /* ─── PARALLAX SUTIL en el hero ─────────────────────────────── */
  const heroVideoFrame = document.querySelector('.hero-video-frame');
  if (heroVideoFrame && window.matchMedia('(min-width: 1025px)').matches) {
    window.addEventListener('scroll', function () {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroVideoFrame.style.transform = 'translateY(' + scrolled * 0.12 + 'px)';
      }
    }, { passive: true });
  }

  /* Galeria de campamentos */
  const campMainImage = document.getElementById('campMainImage');
  const campThumbButtons = document.querySelectorAll('[data-camp-image]');

  if (campMainImage && campThumbButtons.length) {
    campThumbButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const nextImage = button.getAttribute('data-camp-image');
        if (!nextImage) return;

        campMainImage.src = nextImage;
        campThumbButtons.forEach(function (item) {
          item.classList.toggle('active', item === button);
        });
      });
    });
  }

})();
