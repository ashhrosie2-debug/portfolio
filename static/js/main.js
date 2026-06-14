// ── PARTICLES ────────────────────────────────────────────────────────────────
(function spawnParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const left  = Math.random() * 100;
    const delay = Math.random() * 12;
    const dur   = 6 + Math.random() * 10;
    const drift = (Math.random() - 0.5) * 120;
    p.style.cssText = `
      left: ${left}%;
      bottom: -4px;
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
      --drift: ${drift}px;
      width: ${1 + Math.random() * 2}px;
      height: ${1 + Math.random() * 2}px;
      background: ${Math.random() > 0.5 ? '#c9a84c' : '#7c3aed'};
    `;
    container.appendChild(p);
  }
})();

// ── SCROLL REVEAL ─────────────────────────────────────────────────────────────
const revealEls = document.querySelectorAll(
  '.about-grid, .skills-grid, .projects-grid, .contact-inner, .about-stats, .about-card'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── NAV ACTIVE ────────────────────────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? '#c9a84c' : '';
  });
});

// ── CONTACT FORM ──────────────────────────────────────────────────────────────
async function sendMessage() {
  const name    = document.getElementById('c-name').value.trim();
  const email   = document.getElementById('c-email').value.trim();
  const message = document.getElementById('c-msg').value.trim();
  const status  = document.getElementById('formStatus');
  const btn     = document.getElementById('submitBtn');

  if (!name || !email || !message) {
    status.textContent = '// All fields are required';
    status.className = 'form-status err';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'SENDING...';
  status.textContent = '';
  status.className = 'form-status';

  try {
    const res = await fetch('/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    });
    const data = await res.json();
    if (data.ok) {
      status.textContent = '// Message sent successfully!';
      status.className = 'form-status ok';
      document.getElementById('c-name').value = '';
      document.getElementById('c-email').value = '';
      document.getElementById('c-msg').value = '';
    } else {
      status.textContent = '// Error: ' + (data.error || 'Could not send');
      status.className = 'form-status err';
    }
  } catch {
    status.textContent = '// Network error. Try emailing directly.';
    status.className = 'form-status err';
  } finally {
    btn.disabled = false;
    btn.textContent = 'SEND MESSAGE';
  }
}
