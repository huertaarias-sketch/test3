/* ═══════════════════════════════════════════════════════════
   MARKETING DGTL — Main JavaScript
   ═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ═══ 1. NAVBAR ═══
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  navToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('mobile-open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // ═══ 2. SCROLL REVEAL ═══
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('[data-reveal]').forEach(el => {
    revealObserver.observe(el);
  });

  // ═══ 3. ANIMATED COUNTERS ═══
  function animateCounter(el, target, duration = 2000) {
    const start = performance.now();
    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString('es-CL');
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => {
    counterObserver.observe(el);
  });

  // ═══ 4. SERVICES ACCORDION ═══
  const serviceItems = document.querySelectorAll('.service-item');

  serviceItems.forEach(item => {
    const header = item.querySelector('.service-header');
    header?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      serviceItems.forEach(si => {
        si.classList.remove('open');
        si.querySelector('.service-header')?.setAttribute('aria-expanded', 'false');
      });

      // Toggle clicked
      if (!isOpen) {
        item.classList.add('open');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ═══ 5. TESTIMONIALS CAROUSEL ═══
  const track = document.getElementById('testimonials-track');
  const dotsContainer = document.getElementById('testi-dots');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');

  if (track) {
    const cards = Array.from(track.querySelectorAll('.testi-card'));
    let current = 0;
    let autoInterval;

    // Build dots
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `testi-dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Testimonio ${i + 1}`);
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });

    function getVisibleCount() {
      return window.innerWidth < 768 ? 1 : window.innerWidth < 1100 ? 2 : 3;
    }

    function goTo(index) {
      const count = cards.length;
      current = (index + count) % count;

      const cardWidth = cards[0]?.offsetWidth + 24; // gap 1.5rem = 24px
      const maxOffset = (count - getVisibleCount()) * cardWidth;
      const offset = Math.min(current * cardWidth, maxOffset);

      track.style.transform = `translateX(-${offset}px)`;

      // Update cards
      cards.forEach((card, i) => card.classList.toggle('active', i === current));

      // Update dots
      const dots = dotsContainer.querySelectorAll('.testi-dot');
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
        dot.setAttribute('aria-selected', i === current ? 'true' : 'false');
      });
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    nextBtn?.addEventListener('click', () => { next(); resetAuto(); });
    prevBtn?.addEventListener('click', () => { prev(); resetAuto(); });

    // Auto scroll
    function startAuto() {
      autoInterval = setInterval(next, 4000);
    }

    function resetAuto() {
      clearInterval(autoInterval);
      startAuto();
    }

    startAuto();

    // Touch/drag support
    let startX = 0;
    let isDragging = false;

    track.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
      isDragging = true;
    }, { passive: true });

    track.addEventListener('touchend', e => {
      if (!isDragging) return;
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? next() : prev();
        resetAuto();
      }
      isDragging = false;
    });

    // Init
    goTo(0);

    // Recalc on resize
    window.addEventListener('resize', () => goTo(current), { passive: true });
  }

  // ═══ 6. FAQ ACCORDION ═══
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(fi => {
        fi.classList.remove('open');
        fi.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });

      // Toggle
      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ═══ 7. MAGNETIC BUTTONS ═══
  function initMagnetic() {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // Only on large screens (no magnetic on touch devices)
  if (window.matchMedia('(hover: hover)').matches) {
    initMagnetic();
  }

  // ═══ 8. CONTACT FORM ═══
  const form = document.getElementById('cta-form');
  const status = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();

    // Basic validation
    if (!name || !email) {
      status.textContent = 'Por favor completa los campos obligatorios.';
      status.className = 'form-note error';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'Por favor ingresa un email válido.';
      status.className = 'form-note error';
      return;
    }

    // Simulate submission
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';
    status.textContent = '';

    await new Promise(resolve => setTimeout(resolve, 1500));

    submitBtn.disabled = false;
    submitBtn.textContent = 'Enviar consulta gratuita';
    status.textContent = '✓ ¡Mensaje enviado! Te contactaremos en menos de 24 horas.';
    status.className = 'form-note success';
    form.reset();

    // Clear status after 6s
    setTimeout(() => {
      if (status) {
        status.textContent = '';
        status.className = 'form-note';
      }
    }, 6000);
  });

  // ═══ 9. SMOOTH SCROLL ═══
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ═══ 10. HERO MARQUEE PAUSE ON HOVER ═══
  const marqueeTrack = document.querySelector('.marquee-track');
  marqueeTrack?.addEventListener('mouseenter', () => {
    marqueeTrack.style.animationPlayState = 'paused';
  });
  marqueeTrack?.addEventListener('mouseleave', () => {
    marqueeTrack.style.animationPlayState = 'running';
  });

})();
