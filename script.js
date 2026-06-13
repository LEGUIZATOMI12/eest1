(function () {
  'use strict';

  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  const navLinks = document.querySelectorAll('.main-nav a');
  const sections = document.querySelectorAll('section[id]');
  const contactForm = document.querySelector('.contact-form');
  const formNote = document.querySelector('.form-note');

  /* Mobile navigation */
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menú');
      });
    });
  }

  /* Active nav link on scroll */
  function updateActiveLink() {
    const scrollY = window.scrollY + header.offsetHeight + 40;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  /* Header shadow on scroll */
  window.addEventListener('scroll', function () {
    header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(13,34,64,0.3)' : 'none';
  }, { passive: true });

  /* Contact form (prototype — no backend) */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nombre = contactForm.querySelector('#nombre');
      const email = contactForm.querySelector('#email');
      const asunto = contactForm.querySelector('#asunto');
      const mensaje = contactForm.querySelector('#mensaje');

      formNote.className = 'form-note';

      if (!nombre.value.trim() || !email.value.trim() || !asunto.value || !mensaje.value.trim()) {
        formNote.textContent = 'Por favor completá todos los campos.';
        formNote.classList.add('error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        formNote.textContent = 'Ingresá un correo electrónico válido.';
        formNote.classList.add('error');
        return;
      }

      formNote.textContent = '¡Consulta enviada! (Prototipo — no se envió ningún mensaje real.)';
      formNote.classList.add('success');
      contactForm.reset();
    });
  }

  /* Fade-in on scroll */
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.about-card, .specialty-card, .life-card, .news-card').forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
})();
