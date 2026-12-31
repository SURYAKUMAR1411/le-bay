(() => {
  'use strict';

  /* ── Exact 20 SVG Icons & Official Data from print-gallery (1).html ── */
  const ICONS = [
    '<path d="M15 20h70v45H15zM15 52q12-7 23 0t23 0t24 0M50 20v45"/><circle cx="68" cy="34" r="6"/>',
    '<circle cx="42" cy="16" r="7"/><path d="M40 28l-6 24 14 12 2 20M34 52l-10 30M40 32l18 12M12 92q12-7 25 0t25 0t26 0"/>',
    '<path d="M30 65V20q0-10 14-6M60 65V20q0-10 14-6M30 32h30M30 48h30M10 70q13-9 27 0t27 0t27 0M10 86q13-9 27 0t27 0t27 0"/>',
    '<path d="M38 70V20l36-8v48"/><circle cx="28" cy="70" r="10"/><circle cx="64" cy="60" r="10"/><path d="M12 92q12-7 25 0t25 0t26 0"/>',
    '<circle cx="34" cy="36" r="20"/><circle cx="66" cy="62" r="20"/><circle cx="34" cy="36" r="5"/><circle cx="66" cy="62" r="5"/>',
    '<path d="M10 70h80M18 70a32 32 0 0 1 64 0M50 38v-8M8 82h84"/>',
    '<path d="M14 68V50l12-20h48l12 20v18zM14 50h72M22 68v12M78 68v12"/><circle cx="28" cy="59" r="4"/><circle cx="72" cy="59" r="4"/>',
    '<path d="M12 40q38-34 76 0M26 55q24-22 48 0M39 69q11-10 22 0"/><circle cx="50" cy="82" r="4"/>',
    '<path d="M18 22l62 14-6 22-62-14zM40 52v18H16M16 58v26"/><circle cx="66" cy="46" r="5"/>',
    '<path d="M50 10l32 12v24q-4 30-32 44-28-14-32-44V22zM36 50l10 10 20-22"/>',
    '<circle cx="24" cy="66" r="18"/><circle cx="76" cy="66" r="18"/><path d="M24 66l16-30h28l8 30M40 36l12 30H24M36 28h12M68 36l-4-12h10"/>',
    '<circle cx="34" cy="38" r="18"/><path d="M47 51l36 36M68 72l10-10M76 80l8-8"/>',
    '<path d="M8 60l34-10 18-34h10l-8 32 24-6q10 6 0 12L20 74zM14 88h72"/>',
    '<path d="M38 14h24v24h24v24H62v24H38V62H14V38h24z"/>',
    '<path d="M12 56h76M24 56v30M76 56v30M24 40V18M76 40V18M16 40h18M66 40h18M40 56V44h20v12"/>',
    '<path d="M24 30h52v56H24zM38 30V16h24v14M38 30v56M62 30v56"/>',
    '<circle cx="50" cy="54" r="32"/><path d="M50 34v20l14 8M18 26l14-12M82 26L68 14"/>',
    '<path d="M14 72h72M22 72a28 28 0 0 1 56 0M50 44V32M40 32h20M10 84h80"/>',
    '<path d="M62 10L44 52M30 52h30l10 36H14zM30 68v20M46 68v20"/><circle cx="76" cy="28" r="5"/>',
    '<path d="M20 12h60v76H20zM20 30h60M30 21h12"/><circle cx="50" cy="60" r="20"/><path d="M34 60q8-7 16 0t16 0"/>'
  ];

  const POSTER_BG = ['#06265c', '#8a6d3b', '#144b68', '#1b3152', '#5b3430'];

  const FACILITIES = [
    ['Excellent Sea View Rooms', 'Stay', 'Enjoy stunning views of the ocean from the comfort of your room.', 'assets/facilities/img/01.jpg'],
    ['Serenity Beach', 'One-minute walk', 'Conveniently located just steps away from the pristine Serenity Beach.', 'assets/facilities/img/02.jpg'],
    ['Swimming Pool', '6 AM to 11 PM', 'Open from 6 AM to 11 PM, offering relaxation and fun for all guests.', 'assets/facilities/img/03.jpg'],
    ['Pool Party', 'Amazing music', 'Host lively pool parties with great music to amplify the excitement.', 'assets/facilities/img/04.jpg'],
    ['Indoor Games', 'Entertainment', 'Engage in pool table, foosball, carrom, cards, and chess for indoor entertainment.', 'assets/facilities/img/05.jpg'],
    ['Buffets', 'Dining', 'Savor a variety of delectable dishes with our buffet dining options.', 'assets/facilities/img/06.jpg'],
    ['Car Parking', 'Convenience', 'Secure and spacious parking facilities available for guests.', 'assets/facilities/img/07.jpg'],
    ['Wi-Fi', 'Connectivity', 'Stay connected with high-speed internet throughout the resort.', 'assets/facilities/img/08.jpg'],
    ['CCTV Surveillance', '24/7 safety', 'Ensuring your safety with 24/7 CCTV monitoring.', 'assets/facilities/img/09.jpg'],
    ['24/7 Security', 'Safety', 'Round-the-clock security for a worry-free stay.', 'assets/facilities/img/10.jpg'],
    ['Bike Hire', 'Travel', 'Explore the area with convenient bike rental services.', 'assets/facilities/img/11.jpg'],
    ['Car Hire & Rentals', 'Travel', 'Hassle-free car rentals for sightseeing and local travel.', 'assets/facilities/img/12.jpg'],
    ['Airport Shuttle', 'On request', 'Smooth and comfortable airport transfers available on request.', 'assets/facilities/img/13.jpg'],
    ['Doctor on Call', 'Medical', 'Immediate medical assistance available whenever needed.', 'assets/facilities/img/14.jpg'],
    ['Meeting Room', 'Business', 'A dedicated space for business meetings or small gatherings.', 'assets/facilities/img/15.jpg'],
    ['Baggage Storage', 'Guest service', 'Secure storage for your luggage during early arrivals or late departures.', 'assets/facilities/img/16.jpg'],
    ['Wake-Up Calls', 'Guest service', 'Never miss an early start with our wake-up call service.', 'assets/facilities/img/17.jpg'],
    ['Front Desk', 'Guest service', 'Friendly and efficient front desk support for all your needs.', 'assets/facilities/img/18.jpg'],
    ['Daily Housekeeping', 'Services', 'Keep your room fresh and tidy with daily cleaning services.', 'assets/facilities/img/19.jpg'],
    ['Laundry Services', 'Services', 'Convenient laundry services to keep your wardrobe fresh during your stay.', 'assets/facilities/img/20.jpg']
  ].map((p, i) => ({
    i,
    no: String(i + 1).padStart(2, '0'),
    title: p[0],
    sub: p[1],
    desc: p[2],
    photo: p[3],
    bg: POSTER_BG[i % POSTER_BG.length],
    icon: ICONS[i]
  }));

  function posterSVG(f) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 480" aria-hidden="true">
      <rect width="360" height="480" fill="${f.bg}"/>
      <rect x="14" y="14" width="332" height="452" fill="none" stroke="rgba(246,243,236,0.28)" stroke-width="1.5"/>
      <circle cx="180" cy="212" r="118" fill="#f6f3ec"/>
      <g transform="translate(88,120) scale(1.84)" fill="none" stroke="#06265c" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${f.icon}</g>
      <path d="M44 396q34-18 68 0t68 0t68 0t68 0" fill="none" stroke="rgba(246,243,236,0.82)" stroke-width="4" stroke-linecap="round"/>
      <text x="180" y="440" text-anchor="middle" fill="rgba(215,189,142,0.92)" font-family="Georgia,serif" font-size="13" letter-spacing="4">LE BAY · ${f.no}</text>
    </svg>`;
  }

  function cardFrontHTML(f) {
    if (f.photo) {
      return `<img class="fac-photo" src="${f.photo}" alt="${f.title} at Le Bay Beach Resort" loading="lazy" />
        <div class="fac-photo-scrim" aria-hidden="true"></div>
        <span class="fac-photo-badge">NO. ${f.no} &middot; ${f.sub.toUpperCase()}</span>`;
    }
    return posterSVG(f);
  }

  const section = document.getElementById('facilities-section');
  const rail = document.getElementById('fac-rail');
  const railWrap = document.getElementById('fac-rail-wrap');
  const drawer = document.getElementById('fac-drawer');
  const bagBtn = document.getElementById('fac-bag-btn');
  const bagCount = document.getElementById('fac-bag-count');
  const drawerItems = document.getElementById('fac-drawer-items');
  const drawerWa = document.getElementById('fac-drawer-wa');
  if (!section || !rail) return;

  const enquiry = new Map();

  /* Render all 20 3D FLIP poster cards */
  rail.innerHTML = FACILITIES.map(f => `
    <article class="fac-card" data-fac-index="${f.i}">
      <div class="fac-flip-scene" role="button" tabindex="0" aria-pressed="false" aria-label="Flip ${f.title} card to view details">
        <div class="fac-flip-inner">
          <!-- Front: Museum-framed poster -->
          <div class="fac-face fac-face--front">
            <div class="fac-art">${cardFrontHTML(f)}</div>
            <span class="fac-pill">FLIP FOR DETAILS</span>
          </div>

          <!-- Back: Postcard details revealed on 180° flip -->
          <div class="fac-face fac-face--back">
            <div class="fac-back-top">
              <span class="fac-back-no">NO. ${f.no} &middot; ${f.sub.toUpperCase()}</span>
              <button type="button" class="fac-back-close" data-flip-close aria-label="Flip ${f.title} card back">&times;</button>
            </div>
            <h4 class="fac-back-title">${f.title}</h4>
            <p class="fac-back-sub">${f.sub}</p>
            <p class="fac-back-desc">${f.desc}</p>
            <div class="fac-back-pills">
              <span>Check-in 1:00 PM</span>
              <span>Check-out 12:00 Noon</span>
              <span>Serenity Beach</span>
            </div>
            <div class="fac-back-footer">
              <button type="button" class="fac-back-add" data-add-fac="${f.i}">ADD TO ENQUIRY</button>
              <span class="fac-back-hint">TAP CARD TO FLIP BACK &#8634;</span>
            </div>
          </div>
        </div>
      </div>

      <div class="fac-card-meta">
        <span class="fac-no">NO. ${f.no}</span>
        <span class="fac-cat">${f.sub.toUpperCase()}</span>
      </div>
      <h3 class="fac-card-heading">${f.title}</h3>
    </article>
  `).join('');

  /* Gallery / List Toggle */
  section.querySelectorAll('[data-fac-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.facView;
      section.classList.toggle('is-list', mode === 'list');
      section.querySelectorAll('[data-fac-view]').forEach(b => b.classList.toggle('is-on', b === btn));
    });
  });

  /* Horizontal Arrow Scroll + Drag */
  const prevBtn = document.getElementById('fac-prev');
  const nextBtn = document.getElementById('fac-next');
  const scrollStep = () => Math.max(280, Math.round(railWrap.clientWidth * 0.55));
  if (prevBtn) prevBtn.addEventListener('click', () => railWrap.scrollBy({ left: -scrollStep(), behavior: 'smooth' }));
  if (nextBtn) nextBtn.addEventListener('click', () => railWrap.scrollBy({ left: scrollStep(), behavior: 'smooth' }));

  let dragging = false, startX = 0, startScroll = 0, moved = false;
  railWrap.addEventListener('pointerdown', e => {
    if (section.classList.contains('is-list')) return;
    if (e.target.closest('button')) return;
    dragging = true;
    moved = false;
    startX = e.clientX;
    startScroll = railWrap.scrollLeft;
    railWrap.classList.add('is-dragging');
  });
  window.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    railWrap.scrollLeft = startScroll - dx;
  });
  window.addEventListener('pointerup', () => {
    dragging = false;
    railWrap.classList.remove('is-dragging');
  });

  /* 3D Card Flip Logic */
  function setFlipped(card, flip) {
    card.classList.toggle('is-flipped', flip);
    const scene = card.querySelector('.fac-flip-scene');
    if (scene) scene.setAttribute('aria-pressed', String(flip));
  }

  function flipCard(card) {
    const opening = !card.classList.contains('is-flipped');
    rail.querySelectorAll('.fac-card.is-flipped').forEach(other => {
      if (other !== card) setFlipped(other, false);
    });
    setFlipped(card, opening);
  }

  rail.addEventListener('click', e => {
    if (moved) { moved = false; return; }

    // Add to Enquiry button on the back of the card
    const addBtn = e.target.closest('[data-add-fac]');
    if (addBtn) {
      e.stopPropagation();
      const fac = FACILITIES[Number(addBtn.dataset.addFac)];
      enquiry.set(fac.i, fac);
      addBtn.textContent = 'ADDED TO ENQUIRY ✓';
      addBtn.classList.add('is-added');
      renderDrawer();
      drawer.classList.add('is-open');
      return;
    }

    // Close/flip-back icon button on the back of the card
    const closeBtn = e.target.closest('[data-flip-close]');
    if (closeBtn) {
      e.stopPropagation();
      const card = closeBtn.closest('.fac-card');
      if (card) setFlipped(card, false);
      return;
    }

    const scene = e.target.closest('.fac-flip-scene');
    if (!scene) return;
    const card = scene.closest('.fac-card');
    if (card) flipCard(card);
  });

  rail.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const scene = e.target.closest('.fac-flip-scene');
    if (!scene || e.target.closest('button')) return;
    e.preventDefault();
    const card = scene.closest('.fac-card');
    if (card) flipCard(card);
  });

  /* Enquiry Drawer */
  function syncAddButtons() {
    rail.querySelectorAll('[data-add-fac]').forEach(btn => {
      const idx = Number(btn.dataset.addFac);
      const has = enquiry.has(idx);
      btn.textContent = has ? 'ADDED TO ENQUIRY ✓' : 'ADD TO ENQUIRY';
      btn.classList.toggle('is-added', has);
    });
  }

  function renderDrawer() {
    bagCount.textContent = String(enquiry.size);
    syncAddButtons();
    if (!enquiry.size) {
      drawerItems.innerHTML = '<p class="fac-drawer-empty">No facilities selected yet.<br>Flip any card to add it.</p>';
      drawerWa.href = 'https://wa.me/917397773705?text=' + encodeURIComponent('Hello Le Bay Beach Resort, I would like to know more about your facilities.');
      return;
    }
    drawerItems.innerHTML = Array.from(enquiry.values()).map(f => `
      <div class="fac-di">
        <div class="fac-di-thumb">${posterSVG(f)}</div>
        <div class="fac-di-text">
          <strong>${f.title}</strong>
          <span>${f.sub}</span>
        </div>
        <button type="button" class="fac-di-remove" data-rm="${f.i}" aria-label="Remove ${f.title}">&times;</button>
      </div>
    `).join('');
    const list = Array.from(enquiry.values()).map(f => `• ${f.title}`).join('\n');
    drawerWa.href = 'https://wa.me/917397773705?text=' + encodeURIComponent(`Hello Le Bay Beach Resort,\nI am interested in these facilities:\n${list}`);
  }

  drawerItems.addEventListener('click', e => {
    const btn = e.target.closest('[data-rm]');
    if (!btn) return;
    const key = Number(btn.dataset.rm);
    const removed = enquiry.get(key);
    enquiry.delete(key);
    renderDrawer();
    if (removed && window.LeBayUI?.showUndo) {
      window.LeBayUI.showUndo(`Removed ${removed.title}`, () => {
        enquiry.set(key, removed);
        renderDrawer();
      });
    }
  });

  bagBtn.addEventListener('click', () => drawer.classList.toggle('is-open'));
  document.getElementById('fac-drawer-close').addEventListener('click', () => drawer.classList.remove('is-open'));
  renderDrawer();

  /* Bamboo video sync */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  section.querySelectorAll('.fac-bamboo video').forEach((v, idx) => {
    if (idx === 1) v.addEventListener('loadedmetadata', () => { if (v.duration > 3.5) v.currentTime = 2.8; }, { once: true });
    if (prefersReduced.matches) v.pause();
    else v.play().catch(() => {});
  });
})();
