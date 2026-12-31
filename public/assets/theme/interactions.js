(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const inIframe = window.self !== window.top;

  /* 1. Top Scroll Progress Hairline (skip if page already has .scroll-progress) */
  function initProgressBar() {
    if (inIframe || document.querySelector('.scroll-progress')) return;
    const bar = document.createElement('div');
    bar.className = 'lb-progress-bar';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    update();
  }

  /* 2. Skeleton image fade-in transitions */
  function initSkeletonImages() {
    const imgs = document.querySelectorAll('.room-band-media img, .photo-tile img, .strip-card img');
    imgs.forEach(img => {
      const parent = img.parentElement;
      if (img.complete && img.naturalWidth > 0) return;
      img.setAttribute('data-lb-fade', '');
      if (parent) parent.classList.add('lb-skeleton');
      const done = () => {
        img.classList.add('is-loaded');
        if (parent) parent.classList.remove('lb-skeleton');
      };
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  }

  /* 3. Subtle Mouse Spotlight on desktop hero & dark sections */
  function initSpotlight() {
    if (!finePointer || reduced) return;
    document.querySelectorAll('#facilities-section, .rooms-gallery-wrap, .room-band--dark, .values-section').forEach(el => {
      el.classList.add('lb-spotlight-host');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--spot-x', `${((e.clientX - r.left) / Math.max(1, r.width) * 100).toFixed(1)}%`);
        el.style.setProperty('--spot-y', `${((e.clientY - r.top) / Math.max(1, r.height) * 100).toFixed(1)}%`);
      }, { passive: true });
    });
  }

  /* 4. Subtle Magnetic Desktop CTAs */
  function initMagnetic() {
    if (!finePointer || reduced) return;
    document.querySelectorAll('.gate-cta-primary, .rooms-cta-btn, .wc-btn').forEach(btn => {
      if (btn.classList.contains('rooms-cta-btn')) return; // uses translateX(-50%)
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* 5. Particle Feedback helper (called on lantern glow, add-to-enquiry, save, booking submit) */
  function burst(x, y, count = 8) {
    if (reduced) return;
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = 'lb-spark';
      sp.style.left = `${x}px`;
      sp.style.top = `${y}px`;
      document.body.appendChild(sp);
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 26 + Math.random() * 34;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 10;
      const anim = sp.animate([
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px)) scale(0.15)`, opacity: 0 }
      ], { duration: 620 + Math.random() * 200, easing: 'cubic-bezier(.19,1,.22,1)' });
      anim.onfinish = () => sp.remove();
    }
  }

  /* 6. Animated Undo Toast helper */
  let undoTimer = 0;
  function showUndo(message, onUndo) {
    let el = document.getElementById('lb-undo-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'lb-undo-toast';
      el.className = 'lb-undo-toast';
      el.innerHTML = `<span id="lb-undo-msg"></span><button type="button" id="lb-undo-btn">UNDO</button>`;
      document.body.appendChild(el);
    }
    el.querySelector('#lb-undo-msg').textContent = message;
    const btn = el.querySelector('#lb-undo-btn');
    btn.onclick = () => {
      el.classList.remove('is-open');
      clearTimeout(undoTimer);
      if (typeof onUndo === 'function') onUndo();
    };
    el.classList.add('is-open');
    clearTimeout(undoTimer);
    undoTimer = setTimeout(() => el.classList.remove('is-open'), 4200);
  }

  /* 7. Number Counters for elements with [data-count-to] */
  function initCounters() {
    const els = document.querySelectorAll('[data-count-to]');
    if (!els.length || reduced) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        obs.unobserve(en.target);
        const el = en.target;
        const target = Number(el.dataset.countTo || 0);
        const start = performance.now();
        const dur = 900;
        const step = now => {
          const p = Math.min(1, (now - start) / dur);
          const e = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(target * e));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    els.forEach(el => obs.observe(el));
  }

  /* 8. Floating one-click WhatsApp booking shortcut */
  function initWhatsApp() {
    if (inIframe || document.querySelector('.lb-whatsapp-fab')) return;
    const message = 'Hello Le Bay Beach Resort, I would like to book a stay. Please share availability and rates.';
    const link = document.createElement('a');
    link.className = 'lb-whatsapp-fab';
    link.href = `https://wa.me/917397773705?text=${encodeURIComponent(message)}`;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', 'Book on WhatsApp');
    link.innerHTML = `
      <svg viewBox="0 0 175.216 175.552" aria-hidden="true">
        <path fill="#fff" d="m12.966 161.238 10.439-38.114a73.42 73.42 0 0 1-9.821-36.772c.017-40.556 33.021-73.55 73.578-73.55 19.681.01 38.154 7.669 52.047 21.572s21.537 32.383 21.53 52.037c-.018 40.553-33.027 73.553-73.578 73.553h-.032c-12.313-.005-24.412-3.094-35.159-8.954z"/>
        <path fill="#25d366" d="M87.184 25.227c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535l1.455 2.313-6.179 22.558 23.146-6.069 2.235 1.324c9.387 5.571 20.15 8.517 31.126 8.523h.023c33.707 0 61.14-27.426 61.153-61.135a60.75 60.75 0 0 0-17.895-43.251 60.75 60.75 0 0 0-43.235-17.928z"/>
        <path fill="#fff" fill-rule="evenodd" d="M68.772 55.603c-1.378-3.061-2.828-3.123-4.137-3.176l-3.524-.043c-1.226 0-3.218.46-4.902 2.3s-6.435 6.287-6.435 15.332 6.588 17.785 7.506 19.013 12.718 20.381 31.405 27.75c15.529 6.124 18.689 4.906 22.061 4.6s10.877-4.447 12.408-8.74 1.532-7.971 1.073-8.74-1.685-1.226-3.525-2.146-10.877-5.367-12.562-5.981-2.91-.919-4.137.921-4.746 5.979-5.819 7.206-2.144 1.381-3.984.462-7.76-2.861-14.784-9.124c-5.465-4.873-9.154-10.891-10.228-12.73s-.114-2.835.808-3.751c.825-.824 1.838-2.147 2.759-3.22s1.224-1.84 1.836-3.065.307-2.301-.153-3.22-4.032-10.011-5.666-13.647"/>
      </svg>
    `;
    document.body.appendChild(link);
  }

  /* 8. Floating Contextual Quick Toolbar on index.html (after gate scroll) */
  function initFloatBar() {
    if (inIframe || !document.getElementById('rooms-section')) return;
    const bar = document.createElement('nav');
    bar.className = 'lb-float-bar';
    bar.setAttribute('aria-label', 'Quick section navigation');
    bar.innerHTML = `
      <a href="#gate">GATE</a>
      <a href="#rooms-section">ROOMS</a>
      <a href="#facilities-section">FACILITIES</a>
      <a href="#amenities-section">AMENITIES</a>
      <a href="experiences.html">POOL</a>
    `;
    document.body.appendChild(bar);

    const sections = [
      ['#rooms-section', bar.children[1]],
      ['#facilities-section', bar.children[2]],
      ['#amenities-section', bar.children[3]],
    ].map(([sel, link]) => [document.querySelector(sel), link]);

    const footer = document.querySelector('.rooms-footer');
    let raf = 0;
    const sync = () => {
      raf = 0;
      const roomsTop = sections[0][0]?.getBoundingClientRect().top ?? 9999;
      const footerTop = footer?.getBoundingClientRect().top ?? 9999;
      const show = roomsTop < window.innerHeight * 0.45 && footerTop > window.innerHeight * 0.85;
      bar.classList.toggle('is-visible', show);
      document.body.classList.toggle('lb-floatbar-visible', show);
      sections.forEach(([sec, link]) => {
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        link.classList.toggle('is-active', r.top <= window.innerHeight * 0.4 && r.bottom >= window.innerHeight * 0.35);
      });
    };
    window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(sync); }, { passive: true });
    sync();
  }

  /* Hook subtle brass spark feedback onto key clicks */
  document.addEventListener('click', e => {
    const target = e.target.closest?.('.lantern-fixture, .fac-back-add, .room-book-submit, #pSave');
    if (target) burst(e.clientX, e.clientY, 7);
  }, { passive: true });

  /* Expose tiny API */
  window.LeBayUI = { burst, showUndo };

  function init() {
    initProgressBar();
    initSkeletonImages();
    initSpotlight();
    initMagnetic();
    initCounters();
    initWhatsApp();
    initFloatBar();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
