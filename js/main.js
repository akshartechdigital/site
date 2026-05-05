/* ========================================
   AKSHAR TECH - Main JavaScript
   ======================================== */

// ===== PRELOADER =====
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('hidden'), 1500);
  }
});

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const themeToggleMobile = document.getElementById('themeToggleMobile');
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  const icon = theme === 'dark' ? '☀️' : '🌙';
  if (themeToggle) themeToggle.textContent = icon;
  if (themeToggleMobile) themeToggleMobile.textContent = icon;
}

function toggleTheme() {
  const current = root.getAttribute('data-theme') || 'light';
  setTheme(current === 'dark' ? 'light' : 'dark');
}

// Initialize theme
const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
if (themeToggleMobile) themeToggleMobile.addEventListener('click', toggleTheme);

// ===== NAVBAR SCROLL =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
});

// ===== MOBILE MENU =====
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ===== ANIMATED COUNTERS =====
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    el.textContent = Math.floor(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(el => counterObserver.observe(el));

// ===== TESTIMONIAL SLIDER =====
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.slider-dots .dot');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((s, i) => {
    s.style.display = i === index ? 'block' : 'none';
  });
  dots.forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });
  currentSlide = index;
}

if (slides.length > 0) {
  showSlide(0);
  dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
  setInterval(() => showSlide((currentSlide + 1) % slides.length), 5000);
}

// ===== PORTFOLIO / BLOG FILTER =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');
    const parent = btn.closest('.section');
    
    parent.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const items = parent.querySelectorAll('[data-category]');
    items.forEach(item => {
      if (filter === 'all' || item.getAttribute('data-category') === filter) {
        item.style.display = '';
        item.style.opacity = '0';
        item.style.transform = 'translateY(10px)';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
          item.style.transition = 'all 0.4s ease';
        }, 50);
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ===== BLOG SEARCH =====
const searchInput = document.getElementById('blogSearch');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    document.querySelectorAll('.blog-card').forEach(card => {
      const title = card.querySelector('h4')?.textContent.toLowerCase() || '';
      const excerpt = card.querySelector('p')?.textContent.toLowerCase() || '';
      card.style.display = (title.includes(query) || excerpt.includes(query)) ? '' : 'none';
    });
  });
}

// ===== FORM VALIDATION =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    contactForm.querySelectorAll('.form-group[data-required]').forEach(group => {
      const input = group.querySelector('input, textarea');
      if (!input.value.trim()) {
        group.classList.add('error');
        valid = false;
      } else {
        group.classList.remove('error');
      }
    });

    const emailGroup = contactForm.querySelector('.form-group[data-email]');
    if (emailGroup) {
      const emailInput = emailGroup.querySelector('input');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value)) {
        emailGroup.classList.add('error');
        valid = false;
      }
    }

    if (valid) {
      // Show success message
      const btn = contactForm.querySelector('button[type="submit"]');
      const origText = btn.textContent;
      btn.textContent = '✓ Message Sent!';
      btn.style.background = '#10b981';
      setTimeout(() => {
        btn.textContent = origText;
        btn.style.background = '';
        contactForm.reset();
      }, 3000);
    }
  });
}

// ===== NEWSLETTER =====
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    const btn = newsletterForm.querySelector('button');
    if (input.value.trim()) {
      btn.textContent = '✓ Subscribed!';
      btn.style.background = '#10b981';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Subscribe';
        btn.style.background = '';
      }, 3000);
    }
  });
}

// ===== HERO PARTICLES =====
function initParticles() {
  const canvas = document.getElementById('heroParticles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  const count = 60;

  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(79, 70, 229, ${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < count; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(79, 70, 229, ${0.08 * (1 - dist / 120)})`;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

initParticles();

// ===== ACTIVE NAV LINK =====
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ===== CURVED LOOP INITIALIZATION =====
if (window.initCurvedLoop) {
  initCurvedLoop('#marquee-section', {
    marqueeText: " Research ✦ Design ✦ Development ✦ Launch ✦",
    speed: 2,
    curveAmount: 300,
    direction: 'right',
    interactive: true
  });
}

console.log('🚀 Akshar Tech website initialized');

// ===== CAREERS MODAL =====
const applyModal = document.getElementById('applyModal');
const applyBtns = document.querySelectorAll('.js-apply-btn');
const closeModal = document.getElementById('closeModal');
const applicationForm = document.getElementById('applicationForm');
const jobTitleDisplay = document.getElementById('jobTitleDisplay');
const positionInput = document.getElementById('position');

if (applyModal && applyBtns.length > 0) {
  applyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const jobTitle = btn.getAttribute('data-job');
      if (jobTitleDisplay) jobTitleDisplay.textContent = jobTitle;
      if (positionInput) positionInput.value = jobTitle;
      applyModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeApplyModal = () => {
    applyModal.classList.remove('active');
    document.body.style.overflow = '';
    if (applicationForm) {
      applicationForm.reset();
      applicationForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
    }
  };

  if (closeModal) closeModal.addEventListener('click', closeApplyModal);
  
  applyModal.addEventListener('click', (e) => {
    if (e.target === applyModal) closeApplyModal();
  });

  // File Upload Feedback
  const resumeInput = document.getElementById('resume');
  if (resumeInput) {
    const fileGroup = resumeInput.closest('.file-group');
    resumeInput.addEventListener('change', () => {
      if (resumeInput.files.length > 0) {
        fileGroup.classList.add('has-file');
        fileGroup.style.setProperty('--file-name', `"${resumeInput.files[0].name}"`);
      } else {
        fileGroup.classList.remove('has-file');
        fileGroup.style.removeProperty('--file-name');
      }
    });
  }
}

// ===== APPLICATION FORM SUBMISSION =====
if (applicationForm) {
  applicationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Validation
    applicationForm.querySelectorAll('.form-group[data-required]').forEach(group => {
      const input = group.querySelector('input, textarea');
      if (!input.value.trim() && (input.type !== 'file' || !input.files.length)) {
        group.classList.add('error');
        valid = false;
      } else {
        group.classList.remove('error');
      }
    });

    const emailGroup = applicationForm.querySelector('.form-group[data-email]');
    if (emailGroup) {
      const emailInput = emailGroup.querySelector('input');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value)) {
        emailGroup.classList.add('error');
        valid = false;
      }
    }

    if (valid) {
      const formData = new FormData(applicationForm);
      const name = formData.get('name');
      const email = formData.get('email');
      const phone = formData.get('phone');
      const message = formData.get('message') || 'No cover letter provided';
      const position = formData.get('position');
      const file = formData.get('file');
      const fileName = (file && file.name) ? file.name : 'No file uploaded';

      const output = `Full Name:\n${name}\n\nEmail Address:\n\n${email}\n\nPhone Number:\n\n${phone}\n\nResume:\n\n${fileName}\n\nCover Letter:\n\n${message}\n\nPosition Applied For:\n\n${position}.`;
      
      console.log('Application Submitted:', output);
      alert('Application Sent Successfully!\n\n' + output);
      
      const btn = applicationForm.querySelector('button[type="submit"]');
      const origText = btn.textContent;
      btn.textContent = '✓ Application Sent!';
      btn.style.background = '#10b981';
      
      setTimeout(() => {
        btn.textContent = origText;
        btn.style.background = '';
        applicationForm.reset();
        if (applyModal) applyModal.classList.remove('active');
        document.body.style.overflow = '';
      }, 2000);
    }
  });
}


