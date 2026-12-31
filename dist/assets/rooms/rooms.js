(() => {
  'use strict';

  /* ── Le Bay Beach Resort — All 5 Real Room Categories ── */
  const OWNER_WHATSAPP_NUMBER = '917397773705'; // Official Le Bay WhatsApp enquiry number.

  const ROOMS = [
    {
      title: 'Deluxe Room',
      occupancy: 'Double occupancy',
      countLabel: '3 rooms',
      maxGuests: '2 / up to 4',
      extraBeds: '2 extra mattresses',
      shortNote: [
        'A cozy, elegant retreat for couples or solo',
        'travellers, with modern amenities, a comfortable',
        'bed and tasteful decor.'
      ],
      cover: 'assets/rooms/deluxe/3.jpg',
      nightCover: 'assets/rooms/deluxe/1.jpg',
      gallery: [
        { type: 'image', src: 'assets/rooms/deluxe/3.jpg', caption: 'Deluxe Room · Sunlit View' },
        { type: 'image', src: 'assets/rooms/deluxe/2.jpg', caption: 'Deluxe Room · Welcome Setup' },
        { type: 'image', src: 'assets/rooms/deluxe/1.jpg', caption: 'Deluxe Room · Evening Ambience' },
        { type: 'video', src: 'assets/rooms/deluxe/video.mp4', poster: 'assets/rooms/deluxe/2.jpg', caption: 'Deluxe Room · Video Tour' }
      ],
      // Wide landscape proportions match the real 3:2 room photographs!
      w: 392, h: 274, gap: 66, fx: 0.5, fy: 0.5, tone: '#0c2345', border: true
    },
    {
      title: 'Superior Family Sea View Room',
      occupancy: '4 guests',
      countLabel: '10 rooms',
      maxGuests: '4 / up to 6',
      extraBeds: '2 extra mattresses',
      shortNote: [
        'Enjoy stunning sea views and spacious interiors,',
        'with essential amenities for a relaxing family stay.',
        'Maximum 6 guests with 2 extra mattresses.'
      ],
      cover: 'assets/rooms/superior-sea/3.jpg',
      nightCover: 'assets/rooms/superior-sea/1.jpg',
      gallery: [
        { type: 'image', src: 'assets/rooms/superior-sea/3.jpg', caption: 'Superior Family Sea View · Daylight' },
        { type: 'image', src: 'assets/rooms/superior-sea/2.jpg', caption: 'Superior Family Sea View · Suite' },
        { type: 'image', src: 'assets/rooms/superior-sea/1.jpg', caption: 'Superior Family Sea View · Evening' },
        { type: 'video', src: 'assets/rooms/superior-sea/video.mp4', poster: 'assets/rooms/superior-sea/3.jpg', caption: 'Superior Family Sea View · Video Tour' }
      ],
      w: 416, h: 288, gap: 66, fx: 0.5, fy: 0.5, tone: '#082553', border: true
    },
    {
      title: 'Superior Family Room',
      occupancy: '8 guests',
      countLabel: '1 room',
      maxGuests: '8 / up to 10',
      extraBeds: '2 extra mattresses',
      shortNote: [
        'An expansive room for larger families or friends,',
        'with ample seating and heritage-style interiors.',
        'Maximum 10 guests with 2 extra mattresses.'
      ],
      cover: 'assets/rooms/superior/2.jpg',
      nightCover: 'assets/rooms/superior/1.jpg',
      gallery: [
        { type: 'image', src: 'assets/rooms/superior/2.jpg', caption: 'Superior Family Room · Heritage Lounge' },
        { type: 'image', src: 'assets/rooms/superior/1.jpg', caption: 'Superior Family Room · Twin Bed Suite' },
        { type: 'video', src: 'assets/rooms/superior/video.mp4', poster: 'assets/rooms/superior/2.jpg', caption: 'Superior Family Room · Video Tour' }
      ],
      w: 398, h: 278, gap: 66, fx: 0.5, fy: 0.5, tone: '#06265c', border: true
    },
    {
      title: 'VIP Family Sea View Room',
      occupancy: '8 guests',
      countLabel: '2 rooms',
      maxGuests: '8 / up to 10',
      extraBeds: '2 extra mattresses',
      shortNote: [
        'Breathtaking ocean views, generous seating and',
        'modern conveniences for larger families or friends.',
        'Maximum 10 guests with 2 extra mattresses.'
      ],
      cover: 'assets/rooms/vip-sea/1.jpg',
      nightCover: 'assets/rooms/vip-sea/2.jpg',
      gallery: [
        { type: 'image', src: 'assets/rooms/vip-sea/1.jpg', caption: 'VIP Family Sea View · Ocean Horizon' },
        { type: 'image', src: 'assets/rooms/vip-sea/3.jpg', caption: 'VIP Family Sea View · Daylight Suite' },
        { type: 'image', src: 'assets/rooms/vip-sea/2.jpg', caption: 'VIP Family Sea View · Evening View' },
        { type: 'video', src: 'assets/rooms/vip-sea/video.mp4', poster: 'assets/rooms/vip-sea/1.jpg', caption: 'VIP Family Sea View · Video Tour' }
      ],
      w: 404, h: 282, gap: 66, fx: 0.5, fy: 0.5, tone: '#041a3c', border: true
    },
    {
      title: 'Party Room',
      occupancy: '10 guests',
      countLabel: '1 room',
      maxGuests: '10 / up to 15',
      extraBeds: '5 extra mattresses',
      shortNote: [
        'A spacious venue for celebrations and gatherings,',
        'with party-friendly features and comfortable seating.',
        'Maximum 15 guests with 5 extra mattresses.'
      ],
      cover: 'assets/rooms/party/1.jpg',
      nightCover: 'assets/rooms/party/2.jpg',
      gallery: [
        { type: 'image', src: 'assets/rooms/party/1.jpg', caption: 'Party Room · Wide View' },
        { type: 'image', src: 'assets/rooms/party/2.jpg', caption: 'Party Room · Celebration Layout' },
        { type: 'video', src: 'assets/rooms/party/video.mp4', poster: 'assets/rooms/party/1.jpg', caption: 'Party Room · Video Tour' }
      ],
      w: 400, h: 280, gap: 66, fx: 0.5, fy: 0.5, tone: '#0a2244', border: true
    }
  ];

  /* ── Interactive Chinese Lanterns (touch / click to glow & swing!) ── */
  const galleryWrap = document.getElementById('rooms-gallery-wrap');
  const lanterns = Array.from(document.querySelectorAll('.lantern-fixture'));
  const mobileGalleryMq = window.matchMedia('(max-width: 720px)');

  function syncGalleryMode() {
    if (!galleryWrap) return;
    if (mobileGalleryMq.matches) {
      galleryWrap.classList.remove('lb-spotlight-host');
      galleryWrap.style.removeProperty('--rm-ring-bottom');
      galleryWrap.style.removeProperty('--spot-x');
      galleryWrap.style.removeProperty('--spot-y');
    } else if (window.matchMedia('(pointer: fine)').matches) {
      galleryWrap.classList.add('lb-spotlight-host');
    }
  }

  syncGalleryMode();

  function syncLanternAmbient() {
    if (!galleryWrap) return;
    const anyLit = Array.from(galleryWrap.querySelectorAll('.lantern-fixture'))
      .some(btn => btn.classList.contains('is-glowing'));
    galleryWrap.classList.toggle('has-glowing-lantern', anyLit);
  }

  lanterns.forEach(btn => {
    btn.addEventListener('click', () => {
      const glowing = btn.classList.toggle('is-glowing');
      btn.setAttribute('aria-pressed', String(glowing));
      lanterns.forEach(l => l.classList.add('has-interacted'));
      btn.classList.remove('is-swaying');
      void btn.offsetWidth;
      btn.classList.add('is-swaying');
      syncLanternAmbient();
    });
    btn.addEventListener('animationend', e => {
      if (e.animationName === 'lantern-swing') btn.classList.remove('is-swaying');
    });
  });

  /* ── Bamboo Ambient Video Offset ── */
  const bambooVideos = Array.from(document.querySelectorAll('.rooms-bamboo video'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (bambooVideos[1]) {
    bambooVideos[1].addEventListener('loadedmetadata', () => {
      if (bambooVideos[1].duration > 3.5) bambooVideos[1].currentTime = 3.2;
    }, { once: true });
  }
  function syncBamboo() {
    bambooVideos.forEach(v => {
      if (prefersReduced.matches) v.pause();
      else v.play().catch(() => {});
    });
  }
  prefersReduced.addEventListener('change', syncBamboo);
  syncBamboo();

  /* ── Room Detail & WhatsApp Booking Dialog ── */
  const dialog = document.getElementById('room-detail-dialog');
  const closeDialogBtn = document.getElementById('room-detail-close');
  const bookingForm = document.getElementById('room-booking-form');

  function openRoomDetail(index) {
    const room = ROOMS[index];
    if (!room || !dialog) return;
    document.getElementById('rd-eyebrow').textContent = `ROOM ${String(index + 1).padStart(2, '0')} / ${String(ROOMS.length).padStart(2, '0')}`;
    document.getElementById('rd-title').textContent = room.title;
    document.getElementById('rd-desc').textContent = room.shortNote.join(' ');
    document.getElementById('rd-occupancy').textContent = room.occupancy;
    document.getElementById('rd-rooms').textContent = room.countLabel;
    document.getElementById('rd-guests').textContent = room.maxGuests;
    document.getElementById('rd-beds').textContent = room.extraBeds;

    const gallery = document.getElementById('rd-gallery');
    gallery.innerHTML = '';
    room.gallery.forEach(item => {
      const card = document.createElement('article');
      card.className = 'room-media-card' + (item.type === 'video' ? ' is-wide' : '');
      if (item.type === 'video') {
        const video = document.createElement('video');
        video.controls = true;
        video.muted = true;
        video.defaultMuted = true;
        video.volume = 0;
        video.setAttribute('muted', '');
        video.playsInline = true;
        video.loop = true;
        video.autoplay = true;
        video.preload = 'auto';
        video.addEventListener('volumechange', () => {
          if (!video.muted || video.volume !== 0) {
            video.muted = true;
            video.volume = 0;
          }
        });
        if (item.poster) video.poster = item.poster;
        video.src = item.src;
        video.play().catch(() => {});
        card.appendChild(video);
      } else {
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.caption;
        img.loading = 'lazy';
        card.appendChild(img);
      }
      const cap = document.createElement('div');
      cap.className = 'room-media-caption';
      cap.textContent = item.caption;
      card.appendChild(cap);
      gallery.appendChild(card);
    });
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function closeRoomDetail() {
    if (!dialog) return;
    dialog.querySelectorAll('video').forEach(v => v.pause());
    dialog.close();
  }
  if (closeDialogBtn) closeDialogBtn.addEventListener('click', closeRoomDetail);
  if (dialog) {
    dialog.addEventListener('click', e => { if (e.target === dialog) closeRoomDetail(); });
    dialog.addEventListener('close', () => { dialog.querySelectorAll('video').forEach(v => v.pause()); });
  }
  document.querySelectorAll('[data-open-room]').forEach(el => {
    el.addEventListener('click', () => openRoomDetail(Number(el.dataset.openRoom)));
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openRoomDetail(Number(el.dataset.openRoom));
        }
      });
    }
  });

  if (bookingForm) {
    const todayISO = new Date().toISOString().slice(0, 10);
    const checkin = bookingForm.querySelector('[name="checkin"]');
    const checkout = bookingForm.querySelector('[name="checkout"]');
    if (checkin && checkout) {
      checkin.min = todayISO;
      checkout.min = todayISO;
      checkin.addEventListener('change', () => { checkout.min = checkin.value || todayISO; });
    }
    bookingForm.addEventListener('submit', event => {
      event.preventDefault();
      if (OWNER_WHATSAPP_NUMBER.includes('X')) {
        alert('Please add the resort owner\u2019s WhatsApp number in OWNER_WHATSAPP_NUMBER inside assets/rooms/rooms.js.');
        return;
      }
      const f = new FormData(bookingForm);
      const roomName = document.getElementById('rd-title').textContent;
      const msg = [
        'BOOKING ENQUIRY \u2014 LE BAY BEACH RESORT',
        `Room: ${roomName}`,
        `Name: ${f.get('name')}`,
        `Guest WhatsApp: ${f.get('phone')}`,
        `Check-in: ${f.get('checkin')}`,
        `Check-out: ${f.get('checkout')}`,
        `Total members: ${f.get('members')}`,
        `Rooms required: ${f.get('rooms')}`,
        `Adults: ${f.get('adults') || 'Not specified'}`,
        `Children: ${f.get('children') || '0'}`,
        'Pets: No (resort does not allow pets)',
        `Special requests: ${f.get('requests') || 'None'}`,
        'Please confirm availability, rates and booking details.'
      ].join('\n');
      window.open(`https://wa.me/${OWNER_WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }

  /* ── Smooth Scroll Fallback for Editorial Room Bands ── */
  const supportsScrollTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  if (!supportsScrollTimeline && !prefersReduced.matches && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('is-rm-fallback');
    const bandObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in-view');
          bandObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    document.querySelectorAll('.room-band').forEach(b => bandObs.observe(b));
  }

  /* ── WebGL2 Large Centered 3D Hanging Room Ring ── */
  const stage = document.getElementById('rooms-stage');
  if (!galleryWrap || !stage) return;

  const T = {
    soften: 5.5, wheel: 32, hand: 145, snapAfter: 0.16,
    throwTime: 0.28, dragFrom: 6, tiltPerPx: 0.22, tiltMin: -42, tiltMax: 46,
    step: { ease: [0.45, 0, 0.12, 1], s: 1.2, extra: 0.16, max: 1.8 },
    open: { ease: [0.25, 1, 0.5, 1], s: 1.7, words: 0.95, veil: 1.2 },
    roll: { ease: [0.86, 0, 0.07, 1], s: 1.35, gap: 0.05 },
    back: { ease: [0.65, 0.04, 0.4, 1], s: 1.65, wait: 0.08, rollWait: 0.22, rollS: 1.3, gap: 0.05 },
    soak: { ease: [0.22, 0.24, 0.6, 0.84], s: 1.5, hover: 0.06, reach: 0.5, dry: 0.34, band: 0.26, wave: 0.03, lead: 0.56, wetIn: 0.14 },
    swing: { hz: 0.95, damp: 0.38, weight: 0.72, flareDamp: 0.72 },
    ripple: { hz: 2.3, damp: 0.32, weight: 0.08, s: 0.48, lean: 0.55 }
  };

  const FOV = 32 * Math.PI / 180;
  const LIGHT = { bg: '#f3efe6', ink: '#06265c', muted: '#536582', dots: '#cfc3af' };

  const TAU = Math.PI * 2;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const mod = (v, n) => ((v % n) + n) % n;
  const wrapAngle = a => mod(a + Math.PI, TAU) - Math.PI;
  const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const approach = (rate, dt) => 1 - Math.exp(-rate * dt);
  const pad = n => String(n).padStart(2, '0');
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255);
  const farness = a => smooth((Math.abs(a) - Math.PI * 0.62) / (Math.PI * 0.35));

  function cubicBezier([x1, y1, x2, y2]) {
    const at = (p1, p2, t) => 3 * (1 - t) * (1 - t) * t * p1 + 3 * (1 - t) * t * t * p2 + t * t * t;
    return x => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) {
        const mid = (lo + hi) / 2;
        if (at(x1, x2, mid) < x) lo = mid; else hi = mid;
      }
      return at(y1, y2, (lo + hi) / 2);
    };
  }
  const EASE = Object.fromEntries(['step', 'open', 'roll', 'back', 'soak'].map(k => [k, cubicBezier(T[k].ease)]));
  const seconds = s => prefersReduced.matches ? 0.01 : s;

  class SoftSpring {
    constructor(x = 0) { this.set(x); }
    set(x) { this.x = this.goal = x; this.v = 0; }
    follow(to, omega, dt) {
      if (prefersReduced.matches) return this.set(to);
      this.goal += (to - this.goal) * approach(T.soften, dt);
      this.v += (omega * omega * (this.goal - this.x) - 2 * omega * this.v) * dt;
      this.x += this.v * dt;
    }
  }

  class Timed {
    constructor(value = 0) { this.from = this.to = value; this.start = 0; this.length = 1; this.ease = EASE.open; }
    at(now) { return lerp(this.from, this.to, this.ease((now - this.start) / this.length)); }
    go(now, to, length, ease, wait = 0) {
      this.from = this.at(now);
      Object.assign(this, { to, length: seconds(length), ease, start: now + (prefersReduced.matches ? 0 : wait) });
    }
  }

  const PAGE_VS = `#version 300 es
    void main() {
      vec2 p = vec2(float((gl_VertexID & 1) * 4) - 1.0, float((gl_VertexID & 2) * 2) - 1.0);
      gl_Position = vec4(p, 0.999999, 1.0);
    }`;
  const PAGE_FS = `#version 300 es
    precision highp float;
    uniform vec2 uView;
    uniform float uDpr;
    uniform vec3 uBg;
    out vec4 colour;
    void main() {
      vec2 uv = gl_FragCoord.xy / (uView * uDpr);
      float glow = smoothstep(0.95, 0.15, length((uv - vec2(0.5, 0.48)) * vec2(1.15, 1.3)));
      float isDark = step(uBg.r + uBg.g + uBg.b, 0.6);
      vec3 topLight = vec3(0.965, 0.953, 0.925);
      vec3 botLight = vec3(0.914, 0.929, 0.953);
      vec3 topDark = vec3(0.032, 0.068, 0.152);
      vec3 botDark = vec3(0.014, 0.028, 0.066);
      vec3 base = mix(mix(botLight, topLight, uv.y), mix(botDark, topDark, uv.y), isDark);
      vec3 glowCol = mix(vec3(0.995, 0.988, 0.972), vec3(0.24, 0.34, 0.56), isDark);
      colour = vec4(mix(base, glowCol, glow * mix(0.45, 0.38, isDark)), 1.0);
    }`;

  const RAIL_VS = `#version 300 es
    layout(location = 0) in vec3 aPos;
    layout(location = 1) in vec2 aTone;
    uniform mat4 uVP;
    out vec2 vTone;
    void main() { vTone = aTone; gl_Position = uVP * vec4(aPos, 1.0); }`;
  const RAIL_FS = `#version 300 es
    precision highp float;
    uniform vec3 uBg, uInk, uDots;
    in vec2 vTone;
    out vec4 colour;
    void main() {
      vec3 tone = vTone.x < 0.5 ? uDots : (vTone.x < 1.5 ? uInk : uBg);
      colour = vec4(mix(tone, uBg, vTone.y), 1.0);
    }`;

  const PRINT_VS = `#version 300 es
    layout(location = 0) in vec2 aUv;
    uniform mat4 uVP;
    uniform float uBend, uRadius;
    uniform vec3 uBox, uCloth;
    out vec2 vUv;
    out vec3 vNormal;
    void main() {
      float loose = pow(aUv.y, 1.7);
      float along = uBox.x + (aUv.x - 0.5) * uBox.y + uCloth.x * loose;
      float t = along * uBend;
      vec3 p = vec3(along, 0.0, uRadius);
      vec3 n = vec3(0.0, 0.0, 1.0);
      if (abs(uBend) > 0.000001) {
        float h = sin(t * 0.5);
        p = vec3(sin(t) / uBend, 0.0, uRadius - 2.0 * h * h / uBend);
        n = vec3(sin(t), 0.0, cos(t));
      }
      p += n * uCloth.y * loose;
      p.y = -uBox.z * aUv.y + uCloth.z * aUv.y * aUv.y;
      vUv = aUv;
      vNormal = n;
      gl_Position = uVP * vec4(p, 1.0);
    }`;

  // Crisp, vivid image shader: images stay rich and clearly visible even while spinning!
  const PRINT_FS = `#version 300 es
    precision highp float;
    uniform sampler2D uNow, uNext;
    uniform vec4 uCropNow, uCropNext, uFrame;
    uniform vec3 uBox, uPaper, uBg;
    uniform float uShut, uPhase;
    uniform vec4 uSoak;
    uniform float uWave, uDpr;
    in vec2 vUv;
    in vec3 vNormal;
    out vec4 colour;

    vec3 photo(sampler2D image, vec4 crop, vec2 uv, vec2 dx, vec2 dy, float spread) {
      vec2 at = crop.xy + uv * crop.zw;
      vec2 gx = dx * crop.zw, gy = dy * crop.zw;
      if (spread < 1.05) return textureGrad(image, at, gx, gy).rgb;
      vec3 sum = vec3(0.0);
      float wide = 1.0 + (spread - 1.0) * 0.42;
      for (int i = 0; i < 10; i++) {
        float f = (float(i) + 0.5) / 10.0, angle = float(i) * 2.39996;
        vec2 off = vec2(cos(angle), sin(angle)) * sqrt(f) * (spread - 1.0) * 0.62;
        sum += textureGrad(image, at + gx * off.x + gy * off.y, gx * wide, gy * wide).rgb;
      }
      return sum / 10.0;
    }

    void main() {
      vec2 inner = (vUv - uFrame.xy) / uFrame.zw;
      vec2 dx = dFdx(inner), dy = dFdy(inner);
      float pxHigh = 1.0 / max(length(dFdy(vUv)), 0.00001) / uDpr;
      if (vUv.y > 1.0 - uShut) discard;

      vec2 shift = vec2(0.0);
      float spread = 1.0, oldShare = 1.0;
      if (uSoak.x > 0.0) {
        float aspect = uBox.y / uBox.z;
        vec2 v = vec2(vUv.x * aspect, vUv.y) - uSoak.yz;
        float far = max(length(v), 0.0001);
        float d = far - uSoak.w - uWave * sin(3.0 * atan(v.y, v.x + 0.0001) + uPhase * 0.5);
        float w = 1.0 - smoothstep(0.0, d > 0.0 ? 0.50 : 0.34, abs(d));
        float wet = w * w * uSoak.x;
        vec2 push = v / far * wet * 0.02;
        shift = vec2(push.x / aspect, push.y);
        spread = 1.0 + (exp2(wet * 3.7) - 1.0) * pxHigh / 600.0;
        oldShare = smoothstep(-0.26, 0.26, d);
      }
      vec2 uv = clamp(inner - shift, 0.0, 1.0);
      vec3 c = photo(uNow, uCropNow, uv, dx, dy, spread);
      if (uSoak.x > 0.0) c = mix(photo(uNext, uCropNext, uv, dx, dy, spread), c, oldShare);

      // Subtle ivory museum-print frame
      if (uFrame.z < 1.0) {
        vec2 e = abs(inner - 0.5) - 0.5;
        float paper = clamp(max(e.x / max(fwidth(inner.x), 0.00001), e.y / max(fwidth(inner.y), 0.00001)) + 0.5, 0.0, 1.0);
        c = mix(c, uPaper, paper);
      }

      // Crisp gentle lighting keeps every room image vibrant during rotation
      vec3 n = normalize(vNormal);
      float lit = gl_FrontFacing
        ? (0.93 + 0.09 * dot(n, normalize(vec3(-0.35, 0.3, 0.88))))
        : 0.72;
      c *= lit;
      if (!gl_FrontFacing) {
        // Keep back side clearly visible instead of washing out into flat grey
        c = mix(c, uBg, 0.22);
      }
      colour = vec4(c, 1.0);
    }`;

  class Renderer {
    constructor(canvas) {
      const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, depth: true });
      if (!gl) throw new Error('WebGL2 unavailable');
      this.gl = gl;
      this.page = this.program(PAGE_VS, PAGE_FS);
      this.rail = this.program(RAIL_VS, RAIL_FS);
      this.print = this.program(PRINT_VS, PRINT_FS);
      this.aniso = gl.getExtension('EXT_texture_filter_anisotropic');

      const COLS = 16, ROWS = 12, verts = [], index = [];
      for (let y = 0; y <= ROWS; y++) for (let x = 0; x <= COLS; x++) verts.push(x / COLS, y / ROWS);
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
        const a = y * (COLS + 1) + x, b = a + COLS + 1;
        index.push(a, a + 1, b, b, a + 1, b + 1);
      }
      this.indexCount = index.length;
      this.sheetVao = gl.createVertexArray();
      gl.bindVertexArray(this.sheetVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);

      this.railVao = gl.createVertexArray();
      this.railBuffer = gl.createBuffer();
      gl.bindVertexArray(this.railVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.railBuffer);
      gl.enableVertexAttribArray(0);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0);
      gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
      gl.bindVertexArray(null);

      gl.enable(gl.DEPTH_TEST);
      gl.frontFace(gl.CW);
    }

    program(vs, fs) {
      const gl = this.gl, p = gl.createProgram();
      for (const [type, source] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
        const s = gl.createShader(type);
        gl.shaderSource(s, source);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
        gl.attachShader(p, s);
      }
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      const u = {};
      for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
        const { name } = gl.getActiveUniform(p, i);
        u[name] = gl.getUniformLocation(p, name);
      }
      return { p, u };
    }

    texture(source) {
      const gl = this.gl, t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      if (typeof source === 'string') {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([...hex(source).map(v => v * 255), 255]));
      } else {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      }
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (this.aniso) gl.texParameterf(gl.TEXTURE_2D, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      return t;
    }

    useProgram({ p, u }, f) {
      const gl = this.gl;
      gl.useProgram(p);
      if (u.uView) gl.uniform2f(u.uView, f.w, f.h);
      if (u.uDpr) gl.uniform1f(u.uDpr, f.dpr);
      if (u.uBg) gl.uniform3fv(u.uBg, f.bg);
      if (u.uVP) gl.uniformMatrix4fv(u.uVP, false, f.vp);
      return u;
    }

    draw(f, prints, rail, railLength) {
      const gl = this.gl;
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      gl.disable(gl.DEPTH_TEST);
      this.useProgram(this.page, f);
      gl.bindVertexArray(null);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.DEPTH_TEST);

      let u = this.useProgram(this.print, f);
      gl.bindVertexArray(this.sheetVao);
      gl.uniform1i(u.uNow, 0);
      gl.uniform1i(u.uNext, 1);
      gl.uniform1f(u.uBend, f.bend);
      gl.uniform1f(u.uRadius, f.radius);
      gl.uniform1f(u.uPhase, f.phase);
      gl.uniform3fv(u.uPaper, f.paper);
      for (const p of prints) {
        gl.uniform3fv(u.uBox, p.box);
        gl.uniform3fv(u.uCloth, p.cloth);
        gl.uniform4fv(u.uFrame, p.frame);
        gl.uniform4fv(u.uCropNow, p.cropNow);
        gl.uniform4fv(u.uCropNext, p.cropNext);
        gl.uniform4fv(u.uSoak, p.soak);
        gl.uniform1f(u.uWave, p.wave);
        gl.uniform1f(u.uShut, p.shut);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, p.now.tex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, p.next.tex);
        gl.drawElements(gl.TRIANGLES, this.indexCount, gl.UNSIGNED_SHORT, 0);
      }
      gl.activeTexture(gl.TEXTURE0);

      u = this.useProgram(this.rail, f);
      gl.uniform3fv(u.uInk, f.ink);
      gl.uniform3fv(u.uDots, f.dots);
      gl.bindVertexArray(this.railVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.railBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, rail.subarray(0, railLength), gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.TRIANGLES, 0, railLength / 5);
    }
  }

  let renderer;
  try {
    renderer = new Renderer(stage);
  } catch (err) {
    console.warn('WebGL2 unavailable for 3D room ring; editorial cards remain visible below.', err);
    const nogl = document.getElementById('rm-nogl');
    if (nogl) nogl.hidden = true;
    galleryWrap.classList.add('is-ring-fallback');
    const fallback = document.createElement('div');
    fallback.className = 'ring-fallback';
    fallback.setAttribute('aria-label', 'Rotating room cards');
    const fallbackTrack = document.createElement('div');
    fallbackTrack.className = 'ring-fallback-track';
    fallback.appendChild(fallbackTrack);
    galleryWrap.appendChild(fallback);
    const fallbackRadius = window.innerWidth <= 720 ? 190 : 280;
    let fallbackAngle = 0;
    let fallbackIndex = 0;
    const fallbackCards = ROOMS.map((room, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'ring-fallback-card';
      card.style.transform = `rotateY(${index * 72}deg) translateZ(${fallbackRadius}px)`;
      card.setAttribute('aria-label', `View ${room.title}`);
      const image = document.createElement('img');
      image.src = room.cover;
      image.alt = room.title;
      const label = document.createElement('span');
      label.textContent = `${String(index + 1).padStart(2, '0')} / ${room.title}`;
      card.append(image, label);
      card.addEventListener('click', () => openRoomDetail(index));
      fallbackTrack.appendChild(card);
      return card;
    });
    const updateFallback = () => {
      fallbackTrack.style.transform = `rotateY(${fallbackAngle}deg)`;
      fallbackCards.forEach((card, index) => card.classList.toggle('is-front', index === fallbackIndex));
    };
    const stepFallback = dir => {
      fallbackIndex = (fallbackIndex + dir + ROOMS.length) % ROOMS.length;
      fallbackAngle -= dir * 72;
      updateFallback();
    };
    document.getElementById('ring-prev').addEventListener('click', () => stepFallback(-1));
    document.getElementById('ring-next').addEventListener('click', () => stepFallback(1));
    updateFallback();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const fallbackTimer = window.setInterval(() => stepFallback(1), 4200);
      fallback.addEventListener('pointerenter', () => window.clearInterval(fallbackTimer));
    }
    return;
  }

  const el = {
    numbers: document.getElementById('rooms-numbers'),
    project: document.getElementById('rm-project'),
    thumbs: document.getElementById('rm-thumbs'),
    back: document.getElementById('rm-back'),
    openMedia: document.getElementById('rm-open-media'),
    viewDetails: document.getElementById('rm-view-details'),
    prev: document.getElementById('ring-prev'),
    next: document.getElementById('ring-next'),
    count: document.getElementById('rm-count'),
    title: document.getElementById('rm-title').firstElementChild,
    fields: Object.fromEntries(Array.from(document.querySelectorAll('[data-project]')).map(n => [n.dataset.project, n]))
  };
  el.project.querySelectorAll('.rm-line').forEach((line, i) => line.style.setProperty('--i', i));

  const items = ROOMS.map((r, idx) => ({
    ...r,
    index: idx,
    tex: renderer.texture(r.tone),
    texDay: null,
    texNight: null,
    iw: 1340,
    ih: 890,
    iwDay: 1340, ihDay: 890,
    iwNight: 1340, ihNight: 890,
    thumb: r.cover,
    centre: 0, bw: 1, bh: 1, sway: 0, swayV: 0, flare: 0, flareV: 0, hidden: 0,
    roll: new Timed(0),
    show: { current: idx, next: -1, want: idx, start: 0, wishedAt: 0, slot: 0 }
  }));

  function syncRoomTextures() {
    const isNight = document.documentElement.getAttribute('data-theme') === 'night';
    items.forEach(item => {
      if (isNight && item.texNight) {
        item.tex = item.texNight;
        item.iw = item.iwNight;
        item.ih = item.ihNight;
        item.thumb = item.nightCover || item.cover;
      } else if (item.texDay) {
        item.tex = item.texDay;
        item.iw = item.iwDay;
        item.ih = item.ihDay;
        item.thumb = item.cover;
      }
    });
    // Also swap editorial room band images between day and night photos
    document.querySelectorAll('.room-band-media img[data-day]').forEach(img => {
      const target = isNight ? img.dataset.night : img.dataset.day;
      if (target && img.getAttribute('src') !== target) img.setAttribute('src', target);
    });
    render();
  }

  items.forEach(item => {
    const imgDay = new Image();
    imgDay.onload = () => {
      item.texDay = renderer.texture(imgDay);
      item.iwDay = imgDay.naturalWidth || 1340;
      item.ihDay = imgDay.naturalHeight || 890;
      syncRoomTextures();
    };
    imgDay.src = item.cover;

    if (item.nightCover) {
      const imgNight = new Image();
      imgNight.onload = () => {
        item.texNight = renderer.texture(imgNight);
        item.iwNight = imgNight.naturalWidth || 1340;
        item.ihNight = imgNight.naturalHeight || 890;
        syncRoomTextures();
      };
      imgNight.src = item.nightCover;
    }
  });

  let now = 0;
  let userPausedAuto = false;
  let hoveringStage = false;
  const view = { w: 1, h: 1, dpr: 1, scale: 1, unit: 1, H0: 1, radius: 1, total: 1, near: 1, tier: 'wide', dots: [] };
  const turn = { target: 0, goal: 0, x: 0, v: 0, pos: 0, glides: [], mode: 'free', wheelAt: -1 };
  const camera = { pitch: new SoftSpring(), lift: new SoftSpring(), dist: new SoftSpring(), zoom: new SoftSpring(1), height: new SoftSpring(1), tilt: 0 };
  const shot = { pitch: 0, dist: 1, lift: 0, shift: 0, pan: 0, flat: 0, bend: 0, zoom: 1 };
  const project = { open: false, since: 0, words: false, focus: 0, rest: 0, progress: new Timed(0), veilA: 0, veil: 0, veilOnOpen: 0 };
  const ripple = { x: 0, v: 0, history: new Float32Array(256), head: 0, rate: 120, prev: null, before: null };
  const hand = { down: false, dragging: false, id: -1, x: 0, y: 0, pos: 0, tilt: 0 };
  let shownIndex = -1;

  function layout() {
    view.w = galleryWrap.clientWidth || innerWidth;
    view.h = galleryWrap.clientHeight || innerHeight;
    view.dpr = Math.min(2, devicePixelRatio || 1);
    stage.width = Math.round(view.w * view.dpr);
    stage.height = Math.round(view.h * view.dpr);

    const { w, h } = view;
    view.tier = w / h <= 1.05 ? 'tall' : (h <= 560 || w <= 860 ? 'short' : 'wide');
    // Generous scale so the ring is large, bold, and clearly visible on mobile AND desktop!
    view.scale = view.tier === 'tall'
      ? Math.min(h * 0.44 / 290, w / 345)
      : Math.min(h * 0.44 / 290, w / 1020);
    view.H0 = 290 * view.scale;
    view.unit = Math.max(view.scale, 0.72);
    view.near = h / 2 / Math.tan(FOV / 2);

    let x = 0;
    items.forEach(item => {
      item.bh = item.h * view.scale;
      item.bw = item.w * view.scale;
      item.centre = x + item.bw / 2;
      x += item.bw + item.gap * view.scale;
    });
    view.total = x;
    view.radius = view.total / TAU;
    shot.bend = (1 - shot.flat) / view.radius;

    view.dots = [];
    items.forEach((item, i) => {
      const next = i + 1 < items.length ? items[i + 1].centre : items[0].centre + view.total;
      const n = Math.max(1, Math.round((next - item.centre) / (18 * view.unit)));
      for (let j = 0; j < n; j++) view.dots.push(item.centre + (next - item.centre) * j / n);
    });
    ripple.prev = ripple.before = null;
  }

  function thumbSize() {
    const css = getComputedStyle(el.thumbs);
    return { w: parseFloat(css.getPropertyValue('--w')) || 52, h: parseFloat(css.getPropertyValue('--h')) || 36, gap: parseFloat(css.getPropertyValue('--gap')) || 8 };
  }
  let thumbBox = { w: 52, h: 36, gap: 8 };

  function projectView(width, height, zoom) {
    const { w, h, tier, unit } = view;
    if (tier === 'wide') {
      const z = zoom ?? Math.max(0.1, Math.min(h * 0.54 / height, w * 0.42 / width));
      return { zoom: z, cx: w * 0.29, top: h / 2 - z * (height / 2 + 8 * unit) };
    }
    const z = zoom ?? Math.min(h * 0.36 / height, w * 0.78 / width);
    return { zoom: z, cx: w / 2, top: Math.max(96, h * 0.16) };
  }

  function setProjectView(item) {
    camera.zoom.set(projectView(item.bw, item.bh).zoom);
    camera.height.set(item.bh);
  }

  // Centered vertically between the "Our Rooms" title and bottom caption!
  function ringView(pitch) {
    const p = pitch * Math.PI / 180, { radius, near, H0, w, h, tier } = view;
    const steep = 1 - Math.cos(p), half = Math.tan(FOV / 2);
    const tall = (2 * radius * Math.abs(Math.sin(p)) + H0 * Math.cos(p)) / (0.76 * 2 * half);
    const broad = tier === 'tall'
      ? (2 * radius) / (1.02 * 2 * half * w / h)
      : (2 * radius) / (0.86 * 2 * half * w / h);
    return {
      lift: -H0 * (tier === 'tall' ? (0.44 - 0.24 * steep) : (0.48 - 0.28 * steep)),
      shift: -0.02 * h * (1 - steep),
      dist: Math.max(radius + near * (tier === 'tall' ? 0.78 : 0.92), tall, broad)
    };
  }

  function resetCamera(pitch) {
    const r = ringView(pitch);
    camera.pitch.set(pitch);
    camera.lift.set(r.lift);
    camera.dist.set(r.dist);
  }

  function along(q) {
    const n = items.length, k = Math.floor(q), i = mod(k, n), laps = Math.floor(k / n);
    const here = items[i].centre, next = i + 1 < n ? items[i + 1].centre : items[0].centre + view.total;
    return laps * view.total + here + (next - here) * (q - k);
  }
  const pxPerPrint = () => { const k = Math.floor(turn.pos); return along(k + 1) - along(k); };
  const queued = () => turn.glides.reduce((sum, g) => sum + g.by, 0);
  const destination = () => turn.target + queued();

  function glide(by) {
    turn.mode = 'free';
    if (Math.abs(by) < 0.0001) return;
    const s = Math.min(T.step.max, T.step.s + T.step.extra * Math.max(0, Math.abs(by) - 1));
    turn.glides.push({ by, start: now, s: seconds(s) });
  }

  function land(thrown) {
    const rest = queued();
    let to = Math.round(turn.target + rest);
    if (thrown && Math.abs(turn.v) > 0.35) {
      const way = Math.sign(turn.v), carry = turn.x + turn.v * T.throwTime;
      to = Math.round((way > 0 ? Math.max(carry, turn.goal) : Math.min(carry, turn.goal)) + rest);
      if ((to - rest - turn.x) * way < 0.14 * Math.abs(turn.v)) to += way;
    }
    turn.target = to - rest;
    turn.mode = 'free';
  }

  function fillProject(i) {
    const item = items[i];
    el.fields.number.textContent = `ROOM ${pad(i + 1)} / ${pad(items.length)}`;
    el.fields.title.textContent = item.title;
    el.fields.occupancy.textContent = item.occupancy;
    el.fields.rooms.textContent = item.countLabel;
    el.fields.guests.textContent = item.maxGuests;
    el.fields.beds.textContent = item.extraBeds;
    [el.fields.a.textContent, el.fields.b.textContent, el.fields.c.textContent] = item.shortNote;
  }

  function openPrint(i) {
    const n = items.length;
    let by = mod(i - mod(Math.round(destination()), n), n);
    if (by > n / 2) by -= n;

    userPausedAuto = true;
    fillProject(i);
    document.body.classList.add('rm-project-open');
    thumbBox = thumbSize();
    if (project.progress.at(now) < 0.02) setProjectView(items[i]);
    Object.assign(project, { open: true, since: now, words: false, focus: i, veilOnOpen: project.veil });
    project.progress.go(now, 1, T.open.s, EASE.open);
    rollPrints(true);
    project.rest = Math.round(destination()) + by;
    glide(project.rest - destination());

    el.project.classList.remove('shown');
    el.thumbs.classList.remove('shown');
    el.project.inert = el.thumbs.inert = false;
    el.thumbs.replaceChildren();
    items.forEach((it, idx) => {
      const b = document.createElement('button');
      b.dataset.index = idx;
      b.setAttribute('aria-label', `Show ${it.title}`);
      b.style.setProperty('--i', idx);
      b.style.backgroundImage = `url("${it.thumb}")`;
      b.classList.toggle('active', idx === items[i].show.want);
      b.addEventListener('pointerenter', () => wishPhoto(idx));
      b.addEventListener('pointerleave', () => dropWish(idx));
      b.addEventListener('click', () => wishPhoto(idx, true));
      el.thumbs.append(b);
    });
  }

  function closeProject() {
    if (!project.open) return;
    wishPhoto(project.focus, true);
    if (project.progress.at(now) > 0.999) resetCamera(0);
    project.open = false;
    userPausedAuto = false;
    document.body.classList.remove('rm-project-open');
    camera.tilt = 0;
    el.project.classList.remove('shown');
    el.thumbs.classList.remove('shown');
    el.project.inert = el.thumbs.inert = true;
    land(false);
    project.progress.go(now, 0, T.back.s, EASE.back, T.back.wait);
    rollPrints(false);
  }

  function rollPrints(up) {
    const home = items[project.focus].centre;
    const distance = item => Math.abs(wrapAngle((item.centre - home) / view.radius));
    [...items].sort((a, b) => distance(a) - distance(b)).forEach((item, rank) => {
      const step = Math.min(rank, 6);
      if (up) item.roll.go(now, item === items[project.focus] ? 0 : 1, T.roll.s, EASE.roll, step * T.roll.gap);
      else item.roll.go(now, 0, T.back.rollS, EASE.back, T.back.rollWait + step * T.back.gap);
    });
  }

  function wishPhoto(index, sure = false) {
    if (!project.open) return;
    const s = items[project.focus].show;
    if (index !== s.want) { s.want = index; s.wishedAt = now; }
    if (sure) s.wishedAt = Math.min(s.wishedAt, now - T.soak.hover);
    Array.from(el.thumbs.children).forEach(b => b.classList.toggle('active', +b.dataset.index === s.want));
  }

  function dropWish(index) {
    if (!project.open) return;
    const s = items[project.focus].show;
    if (s.want !== index || now - s.wishedAt >= T.soak.hover) return;
    s.want = s.next >= 0 ? s.next : s.current;
    Array.from(el.thumbs.children).forEach(b => b.classList.toggle('active', +b.dataset.index === s.want));
  }

  let autoSpinTimer = 0;

  function update(dt) {
    now += dt;
    const n = items.length;

    // Gentle auto-advance when idle so the ring gracefully spins through every room
    if (!prefersReduced.matches && !project.open && !hand.down && !hoveringStage && !userPausedAuto && turn.glides.length === 0) {
      autoSpinTimer += dt;
      if (autoSpinTimer > 4.2) {
        autoSpinTimer = 0;
        glide(1);
      }
    } else {
      autoSpinTimer = 0;
    }

    if (turn.mode === 'wheel' && now - turn.wheelAt > T.snapAfter) land(false);
    const dragging = turn.mode === 'drag';
    turn.goal = dragging || prefersReduced.matches ? turn.target : turn.goal + (turn.target - turn.goal) * approach(T.soften, dt);
    const k = dragging ? T.hand : T.wheel;
    turn.v += (k * (turn.goal - turn.x) - 2 * Math.sqrt(k) * turn.v) * dt;
    turn.x += turn.v * dt;
    if (prefersReduced.matches) { turn.x = turn.goal; turn.v = 0; }
    let gliding = 0;
    turn.glides = turn.glides.filter(g => {
      const p = (now - g.start) / g.s;
      if (p < 1) { gliding += g.by * EASE.step(p); return true; }
      turn.target += g.by; turn.goal += g.by; turn.x += g.by;
      return false;
    });
    turn.pos = turn.x + gliding;

    const p = project.progress.at(now);
    if (!project.open && p < 0.02) project.focus = mod(Math.round(turn.pos), n);
    const focus = items[project.focus];
    if (p < 0.02) setProjectView(focus);
    else {
      camera.zoom.follow(projectView(focus.bw, focus.bh).zoom, 3.5, dt);
      camera.height.follow(focus.bh, 3.5, dt);
    }

    camera.pitch.follow(camera.tilt, 5, dt);
    const ring = ringView(camera.pitch.x);
    camera.lift.follow(ring.lift, 3.2, dt);
    camera.dist.follow(ring.dist, 3, dt);

    const close = projectView(focus.bw, camera.height.x, camera.zoom.x);
    shot.zoom = close.zoom;
    shot.pitch = lerp(camera.pitch.x, 0, p) * Math.PI / 180;
    shot.dist = lerp(camera.dist.x, view.radius + view.near / close.zoom, p);
    shot.lift = lerp(camera.lift.x, (close.top - view.h / 2) / close.zoom, p);
    shot.pan = lerp(0, (view.w / 2 - close.cx) / close.zoom, p);
    shot.shift = lerp(ring.shift, 0, p);
    shot.flat = p * p;
    shot.bend = clamp(1 - shot.flat, 0, 1) / view.radius;

    const veilTo = project.open ? Math.max(smooth((now - project.since) / T.open.veil), project.veilOnOpen) : clamp(shot.flat * 14, 0, 1);
    const veilRate = approach(veilTo > project.veil ? 9 : 2.4, dt);
    project.veilA += (veilTo - project.veilA) * veilRate;
    project.veil += (project.veilA - project.veil) * veilRate;

    if (project.open && !project.words && now - project.since > seconds(T.open.words)) {
      project.words = true;
      el.project.classList.add('shown');
      el.thumbs.classList.add('shown');
    }

    items.forEach((item, i) => {
      const s = item.show;
      if (s.next >= 0 && now - s.start >= seconds(T.soak.s)) { s.current = s.next; s.next = -1; }
      if (s.next < 0 && s.want !== s.current && now - s.wishedAt >= T.soak.hover) {
        Object.assign(s, { next: s.want, start: now, slot: mod(s.want - i, n) });
      }
    });

    updatePaper(along(turn.pos), dt);

    const front = project.open && now - project.since > T.open.s ? project.focus : mod(Math.round(turn.pos), n);
    if (front !== shownIndex) showCaption(front);
  }

  function updatePaper(x, dt) {
    if (ripple.before !== null && !prefersReduced.matches) {
      const accel = clamp((x - 2 * ripple.prev + ripple.before) / (dt * dt), -28000, 28000);
      const spin = (x - ripple.prev) / dt / view.radius;
      for (const item of items) {
        const w = TAU * T.swing.hz * Math.sqrt(view.H0 / item.bh);
        item.swayV += (accel * T.swing.weight - w * w * item.sway - 2 * T.swing.damp * w * item.swayV) * dt;
        item.sway = clamp(item.sway + item.swayV * dt, -item.bh * 0.45, item.bh * 0.45);
        item.flareV += (spin * spin * view.radius - w * w * item.flare - 2 * T.swing.flareDamp * w * item.flareV) * dt;
        item.flare = clamp(item.flare + item.flareV * dt, 0, item.bh * 0.65);
      }
      const w = TAU * T.ripple.hz;
      ripple.v += (accel * T.ripple.weight - w * w * ripple.x - 2 * T.ripple.damp * w * ripple.v) * dt;
      ripple.x += ripple.v * dt;
    }
    ripple.before = ripple.prev;
    ripple.prev = x;
    ripple.head = (ripple.head + 1) % ripple.history.length;
    ripple.history[ripple.head] = ripple.x;
    ripple.rate = 1 / dt;
  }

  function showCaption(i) {
    const first = shownIndex < 0;
    shownIndex = i;
    el.count.textContent = `${pad(i + 1)} / ${pad(items.length)}`;
    el.title.textContent = items[i].title;
    if (!first && !prefersReduced.matches) {
      el.title.animate([{ transform: 'translateY(105%)' }, { transform: 'none' }], { duration: 750, easing: 'cubic-bezier(.16, 1, .3, 1)' });
    }
    Array.from(el.numbers.children).forEach((node, k) => {
      node.className = k === i ? 'rm-ink' : 'rm-muted';
    });
  }

  const matrix = new Float32Array(16);
  function buildMatrix() {
    const c = Math.cos(shot.pitch), s = Math.sin(shot.pitch), f = 1 / Math.tan(FOV / 2), fx = f * view.h / view.w;
    const ex = shot.pan, ey = shot.lift + s * shot.dist, ez = c * shot.dist;
    const n = 20, far = 16000, a = (far + n) / (n - far), b = 2 * far * n / (n - far);
    const ty = -(c * ey - s * ez), tz = -(s * ey + c * ez);
    const d = 2 * shot.shift / view.h;
    matrix.set([fx, 0, 0, 0, 0, f * c + d * s, a * s, -s, 0, -f * s + d * c, a * c, -c, -fx * ex, f * ty + d * tz, a * tz + b, -tz]);
  }

  function railPoint(x, y, out = 0) {
    if (shot.bend < 0.000001) return [x, y, view.radius + out];
    const t = x * shot.bend, s = Math.sin(t), h = Math.sin(t / 2);
    return [s / shot.bend + s * out, y, view.radius - 2 * h * h / shot.bend + Math.cos(t) * out];
  }

  function toScreen([x, y, z]) {
    const m = matrix, w = m[3] * x + m[7] * y + m[11] * z + m[15];
    return {
      x: ((m[0] * x + m[4] * y + m[8] * z + m[12]) / w + 1) * view.w / 2,
      y: (1 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w) * view.h / 2,
      w
    };
  }

  function outline(x, width, height) {
    const top = [], bottom = [];
    for (let i = 0; i <= 4; i++) {
      const a = x + (i / 4 - 0.5) * width;
      top.push(toScreen(railPoint(a, 0)));
      bottom.push(toScreen(railPoint(a, -height)));
    }
    return top.concat(bottom.reverse());
  }

  function depthInside(points, x, y) {
    let inside = false, best = Infinity;
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
      const a = points[i], b = points[j];
      if ((a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) inside = !inside;
      const dx = b.x - a.x, dy = b.y - a.y, t = clamp(((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1);
      best = Math.min(best, Math.hypot(x - a.x - dx * t, y - a.y - dy * t));
    }
    return inside ? best : -best;
  }

  function printAt(x, y) {
    const centre = along(turn.pos);
    let hit = -1, best = 0.15;
    items.forEach((item, i) => {
      const a = wrapAngle((item.centre - centre) / view.radius), facing = Math.cos(a);
      if (facing < best || item.roll.at(now) > 0.9) return;
      if (depthInside(outline(a * view.radius, item.bw, item.bh), x, y) >= 0) { hit = i; best = facing; }
    });
    return hit;
  }

  let railData = new Float32Array(0), railLength = 0;
  function railShape(points, kind, pale, out) {
    const p = points.map(([x, y]) => railPoint(x, y, out));
    for (let i = 1; i + 1 < p.length; i++) {
      for (const v of [p[0], p[i], p[i + 1]]) {
        railData[railLength++] = v[0]; railData[railLength++] = v[1]; railData[railLength++] = v[2];
        railData[railLength++] = kind; railData[railLength++] = pale;
      }
    }
  }

  function clipAcross(points, edge, keepRight) {
    const kept = [], inside = p => keepRight ? p[0] >= edge : p[0] <= edge;
    points.forEach((a, i) => {
      const b = points[(i + 1) % points.length];
      if (inside(a)) kept.push(a);
      if (inside(a) !== inside(b)) kept.push([edge, lerp(a[1], b[1], (edge - a[0]) / (b[0] - a[0]))]);
    });
    return kept;
  }

  const DOT = Array.from({ length: 10 }, (_, i) => [Math.cos(TAU * i / 10), Math.sin(TAU * i / 10)]);
  function buildRail(centre) {
    const u = view.unit, size = 6.2 * u, half = 7.6 * u, middle = 13 * u;
    const need = (view.dots.length + 3) * 10 * 3 * 5 * 2;
    if (railData.length < need) railData = new Float32Array(need);
    railLength = 0;
    const last = ripple.history.length - 1;
    for (const dot of view.dots) {
      const x = mod(dot - centre + view.total / 2, view.total) - view.total / 2, a = x / view.radius;
      const ago = Math.min(last, Math.round(Math.abs(a) / Math.PI * T.ripple.s * ripple.rate));
      const lean = Math.tanh(ripple.history[mod(ripple.head - ago, last + 1)]) * 0.9 * T.ripple.lean * size;
      const points = DOT.map(([px, py]) => [x + px * size / 2 + lean * (py + 1) / 2, middle + py * size / 2]);
      railShape(points, 0, project.veil * farness(a), 0);
      if (Math.abs(x) < half + size + Math.abs(lean)) {
        const inWindow = clipAcross(clipAcross(points, -half, true), half, false);
        if (inWindow.length > 2) railShape(inWindow, 2, 0, 3.5);
      }
    }
    railShape([[-half, middle - half], [half, middle - half], [half, middle + half], [-half, middle + half]], 1, 0, 1.5);
    const hole = half - 3.2 * u;
    railShape([[-hole, middle - hole], [hole, middle - hole], [hole, middle + hole], [-hole, middle + hole]], 2, 0, 2.5);
  }

  const BG = hex(LIGHT.bg);
  const INK = hex(LIGHT.ink);
  const DOTS = hex(LIGHT.dots);
  const PAPER = hex('#fdfbf6');
  const NIGHT_BG = hex('#050b19');
  const NIGHT_INK = hex('#f3efe6');
  const NIGHT_DOTS = hex('#3b5582');
  const NIGHT_PAPER = hex('#142341');

  function coverCrop(photo, aspect) {
    const own = photo.iw / photo.ih;
    const w = own > aspect ? aspect / own : 1, h = own > aspect ? 1 : own / aspect;
    return [(1 - w) * photo.fx, (1 - h) * photo.fy, w, h];
  }

  function soakFor(item, s) {
    const { w, h, gap } = thumbBox, z = shot.zoom, k = T.soak;
    const e = EASE.soak((now - s.start) / seconds(k.s)), aspect = item.bw / item.bh;
    const x = (s.slot * (w + gap) + w / 2) / z / item.bh, y = 1 + (16 + h / 2) / z / item.bh;
    const nearest = Math.hypot(Math.max(0, x - aspect), y - 1);
    const furthest = Math.max(Math.hypot(x, y), Math.hypot(aspect - x, y));
    return { soak: [Math.max(0.0001, smooth((now - s.start) / k.wetIn)), x, y, lerp(nearest - k.reach * k.lead - k.wave, furthest + k.dry + k.wave + 0.01, e)], wave: k.wave * (1 - 0.7 * e) };
  }

  let lastRender = 0;
  let lastRingBottomPx = -1;
  function render() {
    buildMatrix();
    const centre = along(turn.pos), { radius } = view, prints = [], fronts = [];

    items.forEach((item, i) => {
      const a = wrapAngle((item.centre - centre) / radius), x = a * radius;
      const shut = Math.max(item.roll.at(now), project.veil * farness(a));
      item.angle = a;
      item.shut = shut;
      if (shut >= 0.993) return;

      const face = clamp((Math.cos(a * (1 - shot.flat)) - 0.08) / 0.3, 0, 1);
      if (face > 0) {
        const points = outline(x, item.bw, item.bh * (1 - clamp(shut, 0, 1)));
        if (points.every(p => p.w > 0)) fronts.push({ i, points, face, w: (points[0].w + points[4].w) / 2 });
      }

      const swayMax = item.bh * 0.16, flareMax = item.bh * 0.28;
      const sway = swayMax * Math.tanh(item.sway / swayMax), flare = flareMax * Math.tanh(item.flare / flareMax);
      const side = 0.024, top = item.bw * side / item.bh;
      const frame = [side, top, 1 - side * 2, 1 - top * 2.15];
      const aspect = item.bw * frame[2] / (item.bh * frame[3]);
      const s = item.show, current = items[s.current], next = s.next >= 0 ? items[s.next] : current;
      const wet = s.next >= 0 ? soakFor(item, s) : { soak: [0, 0, 0, 0], wave: 0 };

      prints.push({
        box: [x, item.bw, item.bh],
        cloth: [sway, flare, (sway * sway + flare * flare) / (2 * item.bh) * 0.7],
        frame, shut, now: current, next,
        cropNow: coverCrop(current, aspect), cropNext: coverCrop(next, aspect),
        soak: wet.soak, wave: wet.wave
      });
    });

    drawNumbers(fronts, clamp(now - lastRender, 0, 0.1));
    lastRender = now;

    // Expose exact bottom edge of the projected front-facing room images so the
    // room name + Inspect button dock right below the ring animation (no overlap).
    if (!project.open) {
      let lowest = 0;
      for (const f of fronts) {
        if (f.face < 0.2) continue;
        for (const p of f.points) if (p.y > lowest) lowest = p.y;
      }
      const rounded = Math.round(lowest);
      if (rounded > view.h * 0.3 && rounded < view.h * 0.85 && rounded !== lastRingBottomPx) {
        lastRingBottomPx = rounded;
        galleryWrap.style.setProperty('--rm-ring-bottom', rounded + 'px');
      }
    }

    if (project.open || shot.flat > 0.02) {
      const item = items[project.focus];
      const corner = toScreen(railPoint(item.angle * radius - item.bw / 2, -item.bh));
      el.thumbs.style.transform = `translate3d(${Math.max(16, corner.x)}px, ${Math.min(view.h - 72, corner.y + 16)}px, 0)`;
    }

    buildRail(centre);
    const isNightMode = document.documentElement.getAttribute('data-theme') === 'night';
    renderer.draw({
      w: view.w, h: view.h, dpr: view.dpr, vp: matrix, bend: shot.bend, radius,
      paper: isNightMode ? NIGHT_PAPER : PAPER, phase: now * 1.4,
      bg: isNightMode ? NIGHT_BG : BG, ink: isNightMode ? NIGHT_INK : INK, dots: isNightMode ? NIGHT_DOTS : DOTS
    }, prints, railData, railLength);
  }

  function drawNumbers(fronts, dt) {
    const u = view.unit;
    items.forEach((item, i) => {
      const node = el.numbers.children[i], a = item.angle;
      const p = toScreen(railPoint(a * view.radius - item.bw / 2 + 8 * u, 28 * u));
      const clear = p.w > 0 && p.x > 6 && p.y > 120 && p.x < view.w - 22 && p.y < view.h - 10;
      let behind = 0;
      if (clear) {
        for (const f of fronts) {
          const nearer = clamp((p.w - f.w - 4) / 60, 0, 1);
          if (f.i === i || !nearer) continue;
          behind = Math.max(behind, smooth((depthInside(f.points, p.x + 7, p.y) + 6) / 16) * f.face * nearer);
        }
      }
      item.hidden += (behind - item.hidden) * approach(11, dt);
      const facing = smooth((Math.cos(a * (1 - shot.flat)) + 0.25) / 0.65);
      const opacity = clear ? lerp(0.32, 1, facing) * (1 - clamp(item.shut, 0, 1)) * (1 - item.hidden) : 0;
      node.style.opacity = opacity.toFixed(3);
      node.style.visibility = opacity < 0.004 ? 'hidden' : '';
      if (clear) node.style.transform = `translate3d(${p.x.toFixed(2)}px, ${(p.y - 8).toFixed(2)}px, 0)`;
    });
  }

  /* Pointer & UI Controls */
  galleryWrap.addEventListener('pointerenter', () => { hoveringStage = true; });
  galleryWrap.addEventListener('pointerleave', () => { hoveringStage = false; });

  stage.addEventListener('pointerdown', e => {
    if (e.button !== 0 || hand.down) return;
    try { stage.setPointerCapture(e.pointerId); } catch {}
    Object.assign(hand, { down: true, dragging: false, id: e.pointerId, x: e.clientX, y: e.clientY, pos: turn.target, tilt: camera.tilt });
  });
  stage.addEventListener('pointermove', e => {
    if (!hand.down || e.pointerId !== hand.id) return;
    const dx = e.clientX - hand.x, dy = e.clientY - hand.y;
    if (!hand.dragging && Math.hypot(dx, dy) > T.dragFrom) {
      hand.dragging = true;
      turn.mode = 'drag';
      stage.classList.add('dragging');
    }
    if (!hand.dragging) return;
    if (!project.open) {
      turn.target = hand.pos - dx / pxPerPrint();
      camera.tilt = clamp(hand.tilt + dy * T.tiltPerPx, T.tiltMin, T.tiltMax);
    }
  });
  function release(e, lost) {
    if (!hand.down || e.pointerId !== hand.id) return;
    hand.down = false;
    stage.classList.remove('dragging');
    if (hand.dragging) {
      if (!project.open) land(true);
    } else if (!lost) {
      if (project.open) closeProject();
      else {
        const rect = stage.getBoundingClientRect();
        const hit = printAt(e.clientX - rect.left, e.clientY - rect.top);
        if (hit >= 0) openPrint(hit);
      }
    }
    hand.dragging = false;
  }
  stage.addEventListener('pointerup', e => release(e, false));
  stage.addEventListener('pointercancel', e => release(e, true));

  el.prev.addEventListener('click', () => { autoSpinTimer = 0; glide(Math.round(destination()) - 1 - destination()); });
  el.next.addEventListener('click', () => { autoSpinTimer = 0; glide(Math.round(destination()) + 1 - destination()); });
  el.back.addEventListener('click', closeProject);
  el.openMedia.addEventListener('click', () => {
    const focus = project.focus;
    closeProject();
    openRoomDetail(focus);
  });
  el.viewDetails.addEventListener('click', () => openPrint(mod(Math.round(destination()), items.length)));

  stage.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeProject(); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); glide(Math.round(destination()) + 1 - destination()); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); glide(Math.round(destination()) - 1 - destination()); }
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (project.open) closeProject(); else openPrint(mod(Math.round(destination()), items.length));
    }
  });

  el.numbers.replaceChildren(...items.map((_, i) => {
    const node = document.createElement('span');
    node.textContent = pad(i + 1);
    node.className = 'rm-muted';
    return node;
  }));

  layout();
  fillProject(0);
  setProjectView(items[0]);
  resetCamera(0);
  update(1 / 120);
  render();

  window.addEventListener('lebay:themechange', () => {
    syncRoomTextures();
  });

  window.addEventListener('resize', () => {
    layout();
    resetCamera(camera.pitch.x);
    setProjectView(items[project.focus]);
    update(1 / 120);
    render();
  });

  mobileGalleryMq.addEventListener('change', () => {
    syncGalleryMode();
    lastRingBottomPx = -1;
    layout();
    resetCamera(camera.pitch.x);
    setProjectView(items[project.focus]);
    update(1 / 120);
    render();
  });

  // Gentle scroll-linked rotation impulse when scrolling through the rooms stage
  let lastScrollY = window.scrollY;
  let isVisible = false;
  let rafId = 0;
  let last = performance.now();

  window.addEventListener('scroll', () => {
    const dy = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    if (isVisible && !project.open && !hand.down && !prefersReduced.matches && Math.abs(dy) < 180) {
      turn.target += dy * 0.0012;
      turn.mode = 'free';
    }
  }, { passive: true });

  function tick(t) {
    if (!isVisible) { rafId = 0; return; }
    rafId = requestAnimationFrame(tick);
    const dt = clamp((t - last) / 1000, 1 / 240, 1 / 30);
    last = t;
    update(dt / 2);
    update(dt / 2);
    render();
  }

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      isVisible = entries.some(e => e.isIntersecting);
      if (isVisible && !rafId) {
        last = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }, { threshold: 0.01 });
    obs.observe(galleryWrap);
  } else {
    isVisible = true;
    rafId = requestAnimationFrame(tick);
  }
})();
