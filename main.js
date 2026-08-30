/* ============================================================
   PORTFOLIO — MAIN JAVASCRIPT
   Handles: theme toggle, nav, animations, sliders, forms
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --------- THEME TOGGLE --------- */
  const html       = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon   = document.getElementById('themeIcon');

  const savedTheme = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  /* --------- NAVBAR SCROLL --------- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    updateBackToTop();
    updateActiveNav();
  });

  /* --------- HAMBURGER MENU --------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* --------- ACTIVE NAV LINK --------- */
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY  = window.scrollY + 100;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = navLinks.querySelector(`a[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollY >= top && scrollY < top + height);
      }
    });
  }

  /* --------- BACK TO TOP --------- */
  const backToTop = document.getElementById('backToTop');
  function updateBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* --------- FOOTER YEAR --------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* --------- COUNTER ANIMATION --------- */
  function animateCount(el) {
    const target   = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1500;
    const step     = target / (duration / 16);
    let current    = 0;
    const timer    = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current);
    }, 16);
  }

  /* --------- SCROLL REVEAL --------- */
  const revealEls = document.querySelectorAll(
    '.section-header, .about-text, .about-cards, .skill-category, ' +
    '.project-card, .timeline-item, .edu-card, .testimonial-card, ' +
    '.blog-card, .info-card, .tech-icon, .contact-info, .contact-form'
  );
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Animate skill bars
        if (entry.target.classList.contains('skill-category')) {
          entry.target.querySelectorAll('.skill-fill').forEach(fill => {
            fill.style.width = fill.getAttribute('data-w') + '%';
          });
        }

        // Animate counters (hero stats)
        if (entry.target.classList.contains('section-header')) {
          document.querySelectorAll('.stat-num').forEach(animateCount);
        }
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));

  // Trigger hero stats right away
  setTimeout(() => {
    document.querySelectorAll('.stat-num').forEach(animateCount);
  }, 600);

  /* --------- PROJECT FILTER --------- */
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        card.classList.toggle('hidden', filter !== 'all' && cat !== filter);
      });
    });
  });

  /* --------- TESTIMONIALS SLIDER --------- */
  const cards    = document.querySelectorAll('.testimonial-card');
  const dotsEl   = document.getElementById('sliderDots');
  let current    = 0;
  let autoTimer;

  // Build dots
  if (dotsEl) {
    cards.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsEl.appendChild(dot);
    });
  }

  function goTo(index) {
    cards[current].classList.remove('active');
    dotsEl.querySelectorAll('.slider-dot')[current].classList.remove('active');
    current = (index + cards.length) % cards.length;
    cards[current].classList.add('active');
    dotsEl.querySelectorAll('.slider-dot')[current].classList.add('active');
  }

  document.getElementById('prevBtn')?.addEventListener('click', () => { clearInterval(autoTimer); goTo(current - 1); startAuto(); });
  document.getElementById('nextBtn')?.addEventListener('click', () => { clearInterval(autoTimer); goTo(current + 1); startAuto(); });

  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }
  startAuto();

  /* --------- CONTACT FORM --------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus  = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type=submit]');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      formStatus.className = 'form-status success';
      formStatus.textContent = '✓ Message drafted locally. Please email me directly to send it.';
      contactForm.reset();

      btn.textContent = 'Send Message';
      btn.disabled = false;
    });
  }

  function escHtml(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

}); // end DOMContentLoaded