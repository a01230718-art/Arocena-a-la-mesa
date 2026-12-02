/**
 * AROCENA A LA MESA — Motor Editorial y Scrollytelling (v2)
 * Hero fluido por escenas (Apple × 7 Paintings), Tríptico del Concepto,
 * Muro Asimétrico de Exposiciones, Laboratorio Dulce, Temporadas Cromáticas,
 * Espacio Conceptual, Línea de Tiempo y Simulador de Pase Cultural.
 */

import { EDITION_CATEGORIES, STATUS_LABELS } from './data/editions.js';
import {
  CONCEPT_FORMATS,
  SEASONAL_EXPERIENCES,
  VISION_TIMELINE,
  OPERATIONAL_PILLARS,
} from './data/seasonsAndSpace.js';
import { fetchEditions, fetchChefs } from './repositories/arocenaRepo.js';
import { initDessertStudio } from './components/dessertCanvas.js';
import { createEditionModal } from './components/editionModal.js';
import { initBookingSimulator } from './components/bookingSimulator.js';

let allEditions = [];
let allChefs = [];
let activeCategory = 'Todas';
let activeSeasonId = SEASONAL_EXPERIENCES[0].id;
let toastTimer = null;

function showToast(message) {
  const toastEl = document.getElementById('editorial-toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 4000);
}

/* ----------------------------------------------------------------------------
   MOTOR DE SCROLLYTELLING DEL HERO (FLUIDO, SIN BLOQUEO DE SCROLL)
   ---------------------------------------------------------------------------- */
function initHeroScrollytelling() {
  const storyEl = document.getElementById('inicio');
  if (!storyEl) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dishLayer = storyEl.querySelector('.hero-layer--dish');
  const gestureLayer = storyEl.querySelector('.hero-layer--gesture');
  const hotspots = storyEl.querySelector('.hero-hotspots');
  const beats = Array.from(storyEl.querySelectorAll('.hero-beat'));
  const dots = Array.from(storyEl.querySelectorAll('.hero-scene-dot'));

  if (prefersReduced) {
    beats[0]?.classList.add('is-active');
    dots[0]?.classList.add('is-active');
    return;
  }

  let ticking = false;

  function applyProgress() {
    ticking = false;
    const rect = storyEl.getBoundingClientRect();
    const scrollable = Math.max(1, storyEl.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -rect.top / scrollable));

    // Escala y perspectiva sutil del platillo protagonista
    if (dishLayer) {
      const scale = 1.03 + p * 0.16;
      const translateY = p * -24;
      const dishOpacity = p < 0.56 ? 1 : Math.max(0, 1 - (p - 0.56) / 0.28);
      dishLayer.style.transform = `scale(${scale.toFixed(4)}) translate3d(0, ${translateY.toFixed(1)}px, 0)`;
      dishLayer.style.opacity = dishOpacity.toFixed(3);
    }

    // Transición suave al gesto del chef terminando el platillo
    if (gestureLayer) {
      const gestureOpacity = p < 0.48 ? 0 : Math.min(1, (p - 0.48) / 0.3);
      const gScale = 1.12 - gestureOpacity * 0.09;
      gestureLayer.style.opacity = gestureOpacity.toFixed(3);
      gestureLayer.style.transform = `scale(${gScale.toFixed(4)})`;
    }

    // Hotspots de ingredientes en la escena intermedia
    if (hotspots) {
      const showHotspots = p >= 0.28 && p <= 0.72;
      hotspots.style.opacity = showHotspots ? '1' : '0';
      hotspots.classList.toggle('is-active', showHotspots);
    }

    // Determinar escena narrativa activa (0, 1 o 2)
    const activeBeatIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
    beats.forEach((beat, i) => beat.classList.toggle('is-active', i === activeBeatIdx));
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeBeatIdx));
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(applyProgress);
    }
  }

  // Permitir saltar a cualquier escena haciendo clic en 01 / 02 / 03
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.sceneIndex);
      const scrollable = Math.max(1, storyEl.offsetHeight - window.innerHeight);
      const targets = [0, 0.48, 0.92];
      const top = storyEl.offsetTop + scrollable * (targets[idx] ?? 0);
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  applyProgress();
}

/* ----------------------------------------------------------------------------
   01 · TRÍPTICO FOTOGRÁFICO DEL CONCEPTO
   ---------------------------------------------------------------------------- */
function renderConceptTriptych() {
  const el = document.getElementById('concept-triptych');
  if (!el) return;

  el.innerHTML = CONCEPT_FORMATS.map(
    (fmt, idx) => `
      <article
        class="triptych-panel ${idx === 0 ? 'is-expanded' : ''}"
        data-triptych-filter="${fmt.categoryFilter}"
        tabindex="0"
        role="button"
        aria-label="Explorar formato: ${fmt.title}"
      >
        <img class="triptych-panel__img" src="${fmt.image}" alt="${fmt.title}" loading="lazy" />
        <div class="triptych-panel__scrim"></div>
        <div class="triptych-panel__top">
          <span class="triptych-panel__num">${fmt.number}</span>
          <span class="pill-badge pill-badge--dark">${fmt.tag}</span>
        </div>
        <div class="triptych-panel__content">
          <h3 class="triptych-panel__title">${fmt.title}</h3>
          <p class="triptych-panel__desc">${fmt.description}</p>
          <span class="triptych-panel__action">Ver ediciones →</span>
        </div>
      </article>
    `
  ).join('');

  el.addEventListener('mouseenter', (event) => {
    const panel = event.target.closest('.triptych-panel');
    if (!panel) return;
    el.querySelectorAll('.triptych-panel').forEach((p) => p.classList.toggle('is-expanded', p === panel));
  }, true);
}

/* ----------------------------------------------------------------------------
   02 · MURO ASIMÉTRICO DE EDICIONES
   ---------------------------------------------------------------------------- */
function renderFilterBar() {
  const bar = document.getElementById('editions-filter-pills');
  if (!bar) return;

  bar.innerHTML = EDITION_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="filter-pill ${activeCategory === cat ? 'is-active' : ''}"
        data-filter-category="${cat}"
        aria-pressed="${activeCategory === cat}"
      >
        ${cat}
      </button>
    `
  ).join('');
}

function renderExhibitionWall() {
  const grid = document.getElementById('editions-grid');
  const counter = document.getElementById('editions-filter-count');
  if (!grid) return;

  const filtered =
    activeCategory === 'Todas'
      ? allEditions
      : allEditions.filter((ed) => ed.category === activeCategory);

  if (counter) {
    counter.textContent = `${filtered.length} ${
      filtered.length === 1 ? 'exposición' : 'exposiciones'
    }`;
  }

  grid.innerHTML = filtered
    .map((ed) => {
      const spanClass = activeCategory === 'Todas' ? `span-${ed.layoutSpan}` : '';
      const statusText = STATUS_LABELS[ed.status] || ed.status;

      const metaBits = [`${ed.coursesCount} tiempos`];
      if (ed.eventDate) metaBits.push(ed.eventDate);
      if (ed.priceMxn != null) metaBits.push(`$${Number(ed.priceMxn).toLocaleString('es-MX')} MXN`);
      if (ed.chefLabel) metaBits.push(ed.chefLabel);

      return `
        <article
          class="exhibition-poster ${spanClass}"
          style="--edition-accent:${ed.accentColor}; --edition-surface:${ed.surfaceTint};"
          data-poster-open="${ed.id}"
        >
          <div class="exhibition-poster__media">
            <img src="${ed.image}" alt="${ed.title}" loading="lazy" />
          </div>
          <div class="exhibition-poster__scrim"></div>

          <div class="exhibition-poster__top">
            <span class="exhibition-poster__num">${ed.editionNumber} · ${ed.category}</span>
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap; justify-content:flex-end;">
              ${ed.hasDessertActivity ? '<span class="pill-badge pill-badge--light">Incluye laboratorio dulce</span>' : ''}
              <span class="pill-badge pill-badge--dark">${statusText}</span>
            </div>
          </div>

          <div class="exhibition-poster__body">
            <span class="exhibition-poster__theme">${ed.artisticTheme}</span>
            <h3 class="exhibition-poster__title">${ed.title}</h3>
            <p class="exhibition-poster__desc">${ed.shortDescription}</p>
            <div class="exhibition-poster__meta">
              ${metaBits.map((b) => `<span>${b}</span>`).join('')}
            </div>
            <div class="exhibition-poster__actions">
              <button type="button" class="btn btn-light btn-sm" data-open-edition="${ed.id}">
                Explorar exposición y menú →
              </button>
              <button type="button" class="btn btn-ghost-light btn-sm" data-simulate-edition="${ed.id}">
                Registrar interés
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ----------------------------------------------------------------------------
   04 · LOOKBOOK DE CHEFS INVITADOS (PERFILES DEMOSTRATIVOS)
   ---------------------------------------------------------------------------- */
function renderChefsLookbook() {
  const el = document.getElementById('chefs-grid');
  if (!el) return;

  el.innerHTML = allChefs
    .map(
      (chef, idx) => `
      <article class="chef-feature reveal reveal-delay-${idx + 1}">
        <div class="chef-feature__frame">
          <img src="${chef.image}" alt="${chef.name}" loading="lazy" />
          <span class="pill-badge pill-badge--dark chef-feature__stamp">${chef.badge}</span>
        </div>
        <div class="chef-feature__meta">
          <span class="chef-feature__project">${chef.project}</span>
          <h3 class="chef-feature__name">${chef.name}</h3>
          <p class="chef-feature__specialty">${chef.specialty}</p>
          <p class="chef-feature__quote">${chef.philosophy}</p>
          <div class="chef-feature__tags">
            ${chef.featuredMenus.map((m) => `<span class="chef-feature__tag">${m}</span>`).join('')}
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

/* ----------------------------------------------------------------------------
   05 · ESCENARIO CROMÁTICO DE TEMPORADAS (FAENA × SKETCH)
   ---------------------------------------------------------------------------- */
function renderSeasonsStage() {
  const section = document.getElementById('temporadas');
  const root = document.getElementById('seasons-interactive-root');
  if (!section || !root) return;

  const active = SEASONAL_EXPERIENCES.find((s) => s.id === activeSeasonId) || SEASONAL_EXPERIENCES[0];
  section.style.setProperty('--season-bg', active.bgHex);
  section.style.setProperty('--season-accent', active.accentHex);

  root.innerHTML = `
    <div class="seasons-interactive">
      <div class="seasons-list" role="tablist" aria-label="Temporadas culturales">
        ${SEASONAL_EXPERIENCES.map(
          (season) => `
          <button
            type="button"
            role="tab"
            aria-selected="${season.id === active.id}"
            class="season-row ${season.id === active.id ? 'is-active' : ''}"
            data-season-id="${season.id}"
          >
            <span class="season-row__title">${season.title}</span>
            <span class="season-row__calendar">${season.calendar}</span>
          </button>
        `
        ).join('')}
      </div>

      <article class="season-showcase">
        <div class="season-showcase__media">
          <img src="${active.image}" alt="${active.title}" />
        </div>
        <div class="season-showcase__body">
          <span class="pill-badge pill-badge--dark">${active.calendar} · ${active.format}</span>
          <h3 class="season-showcase__tagline">${active.tagline}</h3>
          <p class="season-showcase__desc">${active.description}</p>
          <button
            type="button"
            class="btn btn-light btn-sm"
            data-open-edition-slug="${active.editionSlug}"
          >
            Ver edición conceptual →
          </button>
        </div>
      </article>
    </div>
  `;
}

/* ----------------------------------------------------------------------------
   06 · LÍNEA DE TIEMPO DE EVOLUCIÓN DEL PROYECTO
   ---------------------------------------------------------------------------- */
function renderVision() {
  const timelineEl = document.getElementById('vision-timeline');
  if (timelineEl) {
    timelineEl.innerHTML = `
      <div class="vision-timeline__track" aria-hidden="true">
        <div class="vision-timeline__fill"></div>
      </div>
      ${VISION_TIMELINE.map(
        (item, idx) => `
          <article class="timeline-node" data-step-index="${idx}">
            <span class="timeline-node__dot"></span>
            <span class="timeline-node__step">${item.step}</span>
            <span class="timeline-node__phase">${item.phase}</span>
            <h3 class="timeline-node__title">${item.title}</h3>
            <p class="timeline-node__desc">${item.description}</p>
          </article>
        `
      ).join('')}
    `;
    initVisionProgressLine(timelineEl);
  }

  const opsEl = document.getElementById('ops-ribbon');
  if (opsEl) {
    opsEl.innerHTML = OPERATIONAL_PILLARS.map(
      (op) => `<div class="ops-pill"><span>${op.code}</span>${op.label}</div>`
    ).join('');
  }
}

function initVisionProgressLine(timelineEl) {
  const section = document.getElementById('vision');
  const nodes = Array.from(timelineEl.querySelectorAll('.timeline-node'));
  if (!section || !nodes.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    timelineEl.style.setProperty('--vision-p', '1');
    nodes.forEach((n) => n.classList.add('is-reached'));
    return;
  }

  let ticking = false;

  function update() {
    ticking = false;
    const rect = timelineEl.getBoundingClientRect();
    const vh = window.innerHeight;
    // Comienza a dibujarse al entrar en el tercio inferior del viewport y llega a 100% al cruzar el centro-alto
    const startY = vh * 0.86;
    const endY = vh * 0.28;
    const raw = (startY - rect.top) / Math.max(1, startY - endY + rect.height * 0.35);
    const p = Math.min(1, Math.max(0, raw));

    timelineEl.style.setProperty('--vision-p', p.toFixed(4));

    const thresholds = [0.06, 0.48, 0.88];
    nodes.forEach((node, idx) => {
      node.classList.toggle('is-reached', p >= thresholds[idx]);
    });
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

/* ----------------------------------------------------------------------------
   NAVEGACIÓN Y REVELACIÓN SUAVE AL SCROLL
   ---------------------------------------------------------------------------- */
function initNavAndReveal() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('nav-toggle');
  const closeDrawerBtn = document.getElementById('mobile-drawer-close');
  const drawer = document.getElementById('mobile-drawer');

  function updateHeader() {
    header?.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('modal-open', open);
  }

  toggleBtn?.addEventListener('click', () => setDrawer(true));
  closeDrawerBtn?.addEventListener('click', () => setDrawer(false));
  drawer?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setDrawer(false)));

  document.documentElement.classList.add('has-reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -16px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* ----------------------------------------------------------------------------
   BOOTSTRAP
   ---------------------------------------------------------------------------- */
async function bootstrap() {
  [allEditions, allChefs] = await Promise.all([fetchEditions(), fetchChefs()]);

  initHeroScrollytelling();
  renderConceptTriptych();
  renderFilterBar();
  renderExhibitionWall();
  renderChefsLookbook();
  renderSeasonsStage();
  renderVision();

  let bookingApi = null;
  let dessertStudioApi = null;

  const editionModal = createEditionModal({
    onSelectForBooking(editionId) {
      bookingApi?.selectEdition(editionId);
      document.getElementById('reservaciones')?.scrollIntoView({ behavior: 'smooth' });
    },
    onLaunchDessertStudio(editionId) {
      dessertStudioApi?.selectEdition(editionId);
      document.getElementById('crea-tu-obra')?.scrollIntoView({ behavior: 'smooth' });
    },
  });

  function openEdition(idOrSlug) {
    const edition = allEditions.find((e) => e.id === idOrSlug || e.slug === idOrSlug);
    if (edition) editionModal.open(edition);
  }

  dessertStudioApi = initDessertStudio({
    container: document.getElementById('dessert-studio-root'),
    editions: allEditions,
    onOpenEdition: openEdition,
  });

  bookingApi = initBookingSimulator({
    container: document.getElementById('booking-simulator-root'),
    editions: allEditions,
    onOpenEdition: openEdition,
    onToast: showToast,
  });

  // Cambio cromático al pasar el cursor o hacer clic en Temporadas
  const seasonsRoot = document.getElementById('seasons-interactive-root');
  seasonsRoot?.addEventListener('mouseover', (event) => {
    const row = event.target.closest('[data-season-id]');
    if (row && row.dataset.seasonId !== activeSeasonId) {
      activeSeasonId = row.dataset.seasonId;
      renderSeasonsStage();
    }
  });

  document.addEventListener('click', (event) => {
    const seasonRow = event.target.closest('[data-season-id]');
    if (seasonRow) {
      activeSeasonId = seasonRow.dataset.seasonId;
      renderSeasonsStage();
      return;
    }

    const triptychPanel = event.target.closest('[data-triptych-filter]');
    if (triptychPanel) {
      activeCategory = triptychPanel.dataset.triptychFilter;
      renderFilterBar();
      renderExhibitionWall();
      document.getElementById('ediciones')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const filterBtn = event.target.closest('[data-filter-category]');
    if (filterBtn) {
      activeCategory = filterBtn.dataset.filterCategory;
      renderFilterBar();
      renderExhibitionWall();
      return;
    }

    const simBtn = event.target.closest('[data-simulate-edition]');
    if (simBtn) {
      bookingApi?.selectEdition(simBtn.dataset.simulateEdition);
      document.getElementById('reservaciones')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const openBtn = event.target.closest('[data-open-edition]');
    if (openBtn) {
      openEdition(openBtn.dataset.openEdition);
      return;
    }

    const openSlugBtn = event.target.closest('[data-open-edition-slug]');
    if (openSlugBtn) {
      openEdition(openSlugBtn.dataset.openEditionSlug);
      return;
    }

    const poster = event.target.closest('[data-poster-open]');
    if (poster && !event.target.closest('button')) {
      openEdition(poster.dataset.posterOpen);
    }
  });

  initNavAndReveal();
}

bootstrap();
