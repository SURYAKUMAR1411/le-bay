(() => {
  'use strict';

  /* ── Early lazy-video guard ───────────────────────────────────────────────
     Runs synchronously in <head> before any inline page script can call play()
     on an offscreen decorative video. Videos marked data-lazy-video stay silent
     (no network fetch) until motion-engine.js observes them near the viewport.
  ──────────────────────────────────────────────────────────────────────── */
  if (!window.__lbLazyVideoGuard) {
    window.__lbLazyVideoGuard = true;
    const nativePlay = HTMLMediaElement.prototype.play;
    window.__lbNativeMediaPlay = nativePlay;
    HTMLMediaElement.prototype.play = function () {
      if (this.dataset && this.dataset.lazyVideo !== undefined && this.dataset.lazyReady !== '1') {
        return Promise.resolve();
      }
      return nativePlay.apply(this, arguments);
    };
  }

  const STORAGE_KEY = 'lebay-theme';
  const root = document.documentElement;
  const inIframe = window.self !== window.top;
  if (inIframe) root.classList.add('is-in-iframe');

  function readInitialTheme() {
    const params = new URLSearchParams(window.location.search);
    const paramTheme = params.get('theme');
    if (paramTheme === 'night' || paramTheme === 'day') return paramTheme;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'night' || saved === 'day') return saved;
    } catch {}
    return 'day';
  }

  function currentTheme() {
    return root.getAttribute('data-theme') === 'night' ? 'night' : 'day';
  }

  function updateRopeUi(theme) {
    const btn = document.getElementById('lb-rope-btn');
    const hint = document.getElementById('lb-rope-hint');
    if (!btn) return;
    const isNight = theme === 'night';
    btn.setAttribute('aria-pressed', String(isNight));
    btn.setAttribute('aria-label', isNight ? 'Pull rope to switch to Day view' : 'Pull rope to switch to Night view');
    if (hint) hint.textContent = isNight ? 'PULL FOR DAY' : 'PULL FOR NIGHT';
  }

  function syncLanternsForTheme(theme) {
    const lanterns = document.querySelectorAll('.lantern-fixture');
    const isNight = theme === 'night';
    lanterns.forEach(btn => {
      const hint = btn.querySelector('.lantern-hint');
      if (isNight) {
        // Automatically glow every lantern when entering Night session
        btn.classList.remove('is-extinguished');
        btn.classList.add('is-glowing');
        btn.setAttribute('aria-pressed', 'true');
        if (hint) {
          hint.textContent = 'TAP TO OFF';
          btn.classList.remove('has-interacted');
        }
      } else {
        // Return cleanly to default Day state
        btn.classList.remove('is-extinguished');
        btn.classList.remove('is-glowing');
        btn.setAttribute('aria-pressed', 'false');
        if (hint) {
          hint.textContent = 'TAP TO GLOW';
          btn.classList.remove('has-interacted');
        }
      }
    });
    const galleryWrap = document.getElementById('rooms-gallery-wrap');
    if (galleryWrap) galleryWrap.classList.toggle('has-glowing-lantern', isNight);
  }

  function syncIframes(theme) {
    document.querySelectorAll('iframe').forEach(frame => {
      try {
        frame.contentWindow?.postMessage({ type: 'lebay-theme', theme }, '*');
      } catch {}
    });
  }

  function applyTheme(theme, { persist = true, notify = true, syncLanterns = true } = {}) {
    const next = theme === 'night' ? 'night' : 'day';
    root.setAttribute('data-theme', next);
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch {}
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', next === 'night' ? '#050a16' : '#06265c');
    updateRopeUi(next);
    if (syncLanterns) syncLanternsForTheme(next);
    syncIframes(next);
    if (notify) {
      window.dispatchEvent(new CustomEvent('lebay:themechange', { detail: { theme: next } }));
    }
  }

  // Apply saved theme immediately to avoid any flash
  applyTheme(readInitialTheme(), { persist: false, notify: false, syncLanterns: false });

  function buildCloudSweep() {
    let el = document.getElementById('lb-cloud-sweep');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'lb-cloud-sweep';
    el.className = 'lb-cloud-sweep';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `
      <video src="/assets/clouds/drifting-clouds.webm" muted loop playsinline preload="auto"></video>
      <div class="lb-cloud-sweep-label">
        <div>
          <small id="lb-sweep-kicker">MOONRISE AT LE BAY</small>
          <span id="lb-sweep-title">Night View</span>
        </div>
      </div>
    `;
    document.body.appendChild(el);
    return el;
  }

  let switching = false;
  function triggerThemeSwitch(targetTheme) {
    if (switching) return;
    const next = targetTheme || (currentTheme() === 'night' ? 'day' : 'night');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctrl = document.getElementById('lb-rope-control');
    const btn = document.getElementById('lb-rope-btn');
    if (ctrl) ctrl.classList.add('has-pulled');
    if (btn) {
      btn.classList.remove('is-snapping');
      void btn.offsetWidth;
      btn.classList.add('is-snapping');
    }

    if (reduced) {
      applyTheme(next);
      return;
    }

    switching = true;
    const sweep = buildCloudSweep();
    const video = sweep.querySelector('video');
    const kicker = sweep.querySelector('#lb-sweep-kicker');
    const title = sweep.querySelector('#lb-sweep-title');
    if (next === 'night') {
      sweep.classList.remove('is-to-day');
      if (kicker) kicker.textContent = 'PURNAMI MOONRISE';
      if (title) title.textContent = 'Night View';
    } else {
      sweep.classList.add('is-to-day');
      if (kicker) kicker.textContent = 'MORNING HORIZON';
      if (title) title.textContent = 'Day View';
    }
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
    sweep.classList.add('is-active');

    window.setTimeout(() => {
      applyTheme(next);
    }, 460);

    window.setTimeout(() => {
      sweep.classList.remove('is-active');
      window.setTimeout(() => {
        if (video) video.pause();
        switching = false;
      }, 540);
    }, 920);
  }

  function injectRope() {
    if (inIframe || document.getElementById('lb-rope-control')) return;
    const wrap = document.createElement('div');
    wrap.id = 'lb-rope-control';
    wrap.className = 'lb-rope-control';
    wrap.innerHTML = `
      <div class="lb-rope-mount" aria-hidden="true"></div>
      <button type="button" id="lb-rope-btn" class="lb-rope-btn" aria-pressed="false" aria-label="Pull rope to switch to Night view">
        <span class="lb-rope-cord" id="lb-rope-cord" aria-hidden="true"></span>
        <span class="lb-rope-collar" aria-hidden="true"></span>
        <span class="lb-rope-handle" aria-hidden="true">
          <svg class="lb-icon-moon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.8 6.8 0 0 0 9.8 9.8Z"/>
          </svg>
          <svg class="lb-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="12" r="4.5" fill="currentColor" stroke="none"/>
            <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>
          </svg>
        </span>
        <span class="lb-rope-tassel" aria-hidden="true">
          <span class="lb-rope-knot"></span>
          <span class="lb-rope-fringe"></span>
        </span>
      </button>
      <span class="lb-rope-hint" id="lb-rope-hint" aria-hidden="true">PULL FOR NIGHT</span>
    `;
    document.body.appendChild(wrap);

    const btn = document.getElementById('lb-rope-btn');
    const cord = document.getElementById('lb-rope-cord');
    const baseHeight = () => Math.max(60, Math.min(102, Math.round(window.innerHeight * 0.1)));

    let startY = 0;
    let dragging = false;
    let pulled = false;
    let dragDist = 0;
    let moved = false;

    btn.addEventListener('pointerdown', e => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      pulled = false;
      moved = false;
      dragDist = 0;
      startY = e.clientY;
      btn.classList.add('is-dragging');
      btn.classList.remove('is-snapping');
      try { btn.setPointerCapture(e.pointerId); } catch {}
    });

    btn.addEventListener('pointermove', e => {
      if (!dragging) return;
      const dy = Math.max(0, Math.min(96, e.clientY - startY));
      dragDist = dy;
      if (dy > 6) moved = true;
      cord.style.height = `${baseHeight() + dy}px`;
      if (!pulled && dy >= 42) {
        pulled = true;
        triggerThemeSwitch();
      }
    });

    function release(e) {
      if (!dragging) return;
      dragging = false;
      btn.classList.remove('is-dragging');
      cord.style.height = '';
      if (!moved && !pulled && e.type !== 'pointercancel') {
        triggerThemeSwitch();
      } else if (moved && !pulled && dragDist >= 26) {
        triggerThemeSwitch();
      }
    }

    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);

    btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerThemeSwitch();
      }
    });

    updateRopeUi(currentTheme());
  }

  // Keep lantern clicks consistent with Night auto-glow + tap-to-off
  function wireLanternOverrides() {
    document.addEventListener('click', e => {
      const btn = e.target.closest?.('.lantern-fixture');
      if (!btn) return;
      const isNight = currentTheme() === 'night';
      // Stop rooms.js from fighting our state in Night mode, handle cleanly in one place
      if (isNight) {
        e.stopImmediatePropagation();
        const isOff = btn.classList.toggle('is-extinguished');
        const glowing = !isOff;
        btn.classList.toggle('is-glowing', glowing);
        btn.setAttribute('aria-pressed', String(glowing));
        btn.classList.add('has-interacted');
        const hint = btn.querySelector('.lantern-hint');
        if (hint) hint.textContent = glowing ? 'TAP TO OFF' : 'TAP TO ON';
        btn.classList.remove('is-swaying');
        void btn.offsetWidth;
        btn.classList.add('is-swaying');
        const galleryWrap = document.getElementById('rooms-gallery-wrap');
        if (galleryWrap) {
          const anyLit = Array.from(galleryWrap.querySelectorAll('.lantern-fixture'))
            .some(l => l.classList.contains('is-glowing') && !l.classList.contains('is-extinguished'));
          galleryWrap.classList.toggle('has-glowing-lantern', anyLit);
        }
      }
    }, true);
  }

  // Sync theme changes from parent window (inside iframe) or other tabs
  window.addEventListener('message', e => {
    if (e.data?.type === 'lebay-theme' && (e.data.theme === 'night' || e.data.theme === 'day')) {
      applyTheme(e.data.theme, { persist: false, notify: true, syncLanterns: true });
    }
  });

  window.addEventListener('storage', e => {
    if (e.key === STORAGE_KEY && (e.newValue === 'night' || e.newValue === 'day')) {
      applyTheme(e.newValue, { persist: false, notify: true, syncLanterns: true });
    }
  });

  // Expose tiny public helper
  window.LeBayTheme = {
    get: currentTheme,
    set: t => applyTheme(t),
    toggle: () => triggerThemeSwitch()
  };

  wireLanternOverrides();

  function init() {
    injectRope();
    syncLanternsForTheme(currentTheme());
    // Sync any lazy-loaded iframes once they finish loading
    document.querySelectorAll('iframe').forEach(frame => {
      frame.addEventListener('load', () => syncIframes(currentTheme()));
    });
    // Notify listeners once DOM is ready so hero/gate scenes sync immediately
    window.dispatchEvent(new CustomEvent('lebay:themechange', { detail: { theme: currentTheme() } }));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
