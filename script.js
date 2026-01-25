// Mobile nav toggle, smooth scroll, simple contact form handling, and custom cursor trail

document.addEventListener('DOMContentLoaded', () => {
  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Custom cursor trail effect
  const createCursorTrail = () => {
    let mouseX = 0;
    let mouseY = 0;
    const trail = [];
    const trailLength = 15;
    const speed = 0.25;

    // Create cursor dot
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    cursorDot.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M3 3l18 9-18 9V13L10 12 3 13z" fill="currentColor"/></svg>';
    document.body.appendChild(cursorDot);

    // Create trail elements
    for (let i = 0; i < trailLength; i++) {
      const trailElement = document.createElement('div');
      trailElement.className = 'cursor-trail';
      trailElement.style.opacity = (1 - (i / trailLength)) * 0.8;
      trailElement.style.width = (8 - (i / trailLength) * 4) + 'px';
      trailElement.style.height = (8 - (i / trailLength) * 4) + 'px';
      document.body.appendChild(trailElement);
      trail.push({ x: 0, y: 0, el: trailElement });
    }

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = (mouseX - 4) + 'px';
      cursorDot.style.top = (mouseY - 4) + 'px';
    });

    const animateTrail = () => {
      let x = mouseX;
      let y = mouseY;

      trail.forEach((point, index) => {
        point.x += (x - point.x) * speed;
        point.y += (y - point.y) * speed;

        point.el.style.left = (point.x - (8 - (index / trailLength) * 4) / 2) + 'px';
        point.el.style.top = (point.y - (8 - (index / trailLength) * 4) / 2) + 'px';

        x = point.x;
        y = point.y;
      });

      requestAnimationFrame(animateTrail);
    };

    animateTrail();
  };

  createCursorTrail();

  // Project Slider
  const setupProjectSlider = () => {
    const slider = document.querySelector('.project-slider');
    const slides = document.querySelectorAll('.project-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-button.prev');
    const nextBtn = document.querySelector('.slider-button.next');

    let currentSlide = 0;
    let autoPlayInterval;

    const goToSlide = (n) => {
      currentSlide = (n + slides.length) % slides.length;
      const translateX = -currentSlide * 100;
      slider.style.transform = `translateX(${translateX}%)`;
      
      dots.forEach(dot => dot.classList.remove('active'));
      dots[currentSlide].classList.add('active');
      
      resetAutoPlay();
    };

    const nextSlide = () => goToSlide(currentSlide + 1);
    const prevSlide = () => goToSlide(currentSlide - 1);

    const resetAutoPlay = () => {
      clearInterval(autoPlayInterval);
      autoPlayInterval = setInterval(nextSlide, 6000);
    };

    prevBtn?.addEventListener('click', prevSlide);
    nextBtn?.addEventListener('click', nextSlide);

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => goToSlide(index));
    });

    autoPlayInterval = setInterval(nextSlide, 6000);
  };

  setupProjectSlider();
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.setAttribute('aria-hidden', String(expanded));
    });
  }

  // Smooth scroll for same-page links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close nav on small screens
        if (nav && window.innerWidth < 900) {
          nav.setAttribute('aria-hidden', 'true');
          if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Basic contact form client-side handling
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        status.textContent = 'Please complete all required fields.';
        return;
      }

      // For a starter site, we won't send form data anywhere.
      // Option A: Replace this block with a fetch() to Formspree/Netlify/your backend.
      status.textContent = 'Thanks — your message was received (this demo doesn\'t send messages).';

      // Clear form after submit
      form.reset();
      setTimeout(() => { status.textContent = ''; }, 6000);
    });
  }
});