/* ============================================================
   MICHEL GOMEZ — Portfolio JS
   ============================================================ */

'use strict';

/* ─── SCROLL PROGRESS BAR ─────────────────────────────────── */
(function () {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = pct + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* ─── ACTIVE NAV LINK ─────────────────────────────────────── */
(function () {
  const links   = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = [...links].map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  const activate = () => {
    let current = null;
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', activate, { passive: true });
  activate();
})();

/* ─── INTERSECTION OBSERVER — FADE UP ─────────────────────── */
(function () {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-up, .stagger').forEach(el => io.observe(el));
})();

/* ─── EXPERIENCE ACCORDION ────────────────────────────────── */
(function () {
  document.querySelectorAll('.exp-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.exp-item');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.exp-item.open').forEach(i => i.classList.remove('open'));

      // Toggle clicked
      if (!isOpen) item.classList.add('open');
    });
  });

  // Open first by default
  const first = document.querySelector('.exp-item');
  if (first) first.classList.add('open');
})();

/* ─── TYPEWRITER — TERMINAL ───────────────────────────────── */
(function () {
  const el = document.getElementById('terminal-output');
  if (!el) return;

  const lines = [
    { text: '$ whoami',                          cls: 'cmd', delay: 400 },
    { text: 'michel.gomez',                       cls: 'val', delay: 200 },
    { text: '$ cat role.txt',                    cls: 'cmd', delay: 400 },
    { text: 'infra-network → pentester',          cls: 'out', delay: 200 },
    { text: '$ nmap -sV target.local',           cls: 'cmd', delay: 600 },
    { text: 'PORT 22/tcp  open  ssh',             cls: 'out', delay: 150 },
    { text: 'PORT 80/tcp  open  http',            cls: 'out', delay: 150 },
    { text: '$ _',                               cls: 'cmd', delay: 300 },
  ];

  let i = 0;
  const next = () => {
    if (i >= lines.length) return;
    const { text, cls, delay } = lines[i++];
    const span = document.createElement('span');
    span.className = cls;
    span.textContent = text + '\n';
    el.appendChild(span);
    el.scrollTop = el.scrollHeight;
    setTimeout(next, delay + text.length * 22);
  };

  // Start after page load
  setTimeout(next, 900);
})();

/* ─── GLITCH EFFECT ON H1 ─────────────────────────────────── */
(function () {
  const hero = document.querySelector('.hero-name');
  if (!hero) return;

  const glitch = () => {
    hero.setAttribute('data-glitch', 'true');
    setTimeout(() => hero.removeAttribute('data-glitch'), 300);
  };

  setInterval(glitch, 4000);
})();

/* ─── SMOOTH ANCHOR SCROLL ────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ─── CURSOR GLOW (desktop only) ─────────────────────────── */
(function () {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,255,163,0.04) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.08s, top 0.08s;
  `;
  document.body.appendChild(glow);

  window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  }, { passive: true });
})();
