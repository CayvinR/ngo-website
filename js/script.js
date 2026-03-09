// ============================================================
// NOURISH THE FUTURE — script.js
// Sections:
//   1. Mobile hamburger menu
//   2. Active nav link highlight
//   3. Scroll reveal animations
//   4. Animated stat counters
//   5. Contact form validation
//   6. Volunteer form validation
//   7. Gallery filter
//   8. Lightbox
// ============================================================


// ============================================================
// 1. MOBILE HAMBURGER MENU
// ============================================================
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });
}


// ============================================================
// 2. ACTIVE NAV LINK
// ============================================================
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('.nav-links a').forEach(link => {
  link.classList.remove('active');
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});


// ============================================================
// 3. SCROLL REVEAL ANIMATIONS
// Watches .reveal, .reveal-left, .reveal-right elements and
// adds .visible when they scroll into view.
// ============================================================
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

if (revealEls.length > 0) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));
}


// ============================================================
// 4. ANIMATED STAT COUNTERS
// Counts up from 0 to the target number when scrolled into view.
// Looks for elements with class .stat-number and data-target attribute.
// ============================================================
function animateCounter(el) {
  const target   = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1800;  // ms
  const step     = 16;    // ms per frame (~60fps)
  const increment = target / (duration / step);
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target.toLocaleString() + (el.dataset.suffix || '');
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current).toLocaleString() + (el.dataset.suffix || '');
    }
  }, step);
}

const statNumbers = document.querySelectorAll('.stat-number[data-target]');

if (statNumbers.length > 0) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));
}


// ============================================================
// 5. CONTACT FORM VALIDATION
// ============================================================
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    let isValid = true;

    function validate(fieldId, errorId, condition) {
      const f = document.getElementById(fieldId);
      const err = document.getElementById(errorId);
      if (!f || !err) return;
      if (condition(f)) {
        f.classList.add('error');
        err.classList.add('visible');
        isValid = false;
      } else {
        f.classList.remove('error');
        err.classList.remove('visible');
      }
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    validate('contact-name',    'name-error',    f => !f.value.trim());
    validate('contact-email',   'email-error',   f => !emailRe.test(f.value.trim()));
    validate('contact-reason',  'reason-error',  f => !f.value);
    validate('contact-subject', 'subject-error', f => !f.value.trim());
    validate('contact-message', 'message-error', f => !f.value.trim());

    if (isValid) {
      const msg = document.getElementById('contact-success');
      msg.classList.add('visible');
      contactForm.reset();
      msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => msg.classList.remove('visible'), 6000);
    } else {
      const firstErr = contactForm.querySelector('.error');
      if (firstErr) { firstErr.scrollIntoView({ behavior:'smooth', block:'center' }); firstErr.focus(); }
    }
  });
}


// ============================================================
// 6. VOLUNTEER FORM VALIDATION
// ============================================================
const volunteerForm = document.getElementById('volunteer-form');

if (volunteerForm) {
  volunteerForm.addEventListener('submit', e => {
    e.preventDefault();
    let isValid = true;

    function validate(fieldId, errorId, condition) {
      const f = document.getElementById(fieldId);
      const err = document.getElementById(errorId);
      if (!f || !err) return;
      if (condition(f)) {
        f.classList.add('error');
        err.classList.add('visible');
        isValid = false;
      } else {
        f.classList.remove('error');
        err.classList.remove('visible');
      }
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    validate('vol-firstname',    'firstname-error',    f => !f.value.trim());
    validate('vol-lastname',     'lastname-error',     f => !f.value.trim());
    validate('vol-email',        'vol-email-error',    f => !emailRe.test(f.value.trim()));
    validate('vol-age',          'age-error',          f => !f.value);
    validate('vol-role',         'role-error',         f => !f.value);
    validate('vol-availability', 'availability-error', f => !f.value);

    if (isValid) {
      const msg = document.getElementById('volunteer-success');
      msg.classList.add('visible');
      volunteerForm.reset();
      msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => msg.classList.remove('visible'), 6000);
    } else {
      const firstErr = volunteerForm.querySelector('.error');
      if (firstErr) { firstErr.scrollIntoView({ behavior:'smooth', block:'center' }); firstErr.focus(); }
    }
  });
}


// ============================================================
// 7. GALLERY FILTER
// ============================================================
const filterBtns   = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const galleryEmpty = document.getElementById('gallery-empty');

if (filterBtns.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
      btn.classList.add('filter-btn--active');

      const filter = btn.getAttribute('data-filter');
      let count = 0;

      galleryItems.forEach(item => {
        const match = filter === 'all' || item.getAttribute('data-category') === filter;
        item.classList.toggle('hidden', !match);
        if (match) count++;
      });

      if (galleryEmpty) galleryEmpty.style.display = count === 0 ? 'block' : 'none';
    });
  });
}


// ============================================================
// 8. LIGHTBOX
// ============================================================
const lightbox        = document.getElementById('lightbox');
const lbImg           = document.getElementById('lightbox-img');
const lbCaption       = document.getElementById('lightbox-caption');
const lbCounter       = document.getElementById('lightbox-counter');
const lbClose         = document.getElementById('lightbox-close');
const lbOverlay       = document.getElementById('lightbox-overlay');
const lbPrev          = document.getElementById('lightbox-prev');
const lbNext          = document.getElementById('lightbox-next');

if (lightbox) {
  let current = 0;

  const getVisible = () => Array.from(document.querySelectorAll('.gallery-item:not(.hidden)'));

  function openLB(index) {
    const visible = getVisible();
    if (index < 0 || index >= visible.length) return;
    current = index;

    const item  = visible[index];
    const img   = item.querySelector('img');
    const title = item.getAttribute('data-title') || '';

    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = title;
      lbCounter.textContent = `${index + 1} / ${visible.length}`;
      lbImg.style.opacity = '1';
    }, 150);

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLB() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  const grid = document.getElementById('gallery-grid');
  if (grid) {
    grid.addEventListener('click', e => {
      const item = e.target.closest('.gallery-item');
      if (!item || item.classList.contains('hidden')) return;
      openLB(getVisible().indexOf(item));
    });
  }

  lbClose.addEventListener('click', closeLB);
  lbOverlay.addEventListener('click', closeLB);

  lbPrev.addEventListener('click', () => {
    const v = getVisible();
    openLB((current - 1 + v.length) % v.length);
  });

  lbNext.addEventListener('click', () => {
    const v = getVisible();
    openLB((current + 1) % v.length);
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape')     closeLB();
    if (e.key === 'ArrowLeft')  lbPrev.click();
    if (e.key === 'ArrowRight') lbNext.click();
  });
}