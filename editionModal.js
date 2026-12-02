/**
 * AROCENA A LA MESA — Visor de Exposición por Edición y Menú de Degustación (v2)
 */

import { COURSE_TYPES, STATUS_LABELS } from '../data/editions.js';

export function createEditionModal({ onSelectForBooking, onLaunchDessertStudio }) {
  const backdrop = document.getElementById('edition-modal-backdrop');
  const contentEl = document.getElementById('edition-modal-content');
  const dishBackdrop = document.getElementById('dish-detail-backdrop');
  const dishContentEl = document.getElementById('dish-detail-content');

  let currentEdition = null;
  let activeCourse = 'Todos';

  function formatPrice(priceMxn) {
    if (priceMxn == null) return 'Por definir';
    return `$${Number(priceMxn).toLocaleString('es-MX')} MXN / persona`;
  }

  function renderDishCards() {
    if (!currentEdition) return '';
    const filtered =
      activeCourse === 'Todos'
        ? currentEdition.menu
        : currentEdition.menu.filter((item) => item.course === activeCourse);

    return filtered
      .map(
        (dish) => `
        <article class="dish-card">
          <div class="dish-card__media">
            <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
            <span class="pill-badge pill-badge--dark dish-card__art-tag">${dish.artisticTag}</span>
            <span class="pill-badge pill-badge--light dish-card__price-pill">${dish.priceLabel}</span>
          </div>
          <div class="dish-card__body">
            <span class="dish-card__course">${dish.course}</span>
            <h4 class="dish-card__title">${dish.name}</h4>
            <p class="dish-card__ingredients">${dish.ingredients}</p>
            <div class="dish-card__footer">
              <div class="dish-card__chef">
                <span>Propuesta</span>
                <strong>${dish.chefCredit}</strong>
              </div>
              <button
                type="button"
                class="btn btn-dark btn-sm"
                data-discover-dish="${dish.id}"
              >
                Descubrir platillo
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderEditionModal() {
    if (!currentEdition) return;
    const ed = currentEdition;
    const statusText = STATUS_LABELS[ed.status] || ed.status;
    const availableTabs = ['Todos', ...COURSE_TYPES.filter((c) => ed.menu.some((m) => m.course === c))];

    contentEl.style.setProperty('--edition-accent', ed.accentColor || '#54242C');
    contentEl.style.setProperty('--edition-surface', ed.surfaceTint || '#171717');

    contentEl.innerHTML = `
      <div class="edition-modal__hero">
        <img class="edition-modal__hero-img" src="${ed.image}" alt="${ed.title}" />
        <div class="edition-modal__hero-scrim"></div>
        <button type="button" class="edition-modal__close" data-close-edition aria-label="Cerrar detalle de experiencia">
          Cerrar ✕
        </button>
        <div class="edition-modal__hero-content">
          <div class="edition-modal__badges">
            <span class="pill-badge pill-badge--accent">${ed.editionNumber} · ${ed.category}</span>
            <span class="pill-badge pill-badge--dark">${statusText}</span>
          </div>
          <h2 class="edition-modal__title" id="edition-modal-heading">${ed.title}</h2>
          <p class="edition-modal__subtitle">${ed.subtitle}</p>
        </div>
      </div>

      <div class="edition-modal__body">
        <div class="edition-modal__overview">
          <div class="edition-modal__story">
            <span class="kicker" style="color: var(--edition-accent);">Historia y concepto</span>
            <h3>La exposición en la mesa</h3>
            <p>${ed.story}</p>
            <div class="edition-modal__inspiration">
              <span>Inspiración artística</span>
              <strong>${ed.artisticInspiration}</strong>
            </div>
          </div>

          <aside class="edition-modal__specs">
            <div class="spec-row">
              <span>Tiempos</span>
              <strong>${ed.coursesCount} tiempos + maridaje opcional</strong>
            </div>
            <div class="spec-row">
              <span>Chef responsable</span>
              <strong>${ed.chefLabel || ed.chefNote}</strong>
            </div>
            ${ed.eventDate ? `<div class="spec-row"><span>Fecha</span><strong>${ed.eventDate}</strong></div>` : ''}
            ${ed.eventSchedule ? `<div class="spec-row"><span>Horario</span><strong>${ed.eventSchedule}</strong></div>` : ''}
            ${ed.accessInfo ? `<div class="spec-row"><span>Espacio</span><strong>${ed.accessInfo}</strong></div>` : ''}
            <div class="spec-row">
              <span>Referencia</span>
              <strong>${formatPrice(ed.priceMxn)}</strong>
            </div>

            <div>
              <span class="kicker" style="font-size:0.76rem; margin-bottom:0.45rem;">Incluye</span>
              <ul class="edition-modal__includes">
                ${ed.includes.map((inc) => `<li>${inc}</li>`).join('')}
              </ul>
            </div>

            <div class="edition-modal__cta-stack">
              <button type="button" class="btn btn-light" data-book-edition="${ed.id}">
                Simular pase / Registrar interés
              </button>
              ${
                ed.hasDessertActivity
                  ? `<button type="button" class="btn btn-ghost-light btn-sm" data-open-dessert="${ed.id}">
                      Abrir laboratorio: Crea tu propia obra
                    </button>`
                  : ''
              }
            </div>
          </aside>
        </div>

        <div class="edition-modal__menu-head">
          <div>
            <span class="kicker" style="color: var(--edition-accent);">Menú exclusivo · ${ed.editionNumber}</span>
            <h3>Carta de degustación</h3>
          </div>
          <p class="lead-copy" style="margin:0; font-size:0.9rem; color:var(--text-dark-muted);">
            Menú temporal diseñado solo para esta cena. Explora cada platillo para conocer su historia e ingredientes.
          </p>
        </div>

        <div class="course-tabs" role="tablist" aria-label="Categorías del menú">
          ${availableTabs
            .map(
              (tab) => `
              <button
                type="button"
                role="tab"
                aria-selected="${activeCourse === tab}"
                class="course-tab ${activeCourse === tab ? 'is-active' : ''}"
                data-course-tab="${tab}"
              >
                ${tab}
              </button>
            `
            )
            .join('')}
        </div>

        <div class="dish-grid" id="edition-dish-grid">
          ${renderDishCards()}
        </div>
      </div>
    `;
  }

  function openDishDetail(dishId) {
    if (!currentEdition) return;
    const dish = currentEdition.menu.find((d) => d.id === dishId);
    if (!dish) return;

    dishContentEl.innerHTML = `
      <div class="dish-detail-modal__media">
        <img src="${dish.image}" alt="${dish.name}" />
        <button type="button" class="edition-modal__close" data-close-dish aria-label="Cerrar ficha de platillo">
          Cerrar ✕
        </button>
      </div>
      <div class="dish-detail-modal__body">
        <span class="kicker">${currentEdition.editionNumber} · ${dish.course} · ${dish.artisticTag}</span>
        <h3 class="dish-detail-modal__title">${dish.name}</h3>
        <p class="dish-detail-modal__story">${dish.story}</p>

        <div class="dish-detail-modal__grid">
          <div class="dish-detail-modal__meta">
            <span>Ingredientes</span>
            <p>${dish.ingredients}</p>
          </div>
          <div class="dish-detail-modal__meta">
            <span>Maridaje sugerido</span>
            <p>${dish.pairingNote || 'Selección de bebidas sujeta a la edición.'}</p>
          </div>
          <div class="dish-detail-modal__meta">
            <span>Crédito culinario</span>
            <p>${dish.chefCredit}</p>
          </div>
          <div class="dish-detail-modal__meta">
            <span>Modalidad</span>
            <p>${dish.priceLabel}</p>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <span class="kicker" style="font-size:0.76rem; color: var(--text-light-muted);">Menú conceptual · Sujeto a temporada</span>
          <button type="button" class="btn btn-light btn-sm" data-close-dish>
            Volver al menú
          </button>
        </div>
      </div>
    `;
    dishBackdrop.classList.add('is-open');
    dishBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeDishDetail() {
    dishBackdrop.classList.remove('is-open');
    dishBackdrop.setAttribute('aria-hidden', 'true');
  }

  function open(edition) {
    currentEdition = edition;
    activeCourse = 'Todos';
    renderEditionModal();
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    backdrop.scrollTop = 0;
    document.body.classList.add('modal-open');
  }

  function close() {
    closeDishDetail();
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop || event.target.closest('[data-close-edition]')) {
      close();
      return;
    }

    const tabBtn = event.target.closest('[data-course-tab]');
    if (tabBtn) {
      activeCourse = tabBtn.dataset.courseTab;
      backdrop.querySelectorAll('.course-tab').forEach((btn) => {
        const selected = btn.dataset.courseTab === activeCourse;
        btn.classList.toggle('is-active', selected);
        btn.setAttribute('aria-selected', String(selected));
      });
      const grid = document.getElementById('edition-dish-grid');
      if (grid) grid.innerHTML = renderDishCards();
      return;
    }

    const discoverBtn = event.target.closest('[data-discover-dish]');
    if (discoverBtn) {
      openDishDetail(discoverBtn.dataset.discoverDish);
      return;
    }

    const bookBtn = event.target.closest('[data-book-edition]');
    if (bookBtn) {
      const id = bookBtn.dataset.bookEdition;
      close();
      if (onSelectForBooking) onSelectForBooking(id);
      return;
    }

    const dessertBtn = event.target.closest('[data-open-dessert]');
    if (dessertBtn) {
      const id = dessertBtn.dataset.openDessert;
      close();
      if (onLaunchDessertStudio) onLaunchDessertStudio(id);
    }
  });

  dishBackdrop.addEventListener('click', (event) => {
    if (event.target === dishBackdrop || event.target.closest('[data-close-dish]')) {
      closeDishDetail();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (dishBackdrop.classList.contains('is-open')) {
        closeDishDetail();
      } else if (backdrop.classList.contains('is-open')) {
        close();
      }
    }
  });

  return { open, close };
}
