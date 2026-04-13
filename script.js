// ── Custom cursor ─────────────────────────────────────────────────────────────
const isMobile = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
         window.matchMedia('(hover: none)').matches;
};

// Only initialize cursor on desktop
if (!isMobile()) {
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '6px';
      cursor.style.height = '6px';
      ring.style.width    = '52px';
      ring.style.height   = '52px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '10px';
      cursor.style.height = '10px';
      ring.style.width    = '36px';
      ring.style.height   = '36px';
    });
  });
}

// ── Theme Toggle (Dark/Light Mode) ─────────────────────────────────────────────
const themeToggle = document.getElementById('themeToggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

// Initialize theme from localStorage or system preference
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.body.classList.toggle('light-mode', savedTheme === 'light');
    themeToggle.textContent = savedTheme === 'light' ? '🌙' : '☀️';
  } else if (!prefersDark.matches) {
    document.body.classList.add('light-mode');
    themeToggle.textContent = '🌙';
  }
}

// Toggle theme
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  themeToggle.textContent = isLight ? '🌙' : '☀️';
});

initTheme();

// ── Nav scroll effect (REMOVED - no navbar) ─────────────────────────────────

// ── Scroll reveal ─────────────────────────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ════════════════════════════════════════════════════════════════════════════════
// RESUME MODAL — slides up from the bottom
// ════════════════════════════════════════════════════════════════════════════════
const resumeModal = document.getElementById('resumeModal');
const resumeClose = document.getElementById('resumeClose');
const resumeTabs  = document.querySelectorAll('.resume-tab');
const resumePanes = document.querySelectorAll('.resume-pane');

function openResume() {
  resumeModal.classList.add('open');
  document.body.classList.add('modal-open');
}

function closeResume() {
  resumeModal.classList.remove('open');
  document.body.classList.remove('modal-open');
}

if (resumeClose) resumeClose.addEventListener('click', closeResume);

// Close when clicking the dark backdrop (not the sheet itself)
resumeModal.addEventListener('click', e => {
  if (e.target === resumeModal) closeResume();
});

// Tab switching
resumeTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    resumeTabs.forEach(t => t.classList.remove('active'));
    resumePanes.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  });
});

// ════════════════════════════════════════════════════════════════════════════════
// PROJECT DATA
// Add your real screenshots by replacing the placeholder src values.
// screenshots: array of { src, alt } objects
// ════════════════════════════════════════════════════════════════════════════════
const projects = {
  marinerec: {
    num:   '01 — Featured',
    title: 'MarineRec',
    short: 'Maritime Records Management System',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'XAMPP'],
    liveLink: 'https://vcmers.free.nf/',
    screenshots: [
      { src: 'screenshots/MarineRec/AdminDashboard.png', alt: 'Admin Dashboard' },
      { src: 'screenshots/MarineRec/AdminManageStudents.png', alt: 'Manage Students' },
      { src: 'screenshots/MarineRec/AdminTestResults.png', alt: 'Test Results' },
      { src: 'screenshots/MarineRec/AdminCert.png', alt: 'Admin Certificate' },
    ],
    overview: 'MarineRec is a real-time web application designed for maritime students to securely store, organize, and access their medical records. It provides a centralized health record management system with cloud storage integration, enabling quick document retrieval and streamlined administration for maritime institutions.',
    features: [
      'Secure user authentication & role-based access',
      'Cloud document storage & quick retrieval',
      'Student dashboard with health record overview',
      'Admin panel for record management',
      'Real-time status updates on record submissions',
      'Responsive design for mobile access',
    ],
  },
  budgetbuddy: {
    num:   '02',
    title: 'Budget Buddy',
    short: 'Minimalist Personal Finance Tracker',
    stack: ['Vanilla JS', 'Chart.js', 'LocalStorage'],
    liveLink: '#',
    screenshots: [
      { src: 'screenshots/budgetbuddy-1.png', alt: 'Expense dashboard' },
      { src: 'screenshots/budgetbuddy-2.png', alt: 'Spending chart' },
    ],
    overview: 'Budget Buddy is a lightweight, browser-based finance tracker that requires no backend. All data lives in LocalStorage, giving users full privacy while still offering powerful visualizations of spending patterns and budget goal tracking.',
    features: [
      'Log income and expense entries',
      'Interactive Chart.js spending breakdowns',
      'Monthly budget goal setting',
      'Category-based filtering',
      'Zero-dependency, runs fully offline',
      'Data export as JSON',
    ],
  },
  devfolio: {
    num:   '03',
    title: 'Dev Folio UI Kit',
    short: 'Open-Source Developer Portfolio Component Library',
    stack: ['HTML/CSS', 'CSS Variables', 'Open Source'],
    liveLink: '#',
    screenshots: [
      { src: 'screenshots/devfolio-1.png', alt: 'Component preview' },
      { src: 'screenshots/devfolio-2.png', alt: 'Card components' },
    ],
    overview: 'Dev Folio UI Kit is a collection of 20+ hand-crafted, themeable components specifically designed for building developer portfolio websites. Available open-source on GitHub, it leverages CSS Custom Properties for easy theming with zero JavaScript dependencies.',
    features: [
      '20+ ready-to-use components',
      'CSS Custom Property theming system',
      'Dark & light mode support',
      'Fully responsive out of the box',
      'Copy-paste friendly code snippets',
      'MIT licensed & open source',
    ],
  },
};

// ── Project Modal Logic ───────────────────────────────────────────────────────
const projectModal      = document.getElementById('projectModal');
const projectModalClose = document.getElementById('projectModalClose');

let activeSlide = 0;

function buildScreenshots(shots) {
  const container = document.getElementById('pmScreenshots');
  const dotsEl    = document.getElementById('pmDots');
  container.innerHTML = '';
  dotsEl.innerHTML    = '';

  if (!shots || shots.length === 0) {
    container.innerHTML = '<div class="pm-no-screenshots">No screenshots available yet.</div>';
    return;
  }

  shots.forEach((shot, i) => {
    const slide = document.createElement('div');
    slide.className = 'pm-slide' + (i === 0 ? ' active' : '');
    slide.style.cursor = 'pointer';
    const img = document.createElement('img');
    img.src = shot.src;
    img.alt = shot.alt;
    img.addEventListener('click', () => openFullScreenImage(shot.src, shot.alt));
    img.addEventListener('error', () => slide.classList.add('pm-slide-placeholder'));
    
    const placeholder = document.createElement('div');
    placeholder.className = 'pm-slide-placeholder-text';
    placeholder.textContent = shot.alt;
    
    slide.appendChild(img);
    slide.appendChild(placeholder);
    container.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'pm-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Screenshot ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsEl.appendChild(dot);
  });

  activeSlide = 0;
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.pm-slide');
  const dots   = document.querySelectorAll('.pm-dot');
  slides.forEach((s, i) => s.classList.toggle('active', i === index));
  dots.forEach((d, i)   => d.classList.toggle('active', i === index));
  activeSlide = index;
  updateCarouselButtons();
}

function updateCarouselButtons() {
  const prevBtn = document.getElementById('pmPrevBtn');
  const nextBtn = document.getElementById('pmNextBtn');
  const slides = document.querySelectorAll('.pm-slide');
  
  if (prevBtn) {
    if (activeSlide === 0) {
      prevBtn.disabled = true;
      prevBtn.classList.add('disabled');
    } else {
      prevBtn.disabled = false;
      prevBtn.classList.remove('disabled');
    }
  }
  
  if (nextBtn) {
    if (activeSlide === slides.length - 1) {
      nextBtn.disabled = true;
      nextBtn.classList.add('disabled');
    } else {
      nextBtn.disabled = false;
      nextBtn.classList.remove('disabled');
    }
  }
}

function nextSlide() {
  const slides = document.querySelectorAll('.pm-slide');
  if (activeSlide < slides.length - 1) {
    goToSlide(activeSlide + 1);
  }
}

function prevSlide() {
  if (activeSlide > 0) {
    goToSlide(activeSlide - 1);
  }
}

let fullscreenImageData = { screenshots: [], currentIndex: 0 };

function openFullScreenImage(src, alt) {
  const slides = document.querySelectorAll('.pm-slide');
  fullscreenImageData.currentIndex = Array.from(slides).findIndex(slide => 
    slide.querySelector('img')?.src.includes(src)
  );
  fullscreenImageData.screenshots = Array.from(slides).map(slide => ({
    src: slide.querySelector('img')?.src,
    alt: slide.querySelector('img')?.alt
  }));

  displayFullscreenImage(src, alt);
}

function displayFullscreenImage(src, alt) {
  const fullscreenOverlay = document.createElement('div');
  fullscreenOverlay.className = 'fullscreen-image-overlay';
  
  const hasMultiple = fullscreenImageData.screenshots.length > 1;
  
  fullscreenOverlay.innerHTML = `
    <button class="fullscreen-close" aria-label="Close fullscreen">✕</button>
    ${hasMultiple ? '<button class="fullscreen-arrow fullscreen-arrow-prev" aria-label="Previous image">‹</button>' : ''}
    <img src="${src}" alt="${alt}" class="fullscreen-image">
    ${hasMultiple ? '<button class="fullscreen-arrow fullscreen-arrow-next" aria-label="Next image">›</button>' : ''}
  `;
  
  document.body.appendChild(fullscreenOverlay);
  document.body.classList.add('fullscreen-image-open');
  
  const closeBtn = fullscreenOverlay.querySelector('.fullscreen-close');
  const prevBtn = fullscreenOverlay.querySelector('.fullscreen-arrow-prev');
  const nextBtn = fullscreenOverlay.querySelector('.fullscreen-arrow-next');
  
  const closeOverlay = () => {
    fullscreenOverlay.remove();
    document.body.classList.remove('fullscreen-image-open');
  };
  
  closeBtn.addEventListener('click', closeOverlay);
  fullscreenOverlay.addEventListener('click', (e) => {
    if (e.target === fullscreenOverlay) closeOverlay();
  });
  
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (fullscreenImageData.currentIndex > 0) {
        fullscreenImageData.currentIndex--;
        const newData = fullscreenImageData.screenshots[fullscreenImageData.currentIndex];
        closeOverlay();
        displayFullscreenImage(newData.src, newData.alt);
      }
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (fullscreenImageData.currentIndex < fullscreenImageData.screenshots.length - 1) {
        fullscreenImageData.currentIndex++;
        const newData = fullscreenImageData.screenshots[fullscreenImageData.currentIndex];
        closeOverlay();
        displayFullscreenImage(newData.src, newData.alt);
      }
    });
  }
}

function openProjectModal(key) {
  const p = projects[key];
  if (!p) return;

  document.getElementById('pmNum').textContent   = p.num;
  document.getElementById('pmTitle').textContent = p.title;
  document.getElementById('pmShort').textContent = p.short;
  document.getElementById('pmOverview').textContent = p.overview;

  // Stack tags
  const stackEl = document.getElementById('pmStack');
  stackEl.innerHTML = p.stack.map(t => `<span class="stack-tag">${t}</span>`).join('');

  // Features list
  const featEl = document.getElementById('pmFeatures');
  featEl.innerHTML = p.features.map(f => `<li>${f}</li>`).join('');

  // Live link removed per request

  buildScreenshots(p.screenshots);

  // Setup arrow buttons for carousel
  const prevBtn = document.getElementById('pmPrevBtn');
  const nextBtn = document.getElementById('pmNextBtn');
  if (prevBtn) prevBtn.onclick = prevSlide;
  if (nextBtn) nextBtn.onclick = nextSlide;
  updateCarouselButtons();

  projectModal.classList.add('open');
  document.body.classList.add('modal-open');
}

function closeProjectModal() {
  projectModal.classList.remove('open');
  document.body.classList.remove('modal-open');
}

projectModalClose.addEventListener('click', closeProjectModal);
projectModal.addEventListener('click', e => {
  if (e.target === projectModal) closeProjectModal();
});

// Bind project cards
document.querySelectorAll('.project-showcase-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const key = btn.closest('.project-card').dataset.project;
    openProjectModal(key);
  });
});

// Also clicking anywhere on the card opens it
document.querySelectorAll('.project-card').forEach(card => {
  card.style.cursor = 'pointer';
  card.addEventListener('click', () => {
    openProjectModal(card.dataset.project);
  });
});

// Keyboard: Escape closes any open modal
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeResume();
    closeProjectModal();
  }
  // Arrow keys to navigate screenshots
  if (projectModal.classList.contains('open')) {
    const slides = document.querySelectorAll('.pm-slide');
    if (e.key === 'ArrowRight' && activeSlide < slides.length - 1) goToSlide(activeSlide + 1);
    if (e.key === 'ArrowLeft'  && activeSlide > 0)                  goToSlide(activeSlide - 1);
  }
});

// ════════════════════════════════════════════════════════════════════════════════
// CONTACT MESSAGE MODAL  —  uses EmailJS (free tier, no backend needed)
// ════════════════════════════════════════════════════════════════════════════════
// HOW TO SET UP (one-time, free):
//  1. Sign up at https://www.emailjs.com
//  2. Add an Email Service (Gmail) → note your SERVICE_ID
//  3. Create an Email Template → note your TEMPLATE_ID
//     Template variables used: {{from_name}}, {{from_email}}, {{message}}
//  4. Go to Account → API Keys → copy your PUBLIC_KEY
//  5. Replace the three placeholders below with your real values.
// ─────────────────────────────────────────────────────────────────────────────
const EMAILJS_PUBLIC_KEY  = 'vxpDDdwYmi_BwXjrp';   // ← replace
const EMAILJS_SERVICE_ID  = 'service_jk6p2el';   // ← replace
const EMAILJS_TEMPLATE_ID = 'template_4k84tsi';  // ← replace

const contactModal      = document.getElementById('contactModal');
const contactModalClose = document.getElementById('contactModalClose');
const contactForm       = document.getElementById('contactForm');
const cmStatus          = document.getElementById('cmStatus');
const cmSubmit          = document.getElementById('cmSubmit');

function openContactModal() {
  contactModal.classList.add('open');
  document.body.classList.add('modal-open');
}
function closeContactModal() {
  contactModal.classList.remove('open');
  document.body.classList.remove('modal-open');
}

if (contactModalClose) contactModalClose.addEventListener('click', closeContactModal);
contactModal.addEventListener('click', e => {
  if (e.target === contactModal) closeContactModal();
});

// Form submission via EmailJS
contactForm.addEventListener('submit', async e => {
  e.preventDefault();
  const name    = document.getElementById('cmName').value.trim();
  const email   = document.getElementById('cmEmail').value.trim();
  const message = document.getElementById('cmMessage').value.trim();

  if (!name || !email || !message) {
    showCmStatus('Please fill in all fields.', 'error');
    return;
  }

  // Show loading state
  cmSubmit.querySelector('.cm-submit-text').hidden = true;
  cmSubmit.querySelector('.cm-submit-loading').hidden = false;
  cmSubmit.disabled = true;

  try {
    // Dynamically load EmailJS SDK if not already present
    if (!window.emailjs) {
      await loadScript('https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js');
      emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      from_name:  name,
      from_email: email,
      message:    message,
      to_email:   'ballescaian24@gmail.com',
    });

    showCmStatus('Message sent! I\'ll get back to you soon. 🎉', 'success');
    contactForm.reset();
  } catch (err) {
    console.error('EmailJS error:', err);
    showCmStatus('Something went wrong. Please try emailing me directly.', 'error');
  } finally {
    cmSubmit.querySelector('.cm-submit-text').hidden = false;
    cmSubmit.querySelector('.cm-submit-loading').hidden = true;
    cmSubmit.disabled = false;
  }
});

function showCmStatus(msg, type) {
  cmStatus.textContent = msg;
  cmStatus.className = 'cm-status cm-status--' + type;
  // Auto-clear success after 5s
  if (type === 'success') setTimeout(() => { cmStatus.textContent = ''; cmStatus.className = 'cm-status'; }, 5000);
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src; s.onload = resolve; s.onerror = reject;
    document.head.appendChild(s);
  });
}

// Also close contact modal on Escape (add to existing keydown listener)
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeContactModal();
}, true);

// ─────────────────────────────────────────────────────────────────────────────
// BOTTOM CONNECT SECTION BUTTON HANDLERS
// ─────────────────────────────────────────────────────────────────────────────
const contactEmailBtnBottom = document.getElementById('contactEmailBtnBottom');
const resumeBtnBottom = document.getElementById('resumeBtnBottom');
const contactMeBtn = document.getElementById('contactMeBtn');

// Scroll to connect section
if (contactMeBtn) {
  contactMeBtn.addEventListener('click', () => {
    const connectSection = document.getElementById('connect');
    if (connectSection) {
      connectSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

if (contactEmailBtnBottom) contactEmailBtnBottom.addEventListener('click', openContactModal);
if (resumeBtnBottom) resumeBtnBottom.addEventListener('click', openResume);
// ── Project Card Hover Image Cycler ──────────────────────────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  const slides = card.querySelectorAll('.php-slide');
  if (!slides.length) return;

  let timer = null;
  let current = 0;

  function showSlide(i) {
    slides.forEach(s => s.classList.remove('active'));
    slides[i].classList.add('active');
  }

  function startCycle() {
    current = 0;
    showSlide(current);
    timer = setInterval(() => {
      current = (current + 1) % slides.length;
      showSlide(current);
    }, 900);
  }

  function stopCycle() {
    clearInterval(timer);
    current = 0;
    showSlide(0);
  }

  card.addEventListener('mouseenter', startCycle);
  card.addEventListener('mouseleave', stopCycle);
});