/**
 * ============================================================
 *  GRUPO SOLUCIONES ÉLITE — app.js
 *  Mini 5 Pro flotante · Mouse parallax · Scroll animations
 *  Counter · FAQ accordion · WhatsApp · Nav · Cursor glow
 * ============================================================
 */

'use strict';

/* ── Helpers ────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const lerp = (a, b, t) => a + (b - a) * t;

/* ── SVG Icon Map ───────────────────────────────────────── */
const ICONS = {
  camera: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 00-2 2v9a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  leaf: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 22c5.333-5.333 8-10.667 8-16a8 8 0 0112 0c0 5.333-2.667 10.667-8 16"/><path d="M2 22l10-10"/></svg>`,
  inspect: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`,
  map: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,
  home: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  shield: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  award: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  rocket: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
  database: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  lightning: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  building: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="2" width="18" height="20" rx="1"/><path d="M9 22V12h6v10"/><rect x="7" y="6" width="3" height="3"/><rect x="14" y="6" width="3" height="3"/><rect x="7" y="13" width="3" height="3"/><rect x="14" y="13" width="3" height="3"/></svg>`,
  sun: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  target: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  eye: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 .95h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  drone: `<svg class="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="9" width="4" height="4" rx="1"/><line x1="10" y1="9" x2="5" y2="4"/><line x1="14" y1="9" x2="19" y2="4"/><line x1="10" y1="13" x2="5" y2="18"/><line x1="14" y1="13" x2="19" y2="18"/><circle cx="4" cy="3" r="2"/><circle cx="20" cy="3" r="2"/><circle cx="4" cy="19" r="2"/><circle cx="20" cy="19" r="2"/><path d="M9 20l-1 3M12 21v3M15 20l1 3"/></svg>`,
};

/* ============================================================
   1. SEO — canonical, og:url, og:image, JSON-LD (desde data.js)
   ============================================================ */
function initSEO() {
  const url = (GSE.siteUrl || '').replace(/\/$/, '');
  const e   = GSE.empresa;
  const image = url + '/img/gse-favicon.png';

  /* ── Canonical ────────────────────────────────────────── */
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url + '/';

  /* ── Helper: actualiza o crea una <meta> ──────────────── */
  const setMeta = (selector, value) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      // selector tiene forma [property="og:url"] o [name="twitter:image"]
      const m = selector.match(/\[([^=]+)="([^"]+)"\]/);
      if (m) el.setAttribute(m[1], m[2]);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  setMeta('meta[property="og:url"]',    url + '/');
  setMeta('meta[property="og:image"]',  image);
  setMeta('meta[name="twitter:image"]', image);

  /* ── JSON-LD LocalBusiness ────────────────────────────── */
  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: e.nombre,
    description: e.descripcion,
    url: url + '/',
    logo: url + '/img/gse-logo.png',
    image: image,
    telephone: e.whatsapp,
    email: e.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'San Pedro Sula',
      addressRegion: 'Cortés',
      addressCountry: 'HN',
    },
    areaServed: { '@type': 'Country', name: 'Honduras' },
    sameAs: [
      e.instagram,
      e.facebook,
    ],
    openingHours: 'Mo-Fr 08:00-17:00',
    priceRange: '$$',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios con Drones',
      itemListElement: GSE.servicios.map(s => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.titulo },
      })),
    },
  };

  /* ── JSON-LD FAQPage (las preguntas de data.js sirven para Google) ── */
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GSE.preguntas.map(q => ({
      '@type': 'Question',
      name: q.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: q.respuesta },
    })),
  };

  [localBusiness, faqPage].forEach(schema => {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(schema);
    document.head.appendChild(s);
  });
}

/* ============================================================
   2. CONTENT POPULATION  (from data.js → GSE)
   ============================================================ */
function populateContent() {
  const d = GSE;
  const wa = `https://wa.me/${d.empresa.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(d.empresa.whatsappMensaje)}`;

  // --- Nav ----
  const brand = $('#nav-brand');
  if (brand) brand.textContent = d.empresa.nombre;

  // WhatsApp links
  ['#nav-wa-btn','#hero-wa-btn','#mob-wa-btn','#contact-wa-btn','#floating-wa'].forEach(id => {
    const el = $(id);
    if (el) el.href = wa;
  });

  // --- Hero ---
  const badge = $('#hero-badge');
  if (badge) badge.textContent = d.hero.badge;

  const title = $('#hero-title');
  if (title) title.innerHTML =
    `${d.hero.titulo}<br><span class="highlight">${d.hero.tituloDestacado}</span>`;

  const sub = $('#hero-sub');
  if (sub) sub.textContent = d.hero.subtitulo;

  const btnP = $('#hero-btn-primary');
  if (btnP) btnP.textContent = d.hero.botonPrimario;

  const btnS = $('#hero-btn-secondary');
  if (btnS) btnS.textContent = d.hero.botonSecundario;

  // --- Services ---
  const grid = $('#servicesGrid');
  if (grid) {
    grid.innerHTML = d.servicios.map((s, i) => `
      <article class="service-card reveal-up" role="listitem" style="transition-delay:${i * 0.07}s">
        ${s.imagen ? `<img class="service-photo" src="${s.imagen}" alt="${s.imagenAlt || ''}" loading="lazy" style="object-position:${s.imagenPosicion || 'center'}" />` : ''}
        ${s.etiqueta ? `<span class="service-tag">${s.etiqueta}</span>` : ''}
        <div class="service-body">
          <div class="service-icon">${ICONS[s.icono] || ''}</div>
          <h3 class="service-title">${s.titulo}</h3>
          <p class="service-desc">${s.descripcion}</p>
          <ul class="service-features">
            ${s.caracteristicas.map(f => `<li class="feature-item">${f}</li>`).join('')}
          </ul>
        </div>
      </article>`).join('');
  }

  // --- Why Us ---
  const whyGrid = $('#whyGrid');
  if (whyGrid) {
    whyGrid.innerHTML = d.porQueNosotros.map((w, i) => `
      <article class="why-card reveal-up" role="listitem" style="transition-delay:${i * 0.09}s">
        <div class="why-icon">${ICONS[w.icono] || ''}</div>
        <h3 class="why-title">${w.titulo}</h3>
        <p class="why-desc">${w.descripcion}</p>
      </article>`).join('');
  }

  // --- Mission & Vision ---
  const mvGrid = $('#mvGrid');
  if (mvGrid) {
    const mv = d.misionVision;
    mvGrid.innerHTML = [mv.mision, mv.vision].map((item, i) => `
      <article class="mv-card reveal-up" style="transition-delay:${i * 0.15}s">
        <div class="mv-icon">${ICONS[item.icono] || ''}</div>
        <h3 class="mv-title">${item.titulo}</h3>
        <p class="mv-text">&ldquo;${item.texto}&rdquo;</p>
      </article>`).join('');
  }

  // --- FAQ ---
  const faqEl = $('#faqContainer');
  if (faqEl) {
    faqEl.innerHTML = d.preguntas.map((q, i) => `
      <div class="faq-item reveal-up" role="listitem" style="transition-delay:${i * 0.06}s">
        <button class="faq-question" aria-expanded="false" aria-controls="faq-ans-${i}">
          <span>${q.pregunta}</span>
          <span class="faq-chevron" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="12" height="12">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </span>
        </button>
        <div class="faq-answer" id="faq-ans-${i}" role="region">
          <p>${q.respuesta}</p>
        </div>
      </div>`).join('');
    initFAQ();
  }

  // --- Contact ---
  const cTitle = $('#contact-title');
  if (cTitle) cTitle.innerHTML = d.contacto.titulo.replace('Elevarte', '<span class="highlight" style="-webkit-text-fill-color:inherit;color:var(--c-gold)">Elevarte</span>');
  const cSub = $('#contact-sub');
  if (cSub) cSub.textContent = d.contacto.subtitulo;
  const cBtn = $('#contact-btn-text');
  if (cBtn) cBtn.textContent = d.contacto.boton;

  const cDetails = $('#contactDetails');
  if (cDetails) {
    const items = [
      { icon: ICONS.phone, text: d.empresa.telefono, href: `tel:${d.empresa.telefono.replace(/\s/,'')}` },
      { icon: ICONS.mail,  text: d.empresa.email,    href: `mailto:${d.empresa.email}` },
      { icon: ICONS.pin,   text: d.empresa.ubicacion, href: '#' },
    ];
    cDetails.innerHTML = items.map(it => `
      <a class="contact-chip" href="${it.href}" ${it.href !== '#' ? 'target="_blank" rel="noopener noreferrer"' : ''}>
        ${it.icon} ${it.text}
      </a>`).join('');
  }

  // --- Footer ---
  const fName = $('#footer-name');   if (fName) fName.textContent = d.empresa.nombre;
  const fSlog = $('#footer-slogan'); if (fSlog) fSlog.textContent = d.empresa.slogan;
  const fCopy = $('#footer-copy');   if (fCopy) fCopy.textContent = d.footer.texto;

  const fSocial = $('#footerSocial');
  if (fSocial) {
    const socials = [];
    if (d.empresa.instagram) socials.push({
      href: d.empresa.instagram,
      label: 'Instagram',
      icon: `<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
    });
    if (d.empresa.facebook) socials.push({
      href: d.empresa.facebook,
      label: 'Facebook',
      icon: `<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    });
    if (d.empresa.tiktok) socials.push({
      href: d.empresa.tiktok,
      label: 'TikTok',
      icon: `<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/></svg>`,
    });
    fSocial.innerHTML = socials.map(s =>
      `<a href="${s.href}" class="footer-social-link" target="_blank" rel="noopener noreferrer" aria-label="${s.label}">${s.icon}</a>`
    ).join('');
  }
}

/* ============================================================
   2. NAVIGATION
   ============================================================ */
function initNav() {
  const nav  = $('#navbar');
  const ham  = $('#hamburger');
  const menu = $('#mobileMenu');

  // Scroll: add glass effect
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Navbar blanco cuando se está sobre el hero con video de fondo
  const heroSection = $('#hero');
  if (heroSection) {
    const heroNavObs = new IntersectionObserver(([entry]) => {
      const hasVideo = heroSection.classList.contains('hero--dark-bg');
      nav.classList.toggle('nav--over-hero', entry.isIntersecting && hasVideo);
    }, { threshold: 0.15 });
    heroNavObs.observe(heroSection);
  }

  // Hamburger
  if (ham && menu) {
    ham.addEventListener('click', () => {
      const isOpen = ham.classList.toggle('open');
      ham.setAttribute('aria-expanded', isOpen);
      if (isOpen) {
        menu.removeAttribute('hidden');
      } else {
        menu.setAttribute('hidden', '');
      }
    });

    // Close on link click
    $$('.mob-link', menu).forEach(a => {
      a.addEventListener('click', () => {
        ham.classList.remove('open');
        ham.setAttribute('aria-expanded', 'false');
        menu.setAttribute('hidden', '');
      });
    });
  }

  // Smooth scroll for all internal anchors
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = $(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

/* ============================================================
   3. CURSOR GLOW
   ============================================================ */
function initCursorGlow() {
  const glow = $('#cursorGlow');
  if (!glow || window.matchMedia('(pointer:coarse)').matches) {
    if (glow) glow.style.display = 'none';
    return;
  }

  let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  let tx = cx, ty = cy;

  window.addEventListener('mousemove', e => {
    tx = e.clientX;
    ty = e.clientY;
  });

  (function animGlow() {
    cx = lerp(cx, tx, 0.08);
    cy = lerp(cy, ty, 0.08);
    glow.style.left = cx + 'px';
    glow.style.top  = cy + 'px';
    requestAnimationFrame(animGlow);
  })();
}

/* ============================================================
   4. SCROLL REVEAL — IntersectionObserver
   ============================================================ */
function initScrollReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  // Observe static elements
  $$('.reveal-up, .reveal-left, .section-header').forEach(el => {
    if (!el.classList.contains('reveal-up') && !el.classList.contains('reveal-left')) {
      el.classList.add('reveal-up');
    }
    io.observe(el);
  });

  // Re-observe after dynamic content is rendered
  const reObserve = () => {
    $$('.service-card, .why-card, .faq-item, .mv-card').forEach(el => io.observe(el));
  };
  setTimeout(reObserve, 100);

  // Hero items appear immediately
  setTimeout(() => {
    $$('#hero .reveal-up').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 120);
    });
  }, 200);
}

/* ============================================================
   5. COUNTER ANIMATION
   ============================================================ */
function initCounters() {
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const raw = el.dataset.target;
      const isNumeric = /^[\d.]+$/.test(raw.replace(/[+,%]/g, ''));
      if (!isNumeric) return; // leave as-is (e.g. "24/7")

      const suffix  = raw.replace(/[\d.]/g, '');
      const end     = parseFloat(raw);
      const dur     = 1800;
      let   start   = null;

      const step = ts => {
        if (!start) start = ts;
        const prog = Math.min((ts - start) / dur, 1);
        // ease-out expo
        const ease = prog === 1 ? 1 : 1 - Math.pow(2, -10 * prog);
        const val  = Math.round(end * ease);
        el.textContent = val + suffix;
        if (prog < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      counterIO.unobserve(el);
    });
  }, { threshold: 0.5 });

  const observe = () => $$('.counter').forEach(el => counterIO.observe(el));
  setTimeout(observe, 150);
}

/* ============================================================
   6. FAQ ACCORDION
   ============================================================ */
function initFAQ() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.faq-question');
    if (!btn) return;

    const item   = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('open');

    // Close all others
    $$('.faq-item.open').forEach(open => {
      if (open !== item) {
        open.classList.remove('open');
        open.querySelector('.faq-answer').style.maxHeight = '0';
        open.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      }
    });

    // Toggle current
    item.classList.toggle('open', !isOpen);
    btn.setAttribute('aria-expanded', String(!isOpen));

    if (!isOpen) {
      answer.style.maxHeight = answer.scrollHeight + 'px';
    } else {
      answer.style.maxHeight = '0';
    }
  });
}

/* ============================================================
   8. PARALLAX — subtle background on scroll
   ============================================================ */
function initParallax() {
  const orbs = $$('.hero-bg-orbs .orb');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      orbs.forEach((orb, i) => {
        const speed = (i + 1) * 0.12;
        orb.style.transform = `translateY(${y * speed}px)`;
      });
      ticking = false;
    });
  }, { passive: true });
}

/* ============================================================
   9. CARD MAGNETIC EFFECT
   ============================================================ */
function initMagneticCards() {
  $$('.service-card, .why-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r   = card.getBoundingClientRect();
      const cx  = r.left + r.width  / 2;
      const cy  = r.top  + r.height / 2;
      const dx  = (e.clientX - cx) / (r.width  / 2);
      const dy  = (e.clientY - cy) / (r.height / 2);
      card.style.transform = `
        translateY(-8px)
        perspective(600px)
        rotateY(${dx * 5}deg)
        rotateX(${-dy * 4}deg)
        scale(1.02)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .6s var(--ease-spring)';
      setTimeout(() => card.style.transition = '', 600);
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'none';
    });
  });
}

/* ============================================================
   10. BUTTON RIPPLE EFFECT
   ============================================================ */
function initRipple() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.glass-btn');
    if (!btn) return;

    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;
      left:${x}px;top:${y}px;
      width:4px;height:4px;
      border-radius:50%;
      background:rgba(255,255,255,0.5);
      transform:translate(-50%,-50%) scale(0);
      animation:rippleAnim .55s ease-out forwards;
      pointer-events:none;
    `;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });

  // Inject ripple keyframe
  if (!$('#rippleStyle')) {
    const s = document.createElement('style');
    s.id = 'rippleStyle';
    s.textContent = `
      @keyframes rippleAnim {
        to { transform:translate(-50%,-50%) scale(60); opacity:0; }
      }
    `;
    document.head.appendChild(s);
  }
}

/* ============================================================
   11. SECTION PROGRESS INDICATOR (nav underline)
   ============================================================ */
function initSectionHighlight() {
  const sections = $$('section[id]');
  const links    = $$('.nav-link');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      links.forEach(a => {
        const active = a.getAttribute('href') === `#${id}`;
        a.style.color   = active ? 'var(--c-gold)' : '';
        a.style.opacity = active ? '1' : '';
      });
    });
  }, { threshold: 0.4 });

  sections.forEach(s => io.observe(s));
}

/* ============================================================
   12. TYPING ANIMATION (hero title)
   ============================================================ */
function initTypingEffect() {
  // Subtle shimmer on highlight spans
  $$('.highlight').forEach(el => {
    el.style.backgroundSize = '200% 100%';
    el.style.animation = 'shimmer 3s linear infinite';
  });

  if (!$('#shimmerStyle')) {
    const s = document.createElement('style');
    s.id = 'shimmerStyle';
    s.textContent = `
      @keyframes shimmer {
        0%   { background-position: 200% center; }
        100% { background-position: -200% center; }
      }
    `;
    document.head.appendChild(s);
  }
}

/* ============================================================
   13. CONTACT FORM — populate select + AJAX Netlify submit
   ============================================================ */
function initContactForm() {
  const form    = $('#contactForm');
  const success = $('#formSuccess');
  if (!form) return;

  // Populate service select from GSE data
  const sel = form.querySelector('#f-service');
  if (sel) {
    GSE.servicios.forEach(s => {
      const opt = document.createElement('option');
      opt.value       = s.titulo;
      opt.textContent = s.titulo;
      sel.appendChild(opt);
    });
  }

  // AJAX submit to Netlify
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn   = $('#submitBtn');
    const label = $('#submit-label');
    if (btn) btn.disabled = true;
    if (label) label.textContent = 'Enviando...';

    try {
      const res = await fetch('/', {
        method:  'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body:    new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (btn)   btn.disabled = false;
      if (label) label.textContent = 'Enviar mensaje';
      form.hidden = true;
      if (success) success.removeAttribute('hidden');
    } catch (err) {
      console.error('Error enviando formulario:', err);
      if (btn)   btn.disabled = false;
      if (label) label.textContent = 'Error — intenta de nuevo';
    }
  });
}

/* ============================================================
   14. HERO THEME — detecta video de fondo y ajusta texto
   ============================================================ */
function initHeroTheme() {
  const hero  = $('#hero');
  const video = hero ? hero.querySelector('.hero-bg-video') : null;
  if (!hero || !video) return;

  const activate = () => hero.classList.add('hero--dark-bg');
  const deactivate = () => hero.classList.remove('hero--dark-bg');

  // Si el src ya está definido en el HTML, activamos de inmediato
  const source = video.querySelector('source');
  if (source && source.src) activate();

  // Confirmamos cuando el video carga datos reales
  video.addEventListener('loadeddata', activate, { once: true });
  // Si falla (ej: archivo no existe) revertimos
  video.addEventListener('error', deactivate, { once: true });

  // Forzar reproducción en móviles reales (iOS/Android bloquean autoplay)
  video.muted = true;
  const tryPlay = () => {
    const p = video.play();
    if (p !== undefined) {
      p.catch(() => {
        // Si aún falla, intentar en el primer toque del usuario
        document.addEventListener('touchstart', () => {
          video.muted = true;
          video.play().catch(() => {});
        }, { once: true });
      });
    }
  };
  if (video.readyState >= 2) {
    tryPlay();
  } else {
    video.addEventListener('canplay', tryPlay, { once: true });
  }
}

/* ============================================================
   15. MINI 5 PRO FLOTANTE — equipo propio de GSE
   Teléfono: acompaña al bajar (scroll), achicándose a un costado.
   Computadora (puntero fino): reemplaza al mouse siguiendo el
   puntero, sin bloquear clics (pointer-events: none en CSS).
   prefers-reduced-motion: queda fijo, sin animación ni ocultar cursor.
   ============================================================ */
function initDroneModelViewer() {
  const img  = document.getElementById('droneImg');
  const wrap = document.getElementById('heroDroneFloat');
  if (!img || !wrap) return;
  if (typeof GSE !== 'undefined' && GSE.droneImage) img.src = GSE.droneImage;

  const reduced     = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (reduced) { initDroneFixedSpin(img, wrap); return; }
  if (finePointer) initDroneMouseTrack(img, wrap);
  else initDroneScrollFollow(img, wrap);
}

/* Posición de reposo (hero / costado) según scroll: 0 = hero, 1 = acompaña */
function droneDock(img, wrap, t, scrollVel) {
  const vw = window.innerWidth, vh = window.innerHeight;
  const mobile = vw < 700;
  const trigger = Math.max(260, vh * 0.72);
  const p = Math.min(Math.max(window.scrollY / trigger, 0), 1);
  const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const startW = mobile ? Math.min(vw * 0.46, 185) : Math.min(vw * 0.34, 430);
  const dockW  = mobile ? 118 : 196;
  const w = lerp(startW, dockW, e);
  let x = lerp(vw - startW - (mobile ? 10 : vw * 0.045), vw - dockW - (mobile ? 16 : 28), e);
  let y = lerp(vh * (mobile ? 0.13 : 0.24), vh * 0.60, e);
  if (e >= 1) { y += Math.sin(window.scrollY * 0.004) * 16; x += Math.sin(window.scrollY * 0.0022) * 5; }
  y += Math.sin(t * 0.0016) * (e < 1 ? 7 : 5);
  const tilt = Math.max(-11, Math.min(11, scrollVel * 0.32)) + Math.sin(t * 0.0013) * 1.6;
  return { x, y, w, tilt };
}

function placeDrone(img, wrap, x, y, w, tilt) {
  wrap.style.left = '0px';
  wrap.style.top = '0px';
  wrap.style.right = 'auto';
  wrap.style.width = w + 'px';
  wrap.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
}

/* Computadora: el Mini 5 Pro reemplaza al mouse */
function initDroneMouseTrack(img, wrap) {
  const mouse = { x: 0, y: 0, sx: 0, sy: 0, active: false };
  let follow = 0, mouseVelX = 0, lastSx = 0;
  let lastY = window.scrollY, scrollVel = 0;

  window.addEventListener('mousemove', e => {
    if (!mouse.active) { mouse.sx = e.clientX; mouse.sy = e.clientY; lastSx = e.clientX; }
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
    document.documentElement.classList.add('drone-cursor');
  }, { passive: true });

  const release = () => {
    mouse.active = false;
    document.documentElement.classList.remove('drone-cursor');
  };
  document.addEventListener('mouseleave', release);
  window.addEventListener('blur', release);

  (function frame(t) {
    requestAnimationFrame(frame);
    scrollVel = lerp(scrollVel, window.scrollY - lastY, 0.14);
    lastY = window.scrollY;
    const dock = droneDock(img, wrap, t, scrollVel);
    let { x, y, w, tilt } = dock;

    follow = lerp(follow, mouse.active ? 1 : 0, 0.055);
    if (follow > 0.001) {
      mouse.sx = lerp(mouse.sx, mouse.x, 0.2);
      mouse.sy = lerp(mouse.sy, mouse.y, 0.2);
      mouseVelX = lerp(mouseVelX, mouse.sx - lastSx, 0.25);
      lastSx = mouse.sx;
      const fe = follow * follow * (3 - 2 * follow);
      const curW = 112, curH = curW * 318 / 1000;
      x = lerp(x, mouse.sx - curW / 2, fe);
      y = lerp(y, mouse.sy - curH / 2 + Math.sin(t * 0.004) * 2.5, fe);
      w = lerp(w, curW, fe);
      tilt = tilt * (1 - follow) + Math.max(-11, Math.min(11, mouseVelX * 0.55)) * follow;
    }
    placeDrone(img, wrap, x, y, w, tilt);
  })(performance.now());
}

/* Teléfono: acompaña al bajar, flotando e inclinándose con el scroll */
function initDroneScrollFollow(img, wrap) {
  let lastY = window.scrollY, scrollVel = 0;
  (function frame(t) {
    requestAnimationFrame(frame);
    scrollVel = lerp(scrollVel, window.scrollY - lastY, 0.14);
    lastY = window.scrollY;
    const d = droneDock(img, wrap, t, scrollVel);
    placeDrone(img, wrap, d.x, d.y, d.w, d.tilt);
  })(performance.now());
}

/* Sin movimiento: fijo a un costado */
function initDroneFixedSpin(img, wrap) {
  const mobile = window.innerWidth < 700;
  const w = mobile ? 118 : 196;
  placeDrone(img, wrap, window.innerWidth - w - (mobile ? 16 : 28),
             window.innerHeight * 0.60, w, 0);
}

/* ============================================================
   INIT — DOMContentLoaded
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // 0. SEO — canonical, og:url, og:image, JSON-LD desde data.js
  initSEO();

  // 1. Populate all content from data.js
  populateContent();

  // 2. Navigation behaviors
  initNav();

  // 3. Cursor glow (desktop only)
  initCursorGlow();

  // 4. Scroll reveal
  initScrollReveal();

  // 6. Parallax background
  initParallax();

  // 7. Ripple on buttons
  initRipple();

  // 8. Magnetic card tilt
  initMagneticCards();

  // 9. Active nav section
  initSectionHighlight();

  // 10. Highlight shimmer
  initTypingEffect();

  // 11. Contact form (Netlify AJAX)
  initContactForm();

  // 12. Mini 5 Pro flotante — scroll en teléfono, mouse en computadora
  initDroneModelViewer();

  // 13. Hero theme — texto claro si hay video de fondo
  initHeroTheme();
});
