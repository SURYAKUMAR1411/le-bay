(() => {
  'use strict';

  // Prevent duplicate initialization across scripts or soft reloads
  if (window.__lebayMotionInit) return;
  window.__lebayMotionInit = true;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const inIframe = window.self !== window.top;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';

  if (hasGSAP) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.config({ ignoreMobileResize: true });
  }

  let lenis = null;

  /* ── 1. Lenis Smooth Scrolling (top-level pages only, respects reduced-motion) ── */
  if (hasLenis && !inIframe && !reduced) {
    lenis = new window.Lenis({
      duration: 1.28,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.82,
      touchMultiplier: 1,
      syncTouch: false, // keep native buttery momentum on touch devices
      autoResize: true,
      prevent: node => {
        if (!node || !node.closest) return false;
        return Boolean(node.closest('[data-lenis-prevent], dialog[open], .fac-drawer.is-open'));
      }
    });

    window.lebayLenis = lenis;

    if (hasGSAP) {
      // Exact official Lenis <-> GSAP ScrollTrigger synchronization
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add(time => {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = time => {
        lenis.raf(time);
        window.requestAnimationFrame(raf);
      };
      window.requestAnimationFrame(raf);
    }

    // Intercept same-page anchor links smoothly (leaving #gate to index.html's dedicated handler)
    document.addEventListener('click', e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#' || hash === '#gate') return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: 0, duration: 1.35 });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', hash);
      }
    });

    // Pause background Lenis scroll while native <dialog> modals are open
    if ('MutationObserver' in window) {
      const syncDialogs = () => {
        const anyOpen = Boolean(document.querySelector('dialog[open]'));
        if (anyOpen) lenis.stop();
        else lenis.start();
      };
      const dialogObserver = new MutationObserver(syncDialogs);
      const attachDialogs = () => {
        document.querySelectorAll('dialog').forEach(d => {
          dialogObserver.observe(d, { attributes: true, attributeFilter: ['open'] });
        });
      };
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', attachDialogs, { once: true });
      } else {
        attachDialogs();
      }
    }
  }

  /* ── 2. Lightweight GSAP Micro-Interactions (non-conflicting) ── */
  function initMicroTransitions() {
    if (!hasGSAP || reduced) return;
    const gsap = window.gsap;

    // Crisp entrance when Room Detail dialog opens
    const roomDialog = document.getElementById('room-detail-dialog');
    if (roomDialog && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => {
        if (!roomDialog.hasAttribute('open')) return;
        const inner = roomDialog.firstElementChild || roomDialog;
        gsap.fromTo(
          inner,
          { opacity: 0, y: 18, scale: 0.985 },
          { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      });
      mo.observe(roomDialog, { attributes: true, attributeFilter: ['open'] });
    }

    // Subtle boutique brass shimmer sweep & fresh GSAP hero replay on EVERY visit
    // to internal subpages (explicitly skips index.html so sunrise/moonrise/gate stay untouched!)
    const isHome = Boolean(document.getElementById('sunrise-track'));
    function playSubpageEntryMotion(isRepeatVisit = false) {
      if (isHome || inIframe) return;
      const prev = document.querySelector('.lb-page-sheen');
      if (prev) prev.remove();
      const sheen = document.createElement('div');
      sheen.className = 'lb-page-sheen';
      sheen.setAttribute('aria-hidden', 'true');
      document.body.appendChild(sheen);
      gsap.fromTo(
        sheen,
        { scaleX: 1, opacity: 0.94, transformOrigin: 'right center' },
        {
          scaleX: 0,
          opacity: 0,
          duration: 0.85,
          ease: 'expo.out',
          onComplete: () => sheen.remove()
        }
      );

      // Replay crisp hero/brand GSAP settle every time the user revisits via Back/Forward
      if (isRepeatVisit) {
        const heroEls = document.querySelectorAll('.about-hero .hero-copy, .exp-hero .hero-copy');
        if (heroEls.length) {
          gsap.fromTo(
            heroEls,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.78, stagger: 0.08, ease: 'expo.out', clearProps: 'transform,opacity' }
          );
        }
        // Reset and replay scroll-triggered section choreography cleanly
        if (window.ScrollTrigger) {
          window.ScrollTrigger.getAll().forEach(st => {
            if (st.animation && typeof st.animation.restart === 'function' && st.progress === 0) {
              st.animation.pause(0);
            }
          });
          window.ScrollTrigger.refresh(true);
        }
      }
    }

    playSubpageEntryMotion(false);
    window.addEventListener('pageshow', event => {
      if (event.persisted) playSubpageEntryMotion(true);
    });

    // Crisp entrance when Lightbox opens on experiences.html
    const lightbox = document.getElementById('lightbox');
    if (lightbox && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => {
        if (!lightbox.hasAttribute('open')) return;
        const img = lightbox.querySelector('img');
        if (!img) return;
        gsap.fromTo(
          img,
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.42, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      });
      mo.observe(lightbox, { attributes: true, attributeFilter: ['open'] });
    }
  }

  /* ── 3. Debounced ScrollTrigger Refresh on Load / Fonts / Theme / Resize ── */
  let refreshTimer = 0;
  function refreshMotion() {
    if (lenis) lenis.resize();
    if (!hasGSAP) return;
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => {
      window.ScrollTrigger.refresh();
    }, 120);
  }

  window.LeBayMotion = {
    lenis,
    reduced,
    inIframe,
    hasGSAP,
    refresh: refreshMotion,
    scrollTo(target, opts = {}) {
      if (lenis && !reduced) {
        lenis.scrollTo(target, opts);
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: opts.immediate || reduced ? 'auto' : 'smooth' });
      } else if (target && target.scrollIntoView) {
        target.scrollIntoView({ behavior: opts.immediate || reduced ? 'auto' : 'smooth' });
      }
    }
  };

  window.addEventListener('load', refreshMotion, { passive: true });
  window.addEventListener('lebay:themechange', refreshMotion, { passive: true });
  window.addEventListener('pageshow', refreshMotion, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshMotion).catch(() => {});
  }

  /* ── 4. Global Zero-Sound & Zero-Latency Video Guard ── */
  function lockSilentVideo(v) {
    if (!v || v.dataset.lbSilentLock) return;
    v.dataset.lbSilentLock = '1';
    v.muted = true;
    v.defaultMuted = true;
    v.volume = 0;
    v.setAttribute('muted', '');
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    // Keep playback smooth without forcing every decorative/background video to
    // download in full on page load (which hurts first-load speed).
    if (!v.getAttribute('preload')) {
      v.preload = 'metadata';
      v.setAttribute('preload', 'metadata');
    }
    v.addEventListener('volumechange', () => {
      if (!v.muted || v.volume !== 0) {
        v.muted = true;
        v.volume = 0;
      }
    });
  }

  function initSilentVideoGuard() {
    document.querySelectorAll('video').forEach(lockSilentVideo);
    if ('MutationObserver' in window) {
      const vo = new MutationObserver(muts => {
        muts.forEach(m => {
          m.addedNodes.forEach(node => {
            if (!node || node.nodeType !== 1) return;
            if (node.tagName === 'VIDEO') lockSilentVideo(node);
            else if (node.querySelectorAll) node.querySelectorAll('video').forEach(lockSilentVideo);
          });
        });
      });
      vo.observe(document.documentElement, { childList: true, subtree: true });
    }
  }
  initSilentVideoGuard();

  /* ── 5. Just-in-time decorative video loading ─────────────────────────────
     Offscreen ambient videos marked data-lazy-video never fetch until the user
     approaches them, cutting initial page weight by many megabytes while keeping
     playback seamless when scrolled into view.
  ──────────────────────────────────────────────────────────────────────── */
  function initLazyVideos() {
    const vids = Array.from(document.querySelectorAll('video[data-lazy-video]'));
    if (!vids.length) return;
    const nativePlay = window.__lbNativeMediaPlay || HTMLMediaElement.prototype.play;
    const activate = v => {
      if (v.dataset.lazyReady === '1') return;
      v.dataset.lazyReady = '1';
      v.preload = 'auto';
      if (!reduced) nativePlay.call(v).catch(() => {});
    };

    if (!('IntersectionObserver' in window)) {
      vids.forEach(activate);
      return;
    }

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const v = entry.target;
        if (entry.isIntersecting) {
          activate(v);
        } else if (v.dataset.lazyReady === '1' && !v.paused && v.dataset.lazyKeepPlaying !== '1') {
          v.pause();
        }
      });
    }, { rootMargin: '600px 0px', threshold: 0 });

    vids.forEach(v => {
      v.preload = 'none';
      io.observe(v);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initMicroTransitions();
      initLazyVideos();
    }, { once: true });
  } else {
    initMicroTransitions();
    initLazyVideos();
  }
})();
