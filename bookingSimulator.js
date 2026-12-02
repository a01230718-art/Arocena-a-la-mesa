/**
 * AROCENA A LA MESA — Registro de Interés Minimalista y Pase Cultural (v2)
 * Conserva intacta la capa `arocenaRepo.js` preparada para Supabase.
 * No procesa pagos ni confirma reservaciones reales.
 */

import { submitInterestRegistration, getSavedRegistrations } from '../repositories/arocenaRepo.js';
import { STATUS_LABELS } from '../data/editions.js';

export function initBookingSimulator({ container, editions, onOpenEdition, onToast }) {
  if (!container) return null;

  let selectedEditionId = editions[0]?.id || '';
  let guestsCount = 2;
  let lastSubmission = null;

  function getSelectedEdition() {
    return editions.find((e) => e.id === selectedEditionId) || editions[0];
  }

  function renderPass() {
    const ed = getSelectedEdition();
    const passEl = container.querySelector('#booking-summary-panel');
    if (!passEl || !ed) return;

    const unitPrice = ed.priceMxn;
    const totalEstimated = unitPrice != null ? unitPrice * guestsCount : null;

    passEl.innerHTML = `
      <div class="exhibition-pass">
        <div class="exhibition-pass__banner">
          <img src="${ed.image}" alt="${ed.title}" />
        </div>

        <div class="exhibition-pass__head">
          <div>
            <span class="pill-badge pill-badge--accent" style="--edition-accent:${ed.accentColor};">
              ${ed.editionNumber} · ${STATUS_LABELS[ed.status] || ed.status}
            </span>
            <h3 class="exhibition-pass__title">${ed.title}</h3>
          </div>
          <button type="button" class="btn btn-ghost-light btn-sm" data-preview-menu="${ed.id}">
            Ver menú
          </button>
        </div>

        <div class="exhibition-pass__body">
          <div class="pass-rows">
            <div class="pass-row">
              <span>Fecha</span>
              <strong>${ed.eventDate || 'Por definir (Conceptual)'}</strong>
            </div>
            <div class="pass-row">
              <span>Horario</span>
              <strong>${ed.eventSchedule || 'Por confirmar con el museo'}</strong>
            </div>
            <div class="pass-row">
              <span>Asistentes</span>
              <strong>${guestsCount} ${guestsCount === 1 ? 'lugar' : 'lugares'} (simulación)</strong>
            </div>
            <div class="pass-row">
              <span>Referencia</span>
              <strong>${unitPrice != null ? `$${unitPrice.toLocaleString('es-MX')} MXN / persona` : 'Por establecer'}</strong>
            </div>
            <div class="pass-row">
              <span>Aforo máximo</span>
              <strong>${ed.maxCapacity} invitados (sujeto a autorización)</strong>
            </div>
          </div>

          <div class="pass-total">
            <span class="pass-total__label">Estimado referencial (Sin cobro)</span>
            <span class="pass-total__val">
              ${totalEstimated != null ? `$${totalEstimated.toLocaleString('es-MX')} MXN` : 'Por definir'}
            </span>
          </div>

          <ul class="pass-includes">
            ${ed.includes.map((inc) => `<li>${inc}</li>`).join('')}
          </ul>

          <p class="micro-disclaimer" style="margin:1.15rem 0 0; width:100%;">
            <span><strong>Simulación sin pago:</strong> no confirma reservaciones reales. Arquitectura preparada para futura integración con Supabase y boletaje.</span>
          </p>
        </div>
      </div>
    `;
  }

  function renderConfirmation() {
    const holder = container.querySelector('#booking-confirmation-holder');
    if (!holder) return;

    const saved = getSavedRegistrations();
    if (!lastSubmission && !saved.length) {
      holder.innerHTML = '';
      return;
    }

    const current = lastSubmission || saved[0];
    holder.innerHTML = `
      <div class="booking-confirmation" role="status" aria-live="polite">
        <h4>Interés registrado · Folio ${current.id}</h4>
        <p>
          Gracias, <strong>${current.fullName}</strong>. Guardamos tu simulación para
          <strong>${current.editionTitle}</strong> (${current.guestsCount} ${
            current.guestsCount === 1 ? 'asistente' : 'asistentes'
          }). Esta acción no realiza cobros ni reservas vinculantes.
        </p>
      </div>
    `;
  }

  function renderBase() {
    container.innerHTML = `
      <div class="booking-modern">
        <div>
          <form id="interest-form" class="minimal-form" novalidate>
            <div class="m-field is-full">
              <label for="sim-edition">Experiencia que te interesa</label>
              <select id="sim-edition" name="editionId" required>
                ${editions
                  .map(
                    (ed) => `
                    <option value="${ed.id}" ${ed.id === selectedEditionId ? 'selected' : ''}>
                      ${ed.editionNumber} — ${ed.title}
                    </option>
                  `
                  )
                  .join('')}
              </select>
            </div>

            <div class="m-field">
              <label>Asistentes</label>
              <div class="guest-stepper">
                <button type="button" data-guest-delta="-1" aria-label="Reducir asistentes">−</button>
                <span id="sim-guest-count">${guestsCount}</span>
                <button type="button" data-guest-delta="1" aria-label="Aumentar asistentes">+</button>
              </div>
            </div>

            <div class="m-field">
              <label for="sim-date-pref">Horario preferido</label>
              <input
                id="sim-date-pref"
                name="preferredDateNote"
                type="text"
                placeholder="Ej. Viernes noche / Piloto"
              />
            </div>

            <div class="m-field">
              <label for="sim-name">Nombre completo *</label>
              <input id="sim-name" name="fullName" type="text" required placeholder="Tu nombre" />
            </div>

            <div class="m-field">
              <label for="sim-email">Correo electrónico *</label>
              <input id="sim-email" name="email" type="email" required placeholder="nombre@correo.com" />
            </div>

            <div class="m-field is-full">
              <label for="sim-phone">Teléfono / WhatsApp (opcional)</label>
              <input id="sim-phone" name="phone" type="tel" placeholder="871 000 0000" />
            </div>

            <div class="m-field is-full">
              <label for="sim-requests">Alergias, maridaje sin alcohol o comentarios</label>
              <textarea
                id="sim-requests"
                name="specialRequests"
                rows="2"
                placeholder="Cuéntanos cualquier preferencia..."
              ></textarea>
            </div>

            <div class="m-field is-full" style="margin-top:0.5rem;">
              <button type="submit" class="btn btn-light" style="width:100%;">
                Registrar interés (Simulación sin pago)
              </button>
            </div>
          </form>

          <div id="booking-confirmation-holder"></div>
        </div>

        <aside id="booking-summary-panel"></aside>
      </div>
    `;

    renderPass();
    renderConfirmation();
  }

  container.addEventListener('change', (event) => {
    if (event.target.id === 'sim-edition') {
      selectedEditionId = event.target.value;
      renderPass();
    }
  });

  container.addEventListener('click', (event) => {
    const deltaBtn = event.target.closest('[data-guest-delta]');
    if (deltaBtn) {
      const delta = Number(deltaBtn.dataset.guestDelta);
      guestsCount = Math.max(1, Math.min(8, guestsCount + delta));
      const countEl = container.querySelector('#sim-guest-count');
      if (countEl) countEl.textContent = String(guestsCount);
      renderPass();
      return;
    }

    const previewBtn = event.target.closest('[data-preview-menu]');
    if (previewBtn && onOpenEdition) {
      onOpenEdition(previewBtn.dataset.previewMenu);
    }
  });

  container.addEventListener('submit', async (event) => {
    if (event.target.id !== 'interest-form') return;
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);
    const fullName = String(formData.get('fullName') || '').trim();
    const email = String(formData.get('email') || '').trim();

    if (!fullName || !email || !email.includes('@')) {
      if (onToast) onToast('Ingresa tu nombre y un correo válido para registrar tu interés.');
      return;
    }

    const ed = getSelectedEdition();
    const estimatedTotalMxn = ed.priceMxn != null ? ed.priceMxn * guestsCount : null;

    lastSubmission = await submitInterestRegistration({
      editionId: ed.id,
      editionSlug: ed.slug,
      editionTitle: `${ed.editionNumber} — ${ed.title}`,
      fullName,
      email,
      phone: String(formData.get('phone') || '').trim(),
      guestsCount,
      preferredDateNote: String(formData.get('preferredDateNote') || '').trim(),
      specialRequests: String(formData.get('specialRequests') || '').trim(),
      estimatedTotalMxn,
    });

    form.reset();
    const select = container.querySelector('#sim-edition');
    if (select) select.value = selectedEditionId;
    renderConfirmation();
    if (onToast) onToast(`Registro simulado guardado para «${ed.title}».`);
  });

  renderBase();

  return {
    selectEdition(editionId) {
      if (editions.some((e) => e.id === editionId)) {
        selectedEditionId = editionId;
        const select = container.querySelector('#sim-edition');
        if (select) select.value = editionId;
        renderPass();
      }
    },
  };
}
