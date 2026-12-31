/* ═══════════════════════════════════════════════════════════════════════
   LE BAY BEACH RESORT — Additive Premium Motion Layer
   Lenis smooth scroll + GSAP + ScrollTrigger cinematic choreography.
   Layered on top of the existing site: no layout, colour, copy or
   structural changes. Honours prefers-reduced-motion and scroll-motion.js.
   ═══════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  if (window.__lebayPremiumMotionInit) return;
  window.__lebayPremiumMotionInit = true;

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = Boolean(!reduced && gsap && ScrollTrigger);

  window.LeBayPremium = { active: false, hasGSAP };
  if (!hasGSAP) return;

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  window.LeBayPremium.active = true;

  const q = (sel, root = document) => root.querySelector(sel);
  const qa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  // Accept a selector string, a single Element, an array, or a NodeList so callers
  // can pass q(...) results without throwing a querySelectorAll SyntaxError.
  const toEls = input => {
    if (!input) return [];
    if (typeof input === 'string') return qa(input);
    if (Array.isArray(input)) return input.flatMap(toEls);
    if (input.nodeType === 1) return [input];
    if (typeof input.length === 'number') return Array.from(input).flatMap(toEls);
    return [];
  };
  const docEl = document.documentElement;

  /* ── Helpers ─────────────────────────────────────────────────────────── */

  function reveal(elements, trigger, {
    y = 24,
    x = 0,
    opacity = 0,
    scale = 1,
    duration = 0.85,
    stagger = 0.07,
    ease = 'expo.out',
    start = 'top 88%',
    delay = 0
  } = {}) {
    const els = toEls(elements);
    if (!els.length || !trigger) return null;
    return gsap.fromTo(
      els,
      { y, x, opacity, scale },
      {
        y: 0,
        x: 0,
        opacity: 1,
        scale: 1,
        duration,
        stagger,
        ease,
        delay,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger,
          start,
          toggleActions: 'play none none reverse',
          invalidateOnRefresh: true
        }
      }
    );
  }

  function maskRise(elements, trigger, { start = 'top 88%', duration = 1.05, delay = 0 } = {}) {
    const els = toEls(elements);
    if (!els.length || !trigger) return null;
    return gsap.fromTo(
      els,
      { yPercent: 98, opacity: 0, skewY: 2 },
      {
        yPercent: 0,
        opacity: 1,
        skewY: 0,
        duration,
        delay,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' }
      }
    );
  }

  /* Split a masked heading into word spans (identical text, accessible label preserved) */
  function splitHeadingWords(heading) {
    if (!heading || heading.dataset.pmSplit === 'words') return qa('.pm-hw', heading);
    const inner = q('.mask-line > span', heading) || heading;
    const text = inner.textContent.trim();
    if (!text) return [];
    heading.setAttribute('aria-label', text);
    inner.dataset.pmSplit = 'words';
    inner.innerHTML = text.split(/\s+/).map(word =>
      `<span class="pm-hw" aria-hidden="true">${word}</span>`
    ).join(' ');
    return qa('.pm-hw', inner);
  }

  function drawRule(elements, trigger, { start = 'top 88%' } = {}) {
    const els = toEls(elements);
    if (!els.length || !trigger) return null;
    return gsap.fromTo(
      els,
      { scaleX: 0, opacity: 0 },
      {
        scaleX: 1,
        opacity: 0.45,
        duration: 0.95,
        ease: 'expo.out',
        clearProps: 'transform',
        scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' }
      }
    );
  }

  /* Word-by-word illumination scrubbed smoothly by Lenis-driven ScrollTrigger */
  function illuminateWords(container, {
    start = 'top 86%',
    end = 'bottom 42%',
    dim = 0.2,
    scrub = 0.45
  } = {}) {
    if (!container) return;
    const spans = qa('.scroll-word', container);
    if (!spans.length) return;
    gsap.fromTo(
      spans,
      { opacity: dim },
      {
        opacity: 1,
        ease: 'none',
        stagger: { each: 0.045, from: 'start' },
        scrollTrigger: {
          trigger: container,
          start,
          end,
          scrub
        }
      }
    );
  }

  function scrubTransform(el, trigger, from, to, {
    start = 'top bottom',
    end = 'bottom top',
    scrub = 0.65
  } = {}) {
    if (!el || !trigger) return;
    gsap.fromTo(el, from, {
      ...to,
      ease: 'none',
      scrollTrigger: { trigger, start, end, scrub, invalidateOnRefresh: true }
    });
  }

  /* ── 1. Lenis scroll-velocity reactive polish ────────────────────────── */
  function initVelocityPolish() {
    const lenis = window.lebayLenis || window.LeBayMotion?.lenis;
    const update = velocity => {
      const v = Math.min(1, Math.abs(velocity || 0) / 24);
      docEl.style.setProperty('--pm-vel', v.toFixed(3));
    };

    if (lenis && typeof lenis.on === 'function') {
      lenis.on('scroll', ({ velocity }) => update(velocity));
      lenis.on('scroll:end', () => update(0));
    } else {
      let last = 0;
      let raf = 0;
      window.addEventListener('scroll', () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const now = window.scrollY;
          update((now - last) * 0.35);
          last = now;
          clearTimeout(update._t);
          update._t = setTimeout(() => update(0), 160);
        });
      }, { passive: true });
    }
  }

  /* ── 2. Shared scroll progress & bamboo drift for GSAP-owned pages ───── */
  function initGlobalScrollDrift() {
    const bar = q('.scroll-progress');
    if (bar) {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: docEl,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25
          }
        }
      );
    }

    const left = q('#bamboo-left');
    const right = q('#bamboo-right');
    const bambooTrigger = q('main') || docEl;
    if (left) {
      gsap.fromTo(
        left,
        { y: () => window.innerHeight * 0.02, rotation: -1.2 },
        {
          y: () => -window.innerHeight * 0.026,
          rotation: 1.4,
          ease: 'none',
          scrollTrigger: { trigger: bambooTrigger, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true }
        }
      );
    }
    if (right) {
      gsap.fromTo(
        right,
        { y: () => window.innerHeight * 0.024, rotation: 1.2 },
        {
          y: () => -window.innerHeight * 0.022,
          rotation: -1.4,
          ease: 'none',
          scrollTrigger: { trigger: bambooTrigger, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true }
        }
      );
    }
  }

  /* ── 3. Silk page-transition veil for internal HTML navigation ──────── */
  function initPageTransitions() {
    if (window.self !== window.top) return; // keep embedded amenities iframe untouched
    const veil = document.createElement('div');
    veil.className = 'pm-page-veil';
    veil.setAttribute('aria-hidden', 'true');
    veil.innerHTML = '<span class="pm-veil-mark">Le Bay</span>';
    document.body.appendChild(veil);

    let navigating = false;
    const dismiss = () => {
      if (!veil.classList.contains('is-active')) return;
      gsap.to(veil, {
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        overwrite: 'auto',
        onComplete() {
          veil.classList.remove('is-active');
          gsap.set(veil, { clearProps: 'transform,opacity' });
        }
      });
    };

    window.addEventListener('pageshow', dismiss);
    document.addEventListener('click', event => {
      if (navigating || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a[href]');
      if (!link) return;
      if (link.hasAttribute('data-cloud-link') || link.hasAttribute('download') ||
          link.target === '_blank' || link.closest('[data-lenis-prevent]')) return;

      let url;
      try { url = new URL(link.href, window.location.href); } catch { return; }
      if (url.origin !== window.location.origin) return;
      if (!/\.html?$/i.test(url.pathname)) return;
      if (url.pathname === window.location.pathname) return;

      event.preventDefault();
      navigating = true;
      veil.classList.add('is-active');
      gsap.killTweensOf(veil);
      gsap.fromTo(
        veil,
        { opacity: 0, scale: 1.045 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: 'power3.inOut',
          onComplete() { window.location.assign(url.href); }
        }
      );
    });
  }

  /* ── 4. ABOUT — reconstructed editorial motion for About / Vision / Mission */
  function initAboutGSAP() {
    if (!q('.about-hero')) return;

    docEl.classList.add('pm-gsap-native');

    const hero = q('.about-hero');
    const heroBg = q('.hero-bg', hero);
    const heroCopy = q('.hero-copy', hero);
    const heroScroll = q('.hero-scroll', hero);

    // Hero intro settle + cinematic parallax exit
    if (heroBg) {
      gsap.fromTo(heroBg, { scale: 1.07 }, { scale: 1, duration: 1.6, ease: 'expo.out' });
      gsap.fromTo(
        heroBg,
        { y: 0 },
        {
          y: () => window.innerHeight * 0.14,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true }
        }
      );
    }
    if (heroCopy) {
      gsap.fromTo(
        heroCopy,
        { y: 0, scale: 1, opacity: 1 },
        {
          y: () => -window.innerHeight * 0.14,
          scale: 0.94,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.45, invalidateOnRefresh: true }
        }
      );
    }
    if (heroScroll) {
      gsap.to(heroScroll, {
        y: 22,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: '32% top', scrub: true }
      });
    }

    // Story section (#about) — cohesive editorial entrance & gentle exit
    const story = q('.story-section');
    if (story) {
      const watermark = q('.story-watermark', story);
      if (watermark) {
        gsap.fromTo(
          watermark,
          { xPercent: -56, yPercent: -44 },
          {
            xPercent: -44,
            yPercent: -56,
            ease: 'none',
            scrollTrigger: { trigger: story, start: 'top bottom', end: 'bottom top', scrub: 0.8 }
          }
        );
      }

      const kicker = q('.section-kicker', story);
      const rule = q('.section-rule', story);
      const headingWords = splitHeadingWords(q('h2', story));
      const storyCopy = q('.story-copy', story);
      const paragraphs = storyCopy ? qa('p', storyCopy) : [];

      const storyTl = gsap.timeline({
        scrollTrigger: { trigger: story, start: 'top 84%', toggleActions: 'play none none reverse' }
      });
      if (kicker) {
        storyTl.fromTo(kicker, { y: 18, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: 'expo.out', clearProps: 'transform,opacity'
        }, 0);
      }
      if (rule) {
        storyTl.fromTo(rule, { scaleX: 0, opacity: 0 }, {
          scaleX: 1, opacity: 0.45, duration: 0.95, ease: 'expo.out', clearProps: 'transform'
        }, 0.06);
      }
      if (headingWords.length) {
        storyTl.fromTo(headingWords, { yPercent: 110, opacity: 0, filter: 'blur(6px)' }, {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.08,
          stagger: 0.11,
          ease: 'expo.out',
          clearProps: 'transform,filter,opacity'
        }, 0.1);
      }
      if (paragraphs.length) {
        storyTl.fromTo(paragraphs, { y: 16, opacity: 0.55 }, {
          y: 0, opacity: 1, duration: 0.95, stagger: 0.14, ease: 'power3.out', clearProps: 'transform,opacity'
        }, 0.24);
      }

      illuminateWords(storyCopy, { start: 'top 84%', end: 'bottom 40%', scrub: 0.5 });

      const storyInner = q('.story-inner', story);
      if (storyInner) {
        gsap.fromTo(
          storyInner,
          { y: 0, opacity: 1 },
          {
            y: -28,
            opacity: 0.72,
            ease: 'none',
            scrollTrigger: { trigger: story, start: 'bottom 85%', end: 'bottom 4%', scrub: 0.6 }
          }
        );
      }
    }

    // Vision & Mission split cards — staggered editorial reveals + atmospheric glow
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    qa('.value-card').forEach((card, index) => {
      const isVision = card.classList.contains('value-card--vision');
      const sign = isVision ? -1 : 1;
      const watermark = q('.value-watermark', card);
      const content = q('.value-content', card);
      const kicker = q('.section-kicker', card);
      const rule = q('.section-rule', card);
      const headingWords = splitHeadingWords(q('h2', card));
      const copy = q('.scroll-copy', card);

      if (watermark) {
        scrubTransform(
          watermark,
          card,
          { yPercent: isVision ? 9 : -7 },
          { yPercent: isVision ? -9 : 10 },
          { scrub: 0.8 }
        );
        if (finePointer) {
          card.addEventListener('pointerenter', () => {
            gsap.to(watermark, { x: -sign * 8, y: -4, duration: 1.1, ease: 'power3.out', overwrite: 'auto' });
          });
          card.addEventListener('pointerleave', () => {
            gsap.to(watermark, { x: 0, y: 0, duration: 1.2, ease: 'power3.out', overwrite: 'auto' });
          });
        }
      }

      const cardTl = gsap.timeline({
        delay: index ? 0.12 : 0,
        scrollTrigger: { trigger: card, start: 'top 84%', toggleActions: 'play none none reverse' }
      });
      if (content) {
        cardTl.fromTo(content, { x: 22 * sign, y: 38, opacity: 0.5, scale: 0.99 }, {
          x: 0, y: 0, opacity: 1, scale: 1, duration: 1.05, ease: 'expo.out', clearProps: 'transform,opacity'
        }, 0);
      }
      if (kicker) {
        cardTl.fromTo(kicker, { y: 16, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', clearProps: 'transform,opacity'
        }, 0.08);
      }
      if (rule) {
        cardTl.fromTo(rule, { scaleX: 0, opacity: 0 }, {
          scaleX: 1, opacity: 0.45, duration: 0.9, ease: 'expo.out', clearProps: 'transform'
        }, 0.12);
      }
      if (headingWords.length) {
        cardTl.fromTo(headingWords, { yPercent: 108, opacity: 0, filter: 'blur(6px)' }, {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.02,
          stagger: 0.1,
          ease: 'expo.out',
          clearProps: 'transform,filter,opacity'
        }, 0.14);
      }
      if (copy) {
        cardTl.fromTo(copy, { y: 14, opacity: 0.55 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity'
        }, 0.26);
      }

      illuminateWords(copy, { start: 'top 82%', end: 'bottom 42%', scrub: 0.5 });

      // Subtle atmospheric glow drift + slow breathing without touching layout
      gsap.fromTo(
        card,
        { '--pm-glow-y': '0px' },
        {
          '--pm-glow-y': `${index === 0 ? -24 : 24}px`,
          ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 0.9 }
        }
      );
      gsap.fromTo(
        card,
        { '--pm-glow-breathe': 0 },
        {
          '--pm-glow-breathe': 1,
          duration: 5.6,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: index * 1.4
        }
      );
    });

    initGlobalScrollDrift();
  }

  /* ── 5. EXPERIENCES — GSAP-owned scroll choreography ─────────────────── */
  function initExperiencesGSAP() {
    if (!q('.exp-hero')) return;

    docEl.classList.add('pm-gsap-native');

    const hero = q('.exp-hero');
    const heroBg = q('.exp-hero-bg', hero);
    const heroCopy = q('.hero-copy', hero);
    const heroScroll = q('.hero-scroll', hero);

    if (heroBg) {
      gsap.fromTo(heroBg, { scale: 1.07 }, { scale: 1, duration: 1.6, ease: 'expo.out' });
      scrubTransform(heroBg, hero, { y: 0 }, {
        y: () => window.innerHeight * 0.14
      }, { start: 'top top', end: 'bottom top', scrub: 0.5 });
    }
    if (heroCopy) {
      gsap.fromTo(heroCopy, { y: 0, scale: 1, opacity: 1 }, {
        y: () => -window.innerHeight * 0.14,
        scale: 0.94,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.45, invalidateOnRefresh: true }
      });
    }
    if (heroScroll) {
      gsap.to(heroScroll, {
        y: 22,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: '32% top', scrub: true }
      });
    }

    // Pool section
    const pool = q('.pool-section');
    if (pool) {
      const wm = q('.pool-watermark', pool);
      if (wm) scrubTransform(wm, pool, { yPercent: -8 }, { yPercent: 8 }, { scrub: 0.8 });
      reveal(q('.section-kicker', pool), pool, { y: 20, start: 'top 86%' });
      drawRule(q('.section-rule', pool), pool, { start: 'top 85%' });
      maskRise(q('.mask-line > span', pool), pool, { start: 'top 86%' });
      reveal(q('.amenity-pill', pool), pool, { y: 18, scale: 0.94, stagger: 0.07, start: 'top 86%' });
      reveal(q('.pool-stamp', pool), pool, { y: 14, start: 'top 88%', delay: 0.15 });
      illuminateWords(q('.pool-copy .scroll-copy', pool), { start: 'top 82%', end: 'bottom 42%' });

      const arch = q('.pool-visuals .arch-frame', pool);
      if (arch) {
        reveal(arch, pool, { y: 40, scale: 0.96, duration: 1.05, start: 'top 82%' });
      }
      const inset = q('.pool-inset', pool);
      if (inset) {
        scrubTransform(inset, pool, { yPercent: 6 }, { yPercent: -6 }, { scrub: 0.7 });
      }
      const badge = q('.pool-inset-badge', pool);
      if (badge) reveal(badge, pool, { y: 22, opacity: 0, duration: 0.8, start: 'top 82%', delay: 0.2 });
    }

    // Twilight section
    const twilight = q('.twilight-section');
    if (twilight) {
      maskRise(q('.mask-line > span', twilight), twilight, { start: 'top 86%' });
      reveal(q('.mood-switch', twilight), twilight, { y: 18, start: 'top 88%', delay: 0.1 });
      const stage = q('.mood-stage', twilight);
      if (stage) reveal(stage, twilight, { y: 46, scale: 0.96, duration: 1.05, start: 'top 84%' });
      reveal(q('.pillar', twilight), twilight, { y: 30, stagger: 0.1, start: 'top 86%' });
    }

    // Play section
    const play = q('.play-section');
    if (play) {
      const wm = q('.play-watermark', play);
      if (wm) scrubTransform(wm, play, { yPercent: -8 }, { yPercent: 8 }, { scrub: 0.8 });
      reveal(q('.play-header .section-kicker', play), play, { y: 20, start: 'top 86%' });
      drawRule(q('.play-header .section-rule', play), play, { start: 'top 85%' });
      maskRise(q('.play-section .mask-line > span', play), play, { start: 'top 86%' });
      reveal(q('.filter-bar', play), play, { y: 18, start: 'top 88%' });
      illuminateWords(q('.arena-card--outdoor .scroll-copy', play), { start: 'top 84%', end: 'bottom 44%' });
      illuminateWords(q('.arena-card--indoor .scroll-copy', play), { start: 'top 84%', end: 'bottom 44%' });
    }

    // Subtle photographic parallax inside overflow-clipped frames
    qa('.arch-frame img, .pool-inset img, .arena-photo img, .photo-tile img').forEach(img => {
      const frame = img.parentElement;
      if (!frame) return;
      scrubTransform(img, frame, { yPercent: -3 }, { yPercent: 3 }, { scrub: 0.8 });
    });

    initGlobalScrollDrift();
  }

  /* ── 6. INDEX — extra editorial polish beyond scroll-motion.js ───────── */
  function initIndexPolish() {
    if (!q('#rooms-section')) return;

    const bridge = q('.rooms-bridge-copy');
    if (bridge) reveal(qa('*', bridge), bridge, { y: 22, stagger: 0.08, start: 'top 90%' });

    const caption = q('.rooms-caption');
    if (caption) reveal(caption, caption, { y: 18, start: 'top 92%' });

    const facilities = q('#facilities-section');
    if (facilities) {
      const sub = q('.fac-sub', facilities);
      if (sub) reveal(sub, facilities, { y: 18, start: 'top 86%' });
    }

    const amenitiesFrame = q('#amenities-section .amenities-iframe');
    if (amenitiesFrame) {
      gsap.fromTo(
        amenitiesFrame,
        { clipPath: 'inset(6% 0 0 0)', opacity: 0.35 },
        {
          clipPath: 'inset(0% 0 0 0)',
          opacity: 1,
          duration: 1.1,
          ease: 'expo.out',
          clearProps: 'clipPath,opacity',
          scrollTrigger: { trigger: '#amenities-section', start: 'top 88%', toggleActions: 'play none none reverse' }
        }
      );
    }
  }

  /* ── 7. WHY-CHOOSE — heading, footer & image depth polish ────────────── */
  function initWhyChoosePolish() {
    if (!q('.wc-section')) return;

    const head = q('.wc-section-head');
    if (head) {
      reveal(q('.kicker', head), head, { y: 20, start: 'top 88%' });
      maskRise(q('h2', head), head, { start: 'top 88%' });
    }

    qa('.wc-card img').forEach(img => {
      if (!img.parentElement) return;
      scrubTransform(img, img.parentElement, { yPercent: -3.5 }, { yPercent: 3.5 }, { scrub: 0.75 });
    });

    const footer = q('.wc-footer');
    if (footer) {
      reveal(qa('.kicker, .wc-footer-links a', footer), footer, { y: 20, stagger: 0.07, start: 'top 92%' });
    }
  }

  /* ── 8. AMENITIES LIBRARY — entrance choreography (3D ring untouched) ── */
  function initAmenitiesPolish() {
    const header = q('.amen-header');
    if (!header) return;

    const tl = gsap.timeline({ defaults: { ease: 'expo.out', clearProps: 'transform,opacity' } });
    const title = q('.amen-title', header);
    if (title && !title.querySelector('.sm-char')) {
      tl.fromTo(title, { opacity: 0, y: 18, filter: 'blur(6px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85 }, 0.08);
    }
    const tabs = q('.amen-tabs', header);
    if (tabs) tl.fromTo(tabs, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.72 }, 0.16);

    // Never transform .ring-viewport (perspective) or .ring-track / .amen-card (3D ring)
    const viewport = q('.ring-viewport');
    if (viewport) {
      tl.fromTo(viewport, { opacity: 0, clipPath: 'inset(8% 0 0 0)' },
        { opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 1.0, clearProps: 'clipPath,opacity' }, 0.22);
    }
    const footer = q('.amen-footer');
    if (footer) tl.fromTo(footer, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.75 }, 0.34);
  }

  /* ── 9. Refresh synchronisation ──────────────────────────────────────── */
  function initRefresh() {
    let timer = 0;
    const refresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 160);
    };
    window.addEventListener('load', refresh, { passive: true });
    window.addEventListener('pageshow', refresh, { passive: true });
    window.addEventListener('lebay:themechange', refresh, { passive: true });
    window.addEventListener('resize', refresh, { passive: true });
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});
    if (window.LeBayMotion) {
      const original = window.LeBayMotion.refresh;
      window.LeBayMotion.refresh = function () {
        if (typeof original === 'function') original.apply(this, arguments);
        refresh();
      };
    }
  }

  function init() {
    // GSAP owns scroll choreography on native-scroll-timeline pages
    docEl.classList.remove('is-scroll-fallback');
    initVelocityPolish();
    initPageTransitions();
    initAboutGSAP();
    initExperiencesGSAP();
    initIndexPolish();
    initWhyChoosePolish();
    initAmenitiesPolish();
    initRefresh();
    ScrollTrigger.refresh();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(init), { once: true });
  } else {
    requestAnimationFrame(init);
  }
})();
