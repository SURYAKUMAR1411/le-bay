(() => {
  'use strict';

  // Prevent duplicate initialization
  if (window.__lebayScrollMotionInit) return;
  window.__lebayScrollMotionInit = true;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const useGSAP = Boolean(!reduced && gsap && ScrollTrigger);

  if (useGSAP) {
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add('gsap-scroll-ready');
  }

  /* Helper: split element text into word spans (blur-to-sharp upward reveal) */
  function splitWords(el) {
    if (!el || el.dataset.smSplit === 'words') return;
    const text = el.textContent.trim();
    if (!text) return;
    el.dataset.smSplit = 'words';
    el.setAttribute('aria-label', text);
    const words = text.split(/\s+/);
    el.innerHTML = words.map((w, i) =>
      `<span class="sm-word" aria-hidden="true" style="--wi:${i}">${w}</span>`
    ).join(' ');
  }

  /* Helper: split description into gentle phrase/line chunks */
  function splitPhrases(el) {
    if (!el || el.dataset.smSplit === 'lines') return;
    const text = el.textContent.trim();
    if (!text) return;
    el.dataset.smSplit = 'lines';
    el.setAttribute('aria-label', text);
    const words = text.split(/\s+/);
    const chunks = [];
    for (let i = 0; i < words.length; i += 6) {
      chunks.push(words.slice(i, i + 6).join(' '));
    }
    el.innerHTML = chunks.map((c, i) =>
      `<span class="sm-line" aria-hidden="true" style="--li:${i}">${c}</span>`
    ).join(' ');
  }

  /* Helper: split short heading into letter-by-letter spans */
  function splitChars(el) {
    if (!el || el.dataset.smSplit === 'chars') return;
    const text = el.textContent;
    if (!text.trim()) return;
    el.dataset.smSplit = 'chars';
    el.setAttribute('aria-label', text.trim());
    let ci = 0;
    const html = Array.from(text).map(ch => {
      if (ch === ' ') return ' ';
      return `<span class="sm-char" aria-hidden="true" style="--ci:${ci++}">${ch}</span>`;
    }).join('');
    el.innerHTML = html;
  }

  /* Reversible IntersectionObserver fallback (when GSAP unavailable) */
  function observeReversible(elements, { threshold = 0.14, rootMargin = '0px 0px -6% 0px' } = {}) {
    if (!elements.length) return;
    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('is-sm-in'));
      return;
    }
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-sm-in');
        else entry.target.classList.remove('is-sm-in');
      });
    }, { threshold, rootMargin });
    elements.forEach(el => obs.observe(el));
  }

  /* Helper: split room title into non-breaking word masks containing character spans */
  function splitTitleCharsSafe(el) {
    if (!el || el.dataset.smSplit === 'rm-title') return [];
    const text = el.textContent.trim();
    if (!text) return [];
    el.dataset.smSplit = 'rm-title';
    el.setAttribute('aria-label', text);
    const words = text.split(/\s+/);
    el.innerHTML = words.map(word => {
      const chars = Array.from(word).map(ch =>
        `<span class="rm-title-char" aria-hidden="true">${ch}</span>`
      ).join('');
      return `<span class="rm-title-word" aria-hidden="true">${chars}</span>`;
    }).join(' ');
    return Array.from(el.querySelectorAll('.rm-title-char'));
  }

  /* Helper: split room description paragraph into smooth inline-block word spans */
  function splitDescWords(el) {
    if (!el || el.dataset.smSplit === 'rm-desc') return [];
    const text = el.textContent.trim();
    if (!text) return [];
    el.dataset.smSplit = 'rm-desc';
    el.setAttribute('aria-label', text);
    el.innerHTML = text.split(/\s+/).map(w =>
      `<span class="rm-desc-word" aria-hidden="true">${w}</span>`
    ).join(' ');
    return Array.from(el.querySelectorAll('.rm-desc-word'));
  }

  /* ── 1. ROOMS — Alternating Right↔Left Editorial + Kinetic Font Motion ── */
  function initRooms() {
    const bands = Array.from(document.querySelectorAll('#rooms-section .room-band'));
    if (!bands.length) return;
    const isMobile = window.matchMedia('(max-width: 720px)').matches;

    bands.forEach((band, idx) => {
      const dir = idx % 2 === 0 ? 'rtl' : 'ltr';
      band.dataset.smDir = dir;

      if (!useGSAP) return;
      const sign = dir === 'rtl' ? 1 : -1;
      const media = band.querySelector('.room-band-media');
      const copy = band.querySelector('.room-band-grid > div:last-child');
      const img = media ? media.querySelector('img') : null;
      const kicker = band.querySelector('.room-kicker');
      const heading = band.querySelector('h3');
      const desc = band.querySelector('p.room-desc');
      const specs = band.querySelectorAll('.room-specs-row .room-spec');
      const btn = band.querySelector('.room-band-btn');

      const titleChars = splitTitleCharsSafe(heading);
      const descWords = splitDescWords(desc);

      const mediaShift = isMobile ? 38 * sign : 72 * sign;
      const copyShift = isMobile ? 22 * sign : 42 * sign;
      const clipClosed = dir === 'rtl' ? 'inset(0 0 0 14% round 22px)' : 'inset(0 14% 0 0 round 22px)';

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: band,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
          invalidateOnRefresh: true
        }
      });

      if (media) {
        // Every single room gets its OWN distinct signature media entrance!
        const variants = [
          // 01 Deluxe: Right-to-Left Silk Curtain
          { from: { x: mediaShift, y: 0, scale: 1, opacity: 0, clipPath: 'inset(0 0 0 16% round 22px)' },
            to:   { x: 0, y: 0, scale: 1, opacity: 1, clipPath: 'inset(0 0 0 0 round 22px)', duration: 0.98, ease: 'expo.out' } },
          // 02 Superior Sea View: Left-to-Right Silk Curtain
          { from: { x: -mediaShift, y: 0, scale: 1, opacity: 0, clipPath: 'inset(0 16% 0 0 round 22px)' },
            to:   { x: 0, y: 0, scale: 1, opacity: 1, clipPath: 'inset(0 0 0 0 round 22px)', duration: 0.98, ease: 'expo.out' } },
          // 03 Superior: Center Diagonal Iris / Vertical Split Unveil
          { from: { x: 0, y: 18, scale: 1.04, opacity: 0, clipPath: 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)' },
            to:   { x: 0, y: 0, scale: 1, opacity: 1, clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1.05, ease: 'expo.out', clearProps: 'clipPath' } },
          // 04 VIP Sea View: Vertical Architectural Shutter Lift
          { from: { x: 0, y: isMobile ? 34 : 54, scale: 1, opacity: 0, clipPath: 'inset(100% 0% 0% 0% round 22px)' },
            to:   { x: 0, y: 0, scale: 1, opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.02, ease: 'expo.out' } },
          // 05 Party Room: Cinematic Zoom-Out Focus Pull (Grand Finale)
          { from: { x: 0, y: 0, scale: isMobile ? 1.1 : 1.16, opacity: 0, filter: 'blur(9px)' },
            to:   { x: 0, y: 0, scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1.12, ease: 'expo.out', clearProps: 'filter' } }
        ];
        const v = variants[idx % variants.length];
        tl.fromTo(media, v.from, v.to, 0);
      }
      if (img) {
        tl.fromTo(
          img,
          { scale: 1.09 },
          { scale: 1, duration: 1.25, ease: 'expo.out' },
          0
        );
        // Subtle continuous scrub parallax on image within its overflow-hidden frame
        gsap.fromTo(
          img,
          { yPercent: -3.5 },
          {
            yPercent: 3.5,
            ease: 'none',
            scrollTrigger: {
              trigger: band,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65
            }
          }
        );
      }
      if (copy) {
        tl.fromTo(
          copy,
          { x: copyShift },
          { x: 0, duration: 0.88, ease: 'expo.out' },
          0.04
        );
      }

      // 1. Kicker: luxury letter-spacing expansion glide
      if (kicker) {
        tl.fromTo(
          kicker,
          { opacity: 0, x: 18 * sign, letterSpacing: '0.5em', filter: 'blur(4px)' },
          { opacity: 1, x: 0, letterSpacing: '0.26em', filter: 'blur(0px)', duration: 0.82, ease: 'expo.out', clearProps: 'filter,letterSpacing' },
          0.06
        );
      }

      // 2. Room Name (h3): masked calligraphic character-by-character sweep
      if (titleChars.length) {
        gsap.set(heading, { opacity: 1, y: 0 });
        tl.fromTo(
          titleChars,
          { yPercent: 112, opacity: 0, rotation: 3.5 * sign, filter: 'blur(5px)' },
          {
            yPercent: 0,
            opacity: 1,
            rotation: 0,
            filter: 'blur(0px)',
            duration: 0.78,
            stagger: { each: isMobile ? 0.018 : 0.024, from: dir === 'rtl' ? 'start' : 'start' },
            ease: 'expo.out',
            clearProps: 'filter'
          },
          0.1
        );
      }

      // 3. Description paragraph: silky word-by-word scroll-scrubbed ink illumination tied to Lenis
      if (desc && descWords.length) {
        gsap.set(desc, { opacity: 1, y: 0 });
        gsap.fromTo(
          descWords,
          { opacity: 0.14, y: 12, filter: 'blur(3.5px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            stagger: 0.045,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: desc,
              start: 'top 90%',
              end: 'bottom 58%',
              scrub: 0.55
            }
          }
        );
      }

      // 4. Spec cards: crisp 3D flip-up stagger (small label + bold value)
      if (specs.length) {
        gsap.set(specs, { transformPerspective: 640 });
        tl.fromTo(
          specs,
          { opacity: 0, y: 18, rotationX: -26, x: 10 * sign },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            x: 0,
            duration: 0.68,
            stagger: 0.065,
            ease: 'expo.out'
          },
          0.26
        );
      }

      // 5. CTA Button: silk clip-path curtain reveal
      if (btn) {
        tl.fromTo(
          btn,
          { opacity: 0, y: 12, clipPath: 'inset(0 100% 0 0)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0% 0 0)',
            duration: 0.78,
            ease: 'expo.out',
            clearProps: 'clipPath'
          },
          0.42
        );
      }

      // Giant room watermark numeral parallax drift (01–05)
      const wm = band.querySelector('.room-band-watermark');
      if (wm) {
        gsap.fromTo(
          wm,
          { yPercent: -18 },
          {
            yPercent: 18,
            ease: 'none',
            scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom top', scrub: 0.85 }
          }
        );
      }

      // Subtle luxury 3D hover tilt on room photography (fine-pointer desktop only)
      if (media && window.matchMedia('(pointer: fine)').matches) {
        gsap.set(media, { transformPerspective: 1100 });
        const qRx = gsap.quickTo(media, 'rotationX', { duration: 0.55, ease: 'power3.out' });
        const qRy = gsap.quickTo(media, 'rotationY', { duration: 0.55, ease: 'power3.out' });
        media.addEventListener('pointermove', e => {
          const r = media.getBoundingClientRect();
          const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
          const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
          qRy(nx * 5.2);
          qRx(-ny * 4.2);
        }, { passive: true });
        media.addEventListener('pointerleave', () => {
          qRx(0);
          qRy(0);
        });
      }
    });

    if (!useGSAP) {
      observeReversible(bands, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    }
  }

  /* ── 2. FACILITIES — Word-by-Word Blur-to-Sharp & Line Reveal ── */
  function initFacilities() {
    const sec = document.getElementById('facilities-section');
    if (!sec) return;
    splitWords(sec.querySelector('#fac-heading'));
    splitWords(sec.querySelector('.fac-kicker'));
    splitPhrases(sec.querySelector('.fac-sub'));

    const cards = Array.from(sec.querySelectorAll('.fac-card'));
    if (!useGSAP) {
      cards.forEach((card, i) => card.style.setProperty('--sm-delay', `${Math.min(i, 7) * 65}ms`));
      observeReversible([sec], { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
      return;
    }

    const words = sec.querySelectorAll('.sm-word');
    const lines = sec.querySelectorAll('.sm-line');

    const headTl = gsap.timeline({
      scrollTrigger: {
        trigger: sec,
        start: 'top 84%',
        toggleActions: 'play none none reverse'
      }
    });

    if (words.length) {
      headTl.fromTo(
        words,
        { y: 24, opacity: 0, filter: 'blur(8px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.78, stagger: 0.06, ease: 'expo.out' },
        0
      );
    }
    if (lines.length) {
      headTl.fromTo(
        lines,
        { y: 14, opacity: 0, filter: 'blur(4px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.7, stagger: 0.075, ease: 'power3.out' },
        0.16
      );
    }

    if (cards.length) {
      // Group batch entrances so cards animate smoothly row-by-row without ever locking 3D flip
      gsap.set(cards, { opacity: 0, y: 30, scale: 0.96 });
      ScrollTrigger.batch(cards, {
        start: 'top 90%',
        onEnter: batch => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.055,
            ease: 'expo.out',
            overwrite: 'auto',
            clearProps: 'transform',
            onComplete() {
              batch.forEach(c => c.classList.add('is-sm-revealed'));
            }
          });
        },
        onEnterBack: batch => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.04,
            ease: 'expo.out',
            overwrite: 'auto',
            clearProps: 'transform',
            onComplete() {
              batch.forEach(c => c.classList.add('is-sm-revealed'));
            }
          });
        },
        onLeaveBack: batch => {
          batch.forEach(c => c.classList.remove('is-sm-revealed'));
          gsap.to(batch, {
            opacity: 0,
            y: 26,
            scale: 0.96,
            duration: 0.4,
            ease: 'power2.in',
            overwrite: 'auto'
          });
        }
      });
      // Safety: ensure cards already above viewport on initial jump/reload stay visible
      window.requestAnimationFrame(() => {
        const vh = window.innerHeight;
        cards.forEach(c => {
          const r = c.getBoundingClientRect();
          if (r.top < vh * 0.95) {
            gsap.set(c, { opacity: 1, y: 0, scale: 1, clearProps: 'transform' });
            c.classList.add('is-sm-revealed');
          }
        });
      });
    }
  }

  /* ── 3. AMENITIES — Letter-by-Letter Reveal & Clip-Path Posters ── */
  function initAmenities() {
    const header = document.querySelector('.amen-header');
    if (!header) return;
    const title = header.querySelector('.amen-title');
    if (title) splitChars(title);
    const kicker = header.querySelector('.amen-kicker');
    if (kicker && !kicker.querySelector('[data-count-to]')) splitWords(kicker);

    const cards = Array.from(document.querySelectorAll('.amen-card'));
    cards.forEach((card, i) => card.style.setProperty('--card-i', String(i)));

    if (!useGSAP) {
      observeReversible([header], { threshold: 0.1, rootMargin: '0px' });
    } else {
      const chars = header.querySelectorAll('.sm-char');
      const kWords = header.querySelectorAll('.sm-word');
      const tl = gsap.timeline({ delay: 0.08 });
      if (kWords.length) {
        tl.fromTo(
          kWords,
          { y: 18, opacity: 0, filter: 'blur(6px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.65, stagger: 0.055, ease: 'expo.out' },
          0
        );
      }
      if (chars.length) {
        tl.fromTo(
          chars,
          { y: 22, opacity: 0, rotate: 2, filter: 'blur(6px)' },
          { y: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', duration: 0.68, stagger: 0.032, ease: 'expo.out' },
          0.06
        );
      }
      // Strictly animate clipPath + filter (NEVER transform) so 3D ring transforms stay 100% intact
      if (cards.length) {
        gsap.fromTo(
          cards,
          { clipPath: 'inset(100% 0 0 0 round 18px)', filter: 'brightness(0.9)' },
          {
            clipPath: 'inset(0% 0 0 0 round 18px)',
            filter: 'brightness(1)',
            duration: 0.88,
            stagger: 0.055,
            ease: 'expo.out',
            delay: 0.14,
            clearProps: 'clipPath,filter'
          }
        );
      }
    }

    // Subtle animated note swap when user rotates the amenities ring
    const note = document.getElementById('amen-active-note');
    if (note && 'MutationObserver' in window && !reduced) {
      const mo = new MutationObserver(() => {
        if (useGSAP) {
          gsap.fromTo(
            note,
            { opacity: 0, y: 10, filter: 'blur(4px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.44, ease: 'expo.out', clearProps: 'filter,transform' }
          );
        } else {
          note.classList.remove('is-note-swap');
          void note.offsetWidth;
          note.classList.add('is-note-swap');
        }
      });
      mo.observe(note, { childList: true, characterData: true, subtree: true });
    }
  }

  /* ── 4. GALLERY — Staggered Clip & Scale Reveals (experiences.html) ── */
  function initGallery() {
    const tiles = Array.from(document.querySelectorAll('.photo-tile, .strip-card'));
    if (!tiles.length) return;
    if (!useGSAP) {
      tiles.forEach((el, i) => el.style.setProperty('--sm-delay', `${(i % 4) * 75}ms`));
      observeReversible(tiles, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
      return;
    }

    gsap.set(tiles, { opacity: 0, y: 26, scale: 0.96, clipPath: 'inset(10% 0 0 0 round 18px)' });
    ScrollTrigger.batch(tiles, {
      start: 'top 90%',
      onEnter: batch => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          scale: 1,
          clipPath: 'inset(0% 0 0 0 round 18px)',
          duration: 0.82,
          stagger: 0.07,
          ease: 'expo.out',
          overwrite: 'auto',
          clearProps: 'clipPath'
        });
      },
      onEnterBack: batch => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          scale: 1,
          clipPath: 'inset(0% 0 0 0 round 18px)',
          duration: 0.62,
          stagger: 0.045,
          ease: 'expo.out',
          overwrite: 'auto',
          clearProps: 'clipPath'
        });
      },
      onLeaveBack: batch => {
        gsap.to(batch, {
          opacity: 0,
          y: 22,
          scale: 0.96,
          clipPath: 'inset(10% 0 0 0 round 18px)',
          duration: 0.38,
          ease: 'power2.in',
          overwrite: 'auto'
        });
      }
    });
    window.requestAnimationFrame(() => {
      const vh = window.innerHeight;
      tiles.forEach(t => {
        if (t.getBoundingClientRect().top < vh * 0.95) {
          gsap.set(t, { opacity: 1, y: 0, scale: 1, clearProps: 'clipPath' });
        }
      });
    });
  }

  /* ── 5. ABOUT — Split-Text Headings & Scale-In Value Cards ── */
  function initAboutSplit() {
    const headings = Array.from(document.querySelectorAll('.story-section h2, .values-section:not(.vm-showcase) h2'));
    headings.forEach(h => {
      if (!h.querySelector('span')) splitWords(h);
    });
    const cards = Array.from(document.querySelectorAll('.value-card'));
    cards.forEach(c => c.classList.add('sm-reveal-scale'));

    if (!useGSAP) {
      cards.forEach((c, i) => c.style.setProperty('--sm-delay', `${i * 110}ms`));
      observeReversible([...headings, ...cards], { threshold: 0.14 });
      return;
    }

    headings.forEach(h => {
      const words = h.querySelectorAll('.sm-word');
      if (!words.length) return;
      gsap.fromTo(
        words,
        { y: 24, opacity: 0, filter: 'blur(7px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.78,
          stagger: 0.06,
          ease: 'expo.out',
          scrollTrigger: { trigger: h, start: 'top 86%', toggleActions: 'play none none reverse' }
        }
      );
    });

    if (cards.length) {
      gsap.fromTo(
        cards,
        { y: 28, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.82,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: cards[0].parentElement || cards[0], start: 'top 86%', toggleActions: 'play none none reverse' }
        }
      );
    }
  }

  /* ── 6. CONTACT / FOOTER / CLOSING / WHY-CHOOSE CARDS ── */
  function initFooterAndClosing() {
    if (!useGSAP) {
      const targets = [];
      document.querySelectorAll('.rooms-footer').forEach(footer => {
        footer.querySelectorAll('.rooms-footer-links a').forEach((a, i) => a.style.setProperty('--sm-delay', `${120 + i * 65}ms`));
        footer.querySelectorAll('.resort-info-item').forEach((it, i) => it.style.setProperty('--sm-delay', `${260 + i * 85}ms`));
        targets.push(footer);
      });
      document.querySelectorAll('.closing-horizon').forEach(sec => {
        sec.querySelectorAll('.closing-actions a').forEach((a, i) => a.style.setProperty('--sm-delay', `${160 + i * 80}ms`));
        targets.push(sec);
      });
      document.querySelectorAll('.wc-card').forEach((card, i) => {
        card.style.setProperty('--sm-delay', `${i * 90}ms`);
        targets.push(card);
      });
      observeReversible(targets, { threshold: 0.12 });
      return;
    }

    document.querySelectorAll('.rooms-footer').forEach(footer => {
      const items = footer.querySelectorAll('h3, .rooms-footer-links a, .resort-info-item');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.055,
          ease: 'power3.out',
          scrollTrigger: { trigger: footer, start: 'top 88%', toggleActions: 'play none none reverse' }
        }
      );
    });

    document.querySelectorAll('.closing-horizon').forEach(sec => {
      const items = sec.querySelectorAll('h2, p, .closing-actions a');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.76,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: sec, start: 'top 86%', toggleActions: 'play none none reverse' }
        }
      );
    });

    const wcCards = Array.from(document.querySelectorAll('.wc-card'));
    if (wcCards.length) {
      gsap.fromTo(
        wcCards,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.085,
          ease: 'expo.out',
          scrollTrigger: { trigger: wcCards[0].parentElement || wcCards[0], start: 'top 86%', toggleActions: 'play none none reverse' }
        }
      );
    }
  }

  /* ── 5b. VISION & MISSION SHOWCASE (Lenis + GSAP + ScrollTrigger) ── */
  function initVisionMission() {
    const showcase = document.getElementById('values-showcase');
    if (!showcase) return;

    const visionEl = document.getElementById('vision');
    const missionEl = document.getElementById('mission');
    const tabs = Array.from(showcase.querySelectorAll('[data-vm-jump]'));
    const badge = document.getElementById('vm-stage-badge');
    const label = document.getElementById('vm-stage-label');
    const progressFill = document.getElementById('vm-progress-fill');
    const imgVision = document.getElementById('vm-img-vision');
    const imgMission = document.getElementById('vm-img-mission');
    const archShell = document.getElementById('vm-arch-shell');

    // Split [data-vm-words] paragraphs for smooth ScrollTrigger word illumination
    const wordGroups = [];
    showcase.querySelectorAll('[data-vm-words]').forEach(p => {
      if (p.dataset.vmSplit) return;
      p.dataset.vmSplit = '1';
      const text = p.textContent.trim();
      p.setAttribute('aria-label', text);
      const tokens = text.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      const spans = [];
      tokens.forEach(tok => {
        if (/^\s+$/.test(tok)) {
          frag.appendChild(document.createTextNode(tok));
        } else if (tok) {
          const s = document.createElement('span');
          s.className = 'vm-word';
          s.setAttribute('aria-hidden', 'true');
          s.textContent = tok;
          frag.appendChild(s);
          spans.push(s);
        }
      });
      p.textContent = '';
      p.appendChild(frag);
      wordGroups.push({ p, spans });
    });

    function setActiveChapter(isMission) {
      showcase.classList.toggle('is-mission-active', isMission);
      if (badge) badge.textContent = isMission ? 'CHAPTER 02' : 'CHAPTER 01';
      if (label) label.textContent = isMission ? 'OUR MISSION' : 'OUR VISION';
      tabs.forEach(t => {
        const targetIsMission = t.dataset.vmJump === '#mission';
        t.classList.toggle('is-active', targetIsMission === isMission);
      });
    }

    // Smooth Lenis chapter switcher clicks
    tabs.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.querySelector(btn.dataset.vmJump);
        if (!target) return;
        if (window.LeBayMotion && window.LeBayMotion.scrollTo) {
          window.LeBayMotion.scrollTo(target, { duration: 1.18, offset: 0 });
        } else {
          target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        }
      });
    });

    if (!useGSAP) {
      wordGroups.forEach(({ spans }) => spans.forEach(s => { s.style.opacity = '1'; }));
      if (imgMission) imgMission.style.clipPath = 'inset(0% 0% 0% 0%)';
      return;
    }

    // Master ScrollTrigger scrub: progress rail + arched photo curtain morph + chapter sync
    if (progressFill) {
      gsap.fromTo(
        progressFill,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: showcase,
            start: 'top 55%',
            end: 'bottom 75%',
            scrub: 0.45
          }
        }
      );
    }

    if (missionEl) {
      ScrollTrigger.create({
        trigger: missionEl,
        start: 'top 58%',
        end: 'bottom 20%',
        onEnter: () => setActiveChapter(true),
        onLeaveBack: () => setActiveChapter(false)
      });

      // Silk curtain wipe morph between Vision & Mission photographs inside the arch window
      if (imgMission) {
        gsap.fromTo(
          imgMission,
          { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.1 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: missionEl,
              start: 'top 88%',
              end: 'top 22%',
              scrub: 0.7
            }
          }
        );
      }
      if (imgVision) {
        gsap.fromTo(
          imgVision,
          { scale: 1, yPercent: 0 },
          {
            scale: 1.07,
            yPercent: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: missionEl,
              start: 'top 90%',
              end: 'top 20%',
              scrub: 0.7
            }
          }
        );
      }
    }

    // Subtle desktop cursor parallax inside the arched window (gsap.quickTo)
    if (archShell && window.matchMedia('(pointer: fine)').matches) {
      const qx = gsap.quickTo(archShell, 'x', { duration: 0.7, ease: 'power3.out' });
      const qy = gsap.quickTo(archShell, 'y', { duration: 0.7, ease: 'power3.out' });
      showcase.addEventListener('pointermove', e => {
        const r = showcase.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        qx(nx * 14);
        qy(ny * 10);
      }, { passive: true });
      showcase.addEventListener('pointerleave', () => {
        qx(0);
        qy(0);
      });
    }

    // Per-chapter GSAP choreography (reversible on scroll up & down)
    [visionEl, missionEl].filter(Boolean).forEach(chapter => {
      const headingSpan = chapter.querySelector('.vm-heading > span');
      const eyebrow = chapter.querySelector('.vm-eyebrow');
      const rule = chapter.querySelector('.section-rule');
      const pillars = chapter.querySelectorAll('.vm-pillar');
      const watermark = chapter.querySelector('.vm-watermark');
      const compass = chapter.querySelector('.vm-compass-icon');
      const mobileArch = chapter.querySelector('.vm-mobile-arch');
      const mobileImg = mobileArch ? mobileArch.querySelector('img') : null;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: chapter,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });

      if (eyebrow) {
        tl.fromTo(eyebrow, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: 'expo.out' }, 0);
      }
      if (rule) {
        tl.fromTo(rule, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.78, ease: 'expo.out' }, 0.08);
      }
      if (headingSpan) {
        tl.fromTo(headingSpan, { yPercent: 108, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.92, ease: 'expo.out' }, 0.06);
      }
      if (pillars.length) {
        tl.fromTo(pillars, { y: 18, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.68, stagger: 0.07, ease: 'expo.out' }, 0.22);
      }
      if (mobileArch && window.getComputedStyle(mobileArch).display !== 'none') {
        tl.fromTo(
          mobileArch,
          { clipPath: 'inset(16% 0% 0% 0% round 200px 200px 16px 16px)', opacity: 0, y: 24 },
          { clipPath: 'inset(0% 0% 0% 0% round 200px 200px 16px 16px)', opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' },
          0
        );
        if (mobileImg) {
          tl.fromTo(mobileImg, { scale: 1.1 }, { scale: 1, duration: 1.15, ease: 'expo.out' }, 0);
        }
      }

      // Giant italic numeral parallax drift
      if (watermark) {
        gsap.fromTo(
          watermark,
          { yPercent: -14 },
          {
            yPercent: 14,
            ease: 'none',
            scrollTrigger: {
              trigger: chapter,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8
            }
          }
        );
      }

      // Slow rotating brass compass icon tied to scroll
      if (compass) {
        gsap.fromTo(
          compass,
          { rotation: -24 },
          {
            rotation: 90,
            ease: 'none',
            scrollTrigger: {
              trigger: chapter,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7
            }
          }
        );
      }
    });

    // Smooth word-by-word illumination scrubbed via Lenis + ScrollTrigger
    wordGroups.forEach(({ p, spans }) => {
      if (!spans.length) return;
      gsap.fromTo(
        spans,
        { opacity: 0.24 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: p,
            start: 'top 86%',
            end: 'bottom 52%',
            scrub: 0.55
          }
        }
      );
    });
  }

  /* ── 7. NATURAL BAMBOO BREEZE (GSAP + ScrollTrigger + Lenis) ── */
  function initBambooBreeze() {
    const videos = Array.from(document.querySelectorAll(
      '.rooms-bamboo video, .fac-bamboo video, .bamboo-side video, .amen-bamboo video'
    ));
    if (!videos.length) return;

    const gustProxies = [];

    videos.forEach((video, idx) => {
      if (video.dataset.lazyVideo === undefined && !video.getAttribute('preload')) {
        video.preload = 'metadata';
      }
      const wrapper = video.parentElement;
      const isRight = Boolean(
        wrapper && (
          wrapper.classList.contains('rooms-bamboo--right') ||
          wrapper.classList.contains('fac-bamboo--right') ||
          wrapper.classList.contains('bamboo-side--right') ||
          wrapper.classList.contains('amen-bamboo--right')
        )
      );
      const baseRate = idx % 2 === 0 ? 1.04 : 0.92;
      video.dataset.lbBaseRate = String(baseRate);

      if (!useGSAP) {
        if (!reduced) {
          video.playbackRate = baseRate;
          video.play().catch(() => {});
        }
        return;
      }

      // Lock root-pivoted origin and right-side mirror cleanly in GSAP
      gsap.set(video, {
        transformOrigin: 'bottom center',
        scaleX: isRight ? -1 : 1,
        rotation: 0,
        skewX: 0,
        x: 0
      });

      // Layer 1: organic multi-harmonic wind sway on inner <video>
      const swayTl = gsap.timeline({
        repeat: -1,
        paused: video.paused
      });

      const phase = isRight ? -1 : 1;
      const amp = isRight ? 0.94 : 1.05;
      const d = isRight ? 1.14 : 1.0;

      swayTl
        .to(video, { rotation: 3.4 * amp * phase, skewX: 1.9 * amp * phase, x: 4 * amp * phase, duration: 1.55 * d, ease: 'sine.inOut' })
        .to(video, { rotation: 1.0 * amp * phase, skewX: 0.5 * amp * phase, x: 1 * amp * phase, duration: 1.05 * d, ease: 'sine.inOut' })
        .to(video, { rotation: 5.2 * amp * phase, skewX: 2.8 * amp * phase, x: 7 * amp * phase, duration: 1.45 * d, ease: 'sine.inOut' })
        .to(video, { rotation: -2.2 * amp * phase, skewX: -1.3 * amp * phase, x: -3 * amp * phase, duration: 1.75 * d, ease: 'sine.inOut' })
        .to(video, { rotation: -3.4 * amp * phase, skewX: -1.9 * amp * phase, x: -4 * amp * phase, duration: 1.15 * d, ease: 'sine.inOut' })
        .to(video, { rotation: 0, skewX: 0, x: 0, duration: 1.25 * d, ease: 'sine.inOut' });

      // Offset starting phase so left/right stalks breathe organically
      swayTl.progress(((idx * 0.37) % 1));

      // Layer 2: ScrollTrigger velocity gust response (modulates timeScale + leaf playback, ZERO property conflict!)
      gustProxies.push({
        video,
        baseRate,
        qSpeed: gsap.quickTo(swayTl, 'timeScale', { duration: 0.42, ease: 'power2.out' }),
        qDip: gsap.quickTo(video, 'scaleY', { duration: 0.48, ease: 'power3.out' }),
        tl: swayTl
      });

      // Sync GSAP sway directly with user Play/Pause buttons on about.html & experiences.html
      const syncState = () => {
        if (video.paused) swayTl.pause();
        else swayTl.resume();
      };
      video.addEventListener('play', syncState);
      video.addEventListener('pause', syncState);

      if (!reduced) {
        video.playbackRate = baseRate;
        if (video.dataset.lazyVideo !== undefined) {
          video.addEventListener('playing', () => swayTl.resume(), { once: true });
        } else {
          video.play().catch(() => {});
          swayTl.resume();
        }
      } else {
        swayTl.pause();
      }
    });

    // Global ScrollTrigger velocity observer (synced to Lenis!) drives real wind gusts
    if (useGSAP && gustProxies.length) {
      let settleTimer = 0;
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate(self) {
          const vel = self.getVelocity();
          const norm = Math.max(-1, Math.min(1, vel / 1800));
          const boost = 1 + Math.min(1.45, Math.abs(norm) * 1.45);
          const bendScaleY = 1 - Math.min(0.028, Math.abs(norm) * 0.028);

          gustProxies.forEach(item => {
            if (item.video.paused) return;
            // Smoothly accelerate breeze sway, slight wind-dip flex & leaf flutter with Lenis scroll velocity
            item.qSpeed(boost);
            item.qDip(bendScaleY);
            item.video.playbackRate = Math.min(1.48, item.baseRate + Math.abs(norm) * 0.42);
          });

          window.clearTimeout(settleTimer);
          settleTimer = window.setTimeout(() => {
            gustProxies.forEach(item => {
              item.qSpeed(1);
              item.qDip(1);
              if (!item.video.paused) item.video.playbackRate = item.baseRate;
            });
          }, 260);
        }
      });
    }
  }

  /* ── 8. POST-HERO PREMIUM CINEMA (Strictly AFTER Sunrise/Moonrise!) ── */
  function initPostHeroCinema() {
    if (!useGSAP) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    /* A. Rooms Bridge & 3D Gallery Stage Header (index.html, after gate) */
    const bridge = document.querySelector('#rooms-section .rooms-bridge');
    if (bridge) {
      const lines = bridge.querySelectorAll('.rooms-bridge-line');
      const label = bridge.querySelector('.rooms-bridge-label');
      const glow = bridge.querySelector('.rooms-bridge-glow');
      const bridgeTl = gsap.timeline({
        scrollTrigger: {
          trigger: bridge,
          start: 'top 92%',
          end: 'bottom 45%',
          scrub: 0.6
        }
      });
      if (lines.length) {
        bridgeTl.fromTo(lines, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0);
      }
      if (label) {
        bridgeTl.fromTo(
          label,
          { opacity: 0, y: 18, filter: 'blur(6px)', letterSpacing: '0.16em' },
          { opacity: 1, y: 0, filter: 'blur(0px)', letterSpacing: '0.32em', duration: 0.9, ease: 'none' },
          0.08
        );
      }
      if (glow) {
        bridgeTl.fromTo(glow, { opacity: 0.25, scale: 0.85 }, { opacity: 1, scale: 1.15, duration: 1, ease: 'none' }, 0);
      }
    }

    const stageHeader = document.querySelector('#rooms-section .rooms-stage-header');
    if (stageHeader) {
      gsap.fromTo(
        stageHeader,
        { y: 0 },
        {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: '#rooms-gallery-wrap',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75
          }
        }
      );
    }

    /* B. Facilities Toolbar, Lantern Parallax & Animated View Switch */
    const facSec = document.getElementById('facilities-section');
    if (facSec) {
      const controls = facSec.querySelectorAll('.fac-toolbar, .fac-gallery-controls');
      if (controls.length) {
        gsap.fromTo(
          controls,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.76,
            stagger: 0.08,
            ease: 'expo.out',
            scrollTrigger: { trigger: facSec, start: 'top 78%', toggleActions: 'play none none reverse' }
          }
        );
      }

      // Gentle scrubbed lantern depth float (never touches text or tap-glow animation)
      facSec.querySelectorAll('.fac-lantern-left, .fac-lantern-right').forEach((lantern, i) => {
        gsap.fromTo(
          lantern,
          { y: i === 0 ? -18 : 16 },
          {
            y: i === 0 ? 22 : -22,
            ease: 'none',
            scrollTrigger: { trigger: facSec, start: 'top bottom', end: 'bottom top', scrub: 0.9 }
          }
        );
      });

      // Silk stagger reflow when switching Facilities Gallery <-> List mode
      facSec.querySelectorAll('[data-fac-view]').forEach(btn => {
        btn.addEventListener('click', () => {
          window.requestAnimationFrame(() => {
            const visibleCards = facSec.querySelectorAll('.fac-card, .fac-list-row');
            if (!visibleCards.length) return;
            gsap.fromTo(
              visibleCards,
              { opacity: 0, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.52,
                stagger: { each: 0.028, from: 'start' },
                ease: 'expo.out',
                clearProps: 'transform'
              }
            );
            ScrollTrigger.refresh();
          });
        });
      });
    }

    // Stagger items smoothly inside Facility Enquiry Drawer when opened
    const drawer = document.getElementById('fac-drawer');
    if (drawer && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => {
        if (!drawer.classList.contains('is-open')) return;
        const rows = drawer.querySelectorAll('.fac-drawer-item, .fac-drawer-empty');
        if (!rows.length) return;
        gsap.fromTo(
          rows,
          { opacity: 0, x: 20 },
          { opacity: 1, x: 0, duration: 0.45, stagger: 0.045, ease: 'expo.out', clearProps: 'transform' }
        );
      });
      mo.observe(drawer, { attributes: true, attributeFilter: ['class'] });
    }

    /* C. Amenities Pavilion Emergence (index.html) */
    const amenSec = document.getElementById('amenities-section');
    const amenFrame = amenSec ? amenSec.querySelector('.amenities-iframe') : null;
    if (amenSec && amenFrame) {
      gsap.fromTo(
        amenFrame,
        { scale: 0.965, y: 28, opacity: 0.88 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: amenSec,
            start: 'top 95%',
            end: 'top 25%',
            scrub: 0.7
          }
        }
      );
    }

    /* D. About Story Section (about.html) */
    const storySec = document.getElementById('about');
    if (storySec && document.body.contains(storySec) && storySec.classList.contains('story-section')) {
      const swm = storySec.querySelector('.story-watermark');
      if (swm) {
        gsap.fromTo(
          swm,
          { yPercent: -18, xPercent: -3 },
          {
            yPercent: 18,
            xPercent: 3,
            ease: 'none',
            scrollTrigger: { trigger: storySec, start: 'top bottom', end: 'bottom top', scrub: 0.85 }
          }
        );
      }
      const sRule = storySec.querySelector('.section-rule');
      if (sRule) {
        gsap.fromTo(
          sRule,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'expo.out',
            scrollTrigger: { trigger: storySec, start: 'top 84%', toggleActions: 'play none none reverse' }
          }
        );
      }
    }

    /* E. Pool & Playing Zone (experiences.html) — Distinct Signature Per Section */
    const poolSec = document.getElementById('pool');
    if (poolSec) {
      const pKicker = poolSec.querySelector('.section-kicker');
      const pRule = poolSec.querySelector('.section-rule');
      const pArch = poolSec.querySelector('.pool-visuals .arch-frame');
      const pInset = poolSec.querySelector('.pool-inset');
      const poolTl = gsap.timeline({
        scrollTrigger: { trigger: poolSec, start: 'top 80%', toggleActions: 'play none none reverse' }
      });
      if (pKicker) {
        poolTl.fromTo(pKicker, { x: -24, opacity: 0, letterSpacing: '0.48em' }, { x: 0, opacity: 1, letterSpacing: '0.28em', duration: 0.85, ease: 'expo.out', clearProps: 'letterSpacing' }, 0);
      }
      if (pRule) {
        poolTl.fromTo(pRule, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.9, ease: 'expo.out' }, 0.08);
      }
      if (pArch) {
        poolTl.fromTo(pArch, { y: 46, scale: 0.94, opacity: 0, clipPath: 'inset(18% 0% 0% 0% round 220px 220px 18px 18px)' }, { y: 0, scale: 1, opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 220px 220px 18px 18px)', duration: 1.05, ease: 'expo.out', clearProps: 'clipPath' }, 0.06);
      }
      if (pInset) {
        gsap.fromTo(pInset, { y: 42 }, { y: -38, ease: 'none', scrollTrigger: { trigger: poolSec, start: 'top bottom', end: 'bottom top', scrub: 0.85 } });
      }
    }

    document.querySelectorAll('.pool-watermark, .play-watermark').forEach((wm, i) => {
      const host = wm.closest('section') || wm.parentElement;
      gsap.fromTo(
        wm,
        { yPercent: i % 2 === 0 ? -18 : 16, xPercent: i % 2 === 0 ? -2 : 2 },
        {
          yPercent: i % 2 === 0 ? 18 : -16,
          xPercent: i % 2 === 0 ? 2 : -2,
          ease: 'none',
          scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: 0.9 }
        }
      );
    });

    const twilightSec = document.getElementById('pool-tour');
    if (twilightSec) {
      const moodStage = twilightSec.querySelector('.mood-stage');
      if (moodStage) {
        gsap.set(moodStage, { transformPerspective: 1200 });
        gsap.fromTo(
          moodStage,
          { scale: 0.93, rotationX: 5.5, opacity: 0, y: 34 },
          {
            scale: 1,
            rotationX: 0,
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: 'expo.out',
            scrollTrigger: { trigger: moodStage, start: 'top 86%', toggleActions: 'play none none reverse' }
          }
        );
      }
      const twItems = twilightSec.querySelectorAll('.section-kicker-row, h2, .editorial-lead, .stage-frame, .thumb-strip, .stage-caption');
      if (twItems.length) {
        gsap.fromTo(
          twItems,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.82,
            stagger: 0.08,
            ease: 'expo.out',
            scrollTrigger: { trigger: twilightSec, start: 'top 82%', toggleActions: 'play none none reverse' }
          }
        );
      }
    }

    // Play section dual arenas: opposing lateral slide choreography
    const outdoorArena = document.querySelector('.arena-card--outdoor');
    const indoorArena = document.querySelector('.arena-card--indoor');
    if (outdoorArena) {
      gsap.fromTo(
        outdoorArena,
        { x: -42, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.92, ease: 'expo.out', scrollTrigger: { trigger: outdoorArena, start: 'top 86%', toggleActions: 'play none none reverse' } }
      );
    }
    if (indoorArena) {
      gsap.fromTo(
        indoorArena,
        { x: 42, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.92, ease: 'expo.out', scrollTrigger: { trigger: indoorArena, start: 'top 86%', toggleActions: 'play none none reverse' } }
      );
    }

    /* H. Scrubbed Brass Section-Boundary Hairline Draws + Coordinated BG Atmosphere Bloom */
    document.querySelectorAll('.rooms-footer, .pool-section, .play-section, .wc-section').forEach(sec => {
      gsap.fromTo(
        sec,
        { '--sm-rule-scale': 0 },
        {
          '--sm-rule-scale': 1,
          ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top 94%', end: 'top 52%', scrub: 0.55 }
        }
      );
    });

    /* I. Synchronized Section Background + Image Atmosphere Arrival (every new section breathes into focus) */
    document.querySelectorAll('.room-band, #facilities-section, .pool-section, .play-section, .wc-section').forEach(sec => {
      gsap.fromTo(
        sec,
        { '--sm-bg-bloom': 0 },
        {
          '--sm-bg-bloom': 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sec,
            start: 'top 88%',
            end: 'center 48%',
            scrub: 0.65
          }
        }
      );
    });

    /* J. Subtle brightness/focus settle on editorial photography inside Pool, Play & Why-Choose */
    document.querySelectorAll('.pool-visuals img, .arena-card img, .wc-card img, .story-section img').forEach(img => {
      gsap.fromTo(
        img,
        { filter: 'brightness(0.86) saturate(0.92)' },
        {
          filter: 'brightness(1) saturate(1)',
          duration: 0.95,
          ease: 'expo.out',
          clearProps: 'filter',
          scrollTrigger: {
            trigger: img,
            start: 'top 88%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    // Luxury Lenis scroll-velocity micro-tilt on photo gallery grid
    const photoTiles = Array.from(document.querySelectorAll('.photo-tile'));
    if (photoTiles.length) {
      const qSkew = photoTiles.map(t => gsap.quickTo(t, 'skewY', { duration: 0.48, ease: 'power3.out' }));
      let skewTimer = 0;
      ScrollTrigger.create({
        trigger: '#photo-grid',
        start: 'top bottom',
        end: 'bottom top',
        onUpdate(self) {
          const v = Math.max(-1.6, Math.min(1.6, self.getVelocity() / 1600));
          qSkew.forEach(fn => fn(v));
          window.clearTimeout(skewTimer);
          skewTimer = window.setTimeout(() => qSkew.forEach(fn => fn(0)), 180);
        }
      });
    }

    // Closing Horizon clouds subtle scale depth settle
    const closing = document.querySelector('.closing-horizon');
    const closingClouds = closing ? closing.querySelector('.closing-clouds') : null;
    if (closing && closingClouds) {
      gsap.fromTo(
        closingClouds,
        { scale: 1.12, yPercent: -5 },
        {
          scale: 1,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: { trigger: closing, start: 'top bottom', end: 'bottom bottom', scrub: 0.8 }
        }
      );
    }

    /* F. Why Choose Cards & Section Header (why-choose.html, below scroll-film) */
    const wcHead = document.querySelector('.wc-section-head');
    if (wcHead) {
      gsap.fromTo(
        wcHead.children,
        { y: 24, opacity: 0, filter: 'blur(5px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.84,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: { trigger: wcHead, start: 'top 86%', toggleActions: 'play none none reverse' }
        }
      );
    }
    const wcFooter = document.querySelector('.wc-footer');
    if (wcFooter) {
      gsap.fromTo(
        wcFooter.querySelectorAll('h2, h3, p, .wc-footer-links a'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.06,
          ease: 'expo.out',
          scrollTrigger: { trigger: wcFooter, start: 'top 88%', toggleActions: 'play none none reverse' }
        }
      );
    }
    if (finePointer) {
      document.querySelectorAll('.wc-card').forEach(card => {
        gsap.set(card, { transformPerspective: 1000 });
        const qRx = gsap.quickTo(card, 'rotationX', { duration: 0.45, ease: 'power3.out' });
        const qRy = gsap.quickTo(card, 'rotationY', { duration: 0.45, ease: 'power3.out' });
        card.addEventListener('pointermove', e => {
          const r = card.getBoundingClientRect();
          const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
          const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
          qRy(nx * 5);
          qRx(-ny * 4);
        }, { passive: true });
        card.addEventListener('pointerleave', () => {
          qRx(0);
          qRy(0);
        });
      });
    }

    /* G. Amenities Inner Controls Reveal (amenities-library.html) */
    const amenControls = document.querySelectorAll('.amen-tabs, .amen-bottom, .amen-cta-row');
    if (amenControls.length) {
      gsap.fromTo(
        amenControls,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, stagger: 0.08, delay: 0.22, ease: 'expo.out', clearProps: 'transform' }
      );
    }
  }

  function init() {
    initRooms();
    initFacilities();
    initAmenities();
    initGallery();
    initAboutSplit();
    initVisionMission();
    initFooterAndClosing();
    initBambooBreeze();
    initPostHeroCinema();
    if (useGSAP) ScrollTrigger.refresh();
  }

  // Run after deferred scripts (so facilities.js has rendered all 20 .fac-card elements)
  if (document.readyState === 'complete') {
    init();
  } else {
    window.addEventListener('DOMContentLoaded', () => window.requestAnimationFrame(init), { once: true });
  }
})();
