/**
 * AROCENA A LA MESA — Laboratorio Creativo Gastronómico: «Crea tu propia obra» (v2)
 * Interacción táctil por pestañas de ingredientes, barra cromática viva y plato
 * multicapa con iluminación de galería. Demostración interactiva (no pedido real).
 */

import { DESSERT_OPTIONS, DEFAULT_DESSERT_STATE } from '../data/dessertBuilder.js';

const TAB_ORDER = [
  { key: 'base', stateKey: 'base', short: 'Base' },
  { key: 'sauces', stateKey: 'sauce', short: 'Salsas' },
  { key: 'fruits', stateKey: 'fruits', short: 'Frutas' },
  { key: 'flowers', stateKey: 'flowers', short: 'Flores' },
  { key: 'textures', stateKey: 'textures', short: 'Texturas' },
  { key: 'decor', stateKey: 'decor', short: 'Remate' },
];

export function initDessertStudio({ container, editions, onOpenEdition }) {
  if (!container) return null;

  const compatibleEditions = editions.filter((ed) => ed.hasDessertActivity);
  let activeTab = 'base';
  let state = {
    ...DEFAULT_DESSERT_STATE,
    fruits: [...DEFAULT_DESSERT_STATE.fruits],
    flowers: [...DEFAULT_DESSERT_STATE.flowers],
    textures: [...DEFAULT_DESSERT_STATE.textures],
  };

  if (compatibleEditions.length && !compatibleEditions.some((e) => e.id === state.editionId)) {
    state.editionId = compatibleEditions[0].id;
  }

  function findOption(groupKey, id) {
    return DESSERT_OPTIONS[groupKey].items.find((item) => item.id === id);
  }

  function renderPlateSvg() {
    const base = findOption('base', state.base) || DESSERT_OPTIONS.base.items[0];
    const sauce = findOption('sauces', state.sauce) || DESSERT_OPTIONS.sauces.items[0];
    const decor = findOption('decor', state.decor) || DESSERT_OPTIONS.decor.items[0];
    const fruits = state.fruits.map((id) => findOption('fruits', id)).filter(Boolean);
    const flowers = state.flowers.map((id) => findOption('flowers', id)).filter(Boolean);
    const textures = state.textures.map((id) => findOption('textures', id)).filter(Boolean);

    let baseShape = '';
    if (base.shape === 'dome') {
      baseShape = `
        <ellipse cx="216" cy="226" rx="78" ry="68" fill="rgba(0,0,0,0.34)" />
        <circle cx="210" cy="212" r="74" fill="${base.color}" stroke="${base.rim}" stroke-width="1.8" />
        <ellipse cx="188" cy="188" rx="30" ry="18" fill="rgba(255,255,255,0.38)" transform="rotate(-28 188 188)" />
      `;
    } else if (base.shape === 'obsidian') {
      baseShape = `
        <ellipse cx="218" cy="226" rx="76" ry="68" fill="rgba(0,0,0,0.48)" />
        <circle cx="210" cy="212" r="72" fill="url(#cacaoDomeGrad)" stroke="${base.rim}" stroke-width="1.4" />
        <path d="M164 180 Q210 150 254 184" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="5" stroke-linecap="round" />
      `;
    } else if (base.shape === 'cloud') {
      baseShape = `
        <g fill="${base.color}" stroke="${base.rim}" stroke-width="1.4">
          <circle cx="210" cy="212" r="58" />
          <circle cx="174" cy="204" r="35" />
          <circle cx="246" cy="208" r="37" />
          <circle cx="212" cy="174" r="35" />
          <circle cx="206" cy="244" r="34" />
        </g>
        <circle cx="206" cy="208" r="34" fill="rgba(215,197,165,0.2)" />
      `;
    } else {
      baseShape = `
        <rect x="138" y="172" width="152" height="90" rx="10" fill="rgba(0,0,0,0.3)" transform="rotate(-8 214 217)" />
        <rect x="134" y="166" width="152" height="90" rx="10" fill="${base.color}" stroke="${base.rim}" stroke-width="1.8" transform="rotate(-8 210 211)" />
        <line x1="152" y1="194" x2="266" y2="177" stroke="rgba(255,255,255,0.28)" stroke-width="2" />
      `;
    }

    const sauceLayer = `
      <g class="plate-layer">
        <path d="M82 264 C126 160, 260 120, 342 158 C306 198, 198 218, 124 296 Z"
          fill="${sauce.color}" opacity="0.92" />
        <path d="M112 246 C158 178, 250 148, 314 166" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="3" stroke-linecap="round" />
        <circle cx="326" cy="248" r="10" fill="${sauce.color}" opacity="0.9" />
        <circle cx="304" cy="274" r="5.5" fill="${sauce.color}" opacity="0.78" />
        <circle cx="108" cy="176" r="6.5" fill="${sauce.color}" opacity="0.82" />
      </g>
    `;

    const textureElements = textures
      .map((tex, idx) => {
        if (tex.id === 'tierra-cacao') {
          return `
            <g fill="${tex.color}" opacity="0.92">
              <circle cx="140" cy="252" r="5" /><circle cx="154" cy="262" r="3.5" />
              <circle cx="164" cy="246" r="5.2" /><circle cx="270" cy="248" r="4.8" />
              <circle cx="282" cy="236" r="3.8" /><circle cx="256" cy="264" r="4.2" />
              <circle cx="130" cy="238" r="3.2" /><circle cx="288" cy="254" r="3" />
            </g>`;
        }
        if (tex.id === 'praline-nuez') {
          return `
            <g fill="${tex.color}" stroke="#F4F1EA" stroke-width="0.6">
              <polygon points="148,235 162,227 169,242 154,247" />
              <polygon points="256,182 272,176 276,193 260,196" />
              <polygon points="236,264 252,258 255,273 240,275" />
            </g>`;
        }
        if (tex.id === 'polvo-pistache') {
          return `
            <g fill="${tex.color}" opacity="0.88">
              <circle cx="182" cy="266" r="3.2" /><circle cx="194" cy="274" r="2.4" />
              <circle cx="204" cy="264" r="3.6" /><circle cx="216" cy="276" r="2.8" />
              <circle cx="228" cy="268" r="3.2" /><circle cx="174" cy="154" r="3" />
              <circle cx="188" cy="146" r="2.5" /><circle cx="200" cy="152" r="3.2" />
            </g>`;
        }
        return `
          <g fill="${tex.color}" stroke="rgba(255,255,255,0.72)" stroke-width="0.9">
            <circle cx="${132 + idx * 14}" cy="214" r="6.5" opacity="0.94" />
            <circle cx="284" cy="204" r="6" opacity="0.94" />
            <circle cx="268" cy="224" r="4.8" opacity="0.9" />
          </g>`;
      })
      .join('');

    const fruitElements = fruits
      .map((fruit) => {
        if (fruit.id === 'higos') {
          return `
            <g>
              <circle cx="174" cy="196" r="18" fill="${fruit.color}" stroke="#E9E5DC" stroke-width="1.2" />
              <circle cx="174" cy="196" r="12" fill="${fruit.accent}" />
              <circle cx="174" cy="196" r="4.5" fill="#F2DEC6" opacity="0.78" />
              <circle cx="248" cy="236" r="15" fill="${fruit.color}" stroke="#E9E5DC" stroke-width="1" />
              <circle cx="248" cy="236" r="9" fill="${fruit.accent}" />
            </g>`;
        }
        if (fruit.id === 'frutos-rojos') {
          return `
            <g>
              <circle cx="234" cy="186" r="10" fill="${fruit.color}" />
              <circle cx="248" cy="196" r="8.5" fill="${fruit.accent}" />
              <circle cx="164" cy="234" r="9" fill="${fruit.color}" />
              <circle cx="231" cy="182" r="2.8" fill="rgba(255,255,255,0.42)" />
            </g>`;
        }
        if (fruit.id === 'citricos') {
          return `
            <g>
              <path d="M186 238 Q210 216 238 234 Q212 260 186 238 Z" fill="${fruit.color}" stroke="${fruit.accent}" stroke-width="1.5" />
              <path d="M140 184 Q160 164 182 178 Q162 200 140 184 Z" fill="${fruit.accent}" stroke="${fruit.color}" stroke-width="1.2" />
            </g>`;
        }
        return `
          <g>
            <ellipse cx="226" cy="222" rx="23" ry="11.5" fill="${fruit.color}" stroke="${fruit.accent}" stroke-width="1.2" transform="rotate(24 226 222)" />
            <ellipse cx="186" cy="172" rx="19" ry="9.5" fill="${fruit.accent}" stroke="${fruit.color}" stroke-width="1" transform="rotate(-18 186 172)" />
          </g>`;
      })
      .join('');

    const flowerElements = flowers
      .map((flower) => {
        if (flower.id === 'cempasuchil') {
          return `
            <g fill="${flower.color}">
              <ellipse cx="150" cy="212" rx="7.5" ry="3.8" transform="rotate(-30 150 212)" />
              <ellipse cx="268" cy="176" rx="8.5" ry="4" transform="rotate(36 268 176)" />
              <ellipse cx="204" cy="156" rx="7.5" ry="3.6" transform="rotate(14 204 156)" />
              <ellipse cx="232" cy="260" rx="7" ry="3.4" transform="rotate(-22 232 260)" />
            </g>`;
        }
        if (flower.id === 'pensamiento') {
          return `
            <g transform="translate(242 212)">
              <circle cx="-6" cy="-5" r="7.5" fill="${flower.color}" />
              <circle cx="6" cy="-5" r="7.5" fill="${flower.color}" />
              <circle cx="0" cy="6.5" r="8" fill="#F4F1EA" stroke="${flower.color}" stroke-width="1.2" />
              <circle cx="0" cy="0" r="3.2" fill="#D4AF37" />
            </g>`;
        }
        if (flower.id === 'lavanda') {
          return `
            <g stroke="#7B8660" stroke-width="1.6" fill="${flower.color}">
              <path d="M146 258 Q174 236 196 204" fill="none" />
              <ellipse cx="184" cy="220" rx="5" ry="2.6" transform="rotate(-40 184 220)" />
              <ellipse cx="192" cy="210" rx="5" ry="2.6" transform="rotate(-40 192 210)" />
              <ellipse cx="176" cy="228" rx="5" ry="2.6" transform="rotate(-40 176 228)" />
            </g>`;
        }
        return `
          <g transform="translate(194 186)" fill="${flower.color}" stroke="#D7C5A5" stroke-width="0.75">
            <circle cx="0" cy="-6.5" r="4.8" />
            <circle cx="6.5" cy="0" r="4.8" />
            <circle cx="0" cy="6.5" r="4.8" />
            <circle cx="-6.5" cy="0" r="4.8" />
            <circle cx="0" cy="0" r="2.4" fill="#D29A38" />
          </g>`;
      })
      .join('');

    let decorLayer = '';
    if (decor.id === 'tuile-carbon') {
      decorLayer = `
        <polygon points="184,152 254,165 238,209 174,192"
          fill="#171616" stroke="rgba(215,197,165,0.45)" stroke-width="1" opacity="0.94" />
        <circle cx="204" cy="176" r="5" fill="${base.color}" opacity="0.78" />
        <circle cx="228" cy="184" r="3.6" fill="${base.color}" opacity="0.78" />
      `;
    } else if (decor.id === 'oro-comestible') {
      decorLayer = `
        <polygon points="204,190 224,182 230,202 212,212" fill="#D4AF37" opacity="0.95" />
        <polygon points="194,214 205,210 208,220 198,222" fill="#F0D27A" opacity="0.9" />
      `;
    } else if (decor.id === 'cristal-azucar') {
      decorLayer = `
        <path d="M160 184 Q212 128 270 178 Q232 230 160 184 Z"
          fill="rgba(244,241,234,0.22)" stroke="rgba(244,241,234,0.85)" stroke-width="1.5" />
      `;
    } else {
      decorLayer = `
        <g stroke="#6E7A56" stroke-width="2.2" stroke-linecap="round">
          <path d="M188 228 Q226 196 268 152" fill="none" />
          <line x1="212" y1="208" x2="208" y2="195" />
          <line x1="224" y1="197" x2="238" y2="194" />
          <line x1="238" y1="183" x2="234" y2="170" />
          <line x1="250" y1="170" x2="264" y2="167" />
        </g>`;
    }

    return `
      <svg class="dessert-plate-svg" viewBox="0 0 420 420" role="img" aria-label="Composición visual interactiva de tu postre">
        <defs>
          <radialGradient id="porcelainGrad" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#FAF8F3" />
            <stop offset="65%" stop-color="#EAE4D8" />
            <stop offset="100%" stop-color="#C9BFA9" />
          </radialGradient>
          <radialGradient id="cacaoDomeGrad" cx="34%" cy="28%" r="70%">
            <stop offset="0%" stop-color="#523B36" />
            <stop offset="58%" stop-color="#291D1B" />
            <stop offset="100%" stop-color="#150F0E" />
          </radialGradient>
        </defs>

        <!-- Plato artesanal de galería -->
        <circle cx="210" cy="210" r="186" fill="url(#porcelainGrad)" stroke="rgba(244,241,234,0.4)" stroke-width="2" />
        <circle cx="210" cy="210" r="144" fill="none" stroke="rgba(23,23,23,0.1)" stroke-width="1.2" />

        ${sauceLayer}
        <g class="plate-layer">${baseShape}</g>
        <g class="plate-layer">${textureElements}</g>
        <g class="plate-layer">${fruitElements}</g>
        <g class="plate-layer">${flowerElements}</g>
        <g class="plate-layer">${decorLayer}</g>
      </svg>
    `;
  }

  function buildReading() {
    const activeEdition =
      compatibleEditions.find((e) => e.id === state.editionId) || compatibleEditions[0];
    const base = findOption('base', state.base);
    const sauce = findOption('sauces', state.sauce);
    const decor = findOption('decor', state.decor);
    const fruits = state.fruits.map((id) => findOption('fruits', id)).filter(Boolean);
    const flowers = state.flowers.map((id) => findOption('flowers', id)).filter(Boolean);
    const textures = state.textures.map((id) => findOption('textures', id)).filter(Boolean);

    const palette = [
      base.color,
      sauce.color,
      ...fruits.map((f) => f.color),
      ...flowers.map((f) => f.color),
      ...textures.map((t) => t.color),
      decor.color,
    ].slice(0, 6);

    const fragments = [];
    if (fruits.length) fragments.push(fruits.map((f) => f.artTerm).join(' y '));
    if (flowers.length) fragments.push(flowers.map((f) => f.artTerm).join(' con '));
    if (textures.length) fragments.push(textures.map((t) => t.artTerm).join(', '));

    const title =
      activeEdition?.slug === 'sabores-del-impresionismo'
        ? 'Estudio Impresionista en Plato'
        : 'Composición Contemporánea de Autor';

    const story = `Parte de ${base.artTerm}, atravesado por ${sauce.artTerm} y coronado con ${decor.artTerm}${
      fragments.length ? `, integrando ${fragments.join('; ')}.` : '.'
    }`;

    const chips = [
      base.name,
      sauce.name,
      ...fruits.map((f) => f.name),
      ...flowers.map((f) => f.name),
      ...textures.map((t) => t.name),
      decor.name,
    ];

    return { activeEdition, sauceColor: sauce.color, title, story, palette, chips };
  }

  function render() {
    const { activeEdition, sauceColor, title, story, palette, chips } = buildReading();
    const activeTabMeta = TAB_ORDER.find((t) => t.key === activeTab) || TAB_ORDER[0];
    const activeGroup = DESSERT_OPTIONS[activeTabMeta.key];

    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-stage" style="--lab-glow: ${sauceColor};">
          <div class="lab-stage__head">
            <span class="pill-badge pill-badge--dark">Demostración interactiva · Sin pedido real</span>
            <span class="kicker" style="color: var(--color-sand);">${activeEdition ? activeEdition.editionNumber : 'LAB'}</span>
          </div>

          <div class="lab-edition-pills" role="group" aria-label="Cenas compatibles con esta actividad">
            ${compatibleEditions
              .map(
                (ed) => `
                <button
                  type="button"
                  class="lab-edition-pill ${ed.id === state.editionId ? 'is-active' : ''}"
                  data-studio-edition="${ed.id}"
                >
                  ${ed.editionNumber} · ${ed.title}
                </button>
              `
              )
              .join('')}
          </div>

          <div class="lab-plate-wrap">
            ${renderPlateSvg()}
          </div>

          <div class="lab-palette-bar">
            <span class="lab-palette-bar__label">Paleta viva de tu creación</span>
            <div class="lab-palette-swatches">
              ${palette.map((hex) => `<span class="lab-palette-dot" style="background-color:${hex};" title="${hex}"></span>`).join('')}
            </div>
          </div>

          <div>
            <span class="kicker" style="font-size:0.78rem;">Ficha de tu postre · ${activeEdition ? activeEdition.artisticTheme : ''}</span>
            <h3 class="lab-placard__title">${title}</h3>
            <p class="lab-placard__story">${story}</p>
          </div>
        </div>

        <div class="lab-controls">
          <div class="lab-tabs" role="tablist" aria-label="Capas del postre">
            ${TAB_ORDER.map((tab) => {
              const val = state[tab.stateKey];
              const count = Array.isArray(val) ? val.length : val ? 1 : 0;
              return `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${activeTab === tab.key}"
                  class="lab-tab ${activeTab === tab.key ? 'is-active' : ''}"
                  data-lab-tab="${tab.key}"
                >
                  ${tab.short}
                  <span class="lab-tab__count">${count}</span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="lab-tray">
            <div class="lab-tray__head">
              <h3 class="lab-tray__title">${activeGroup.label}</h3>
              <span class="lab-tray__hint">${activeGroup.hint}</span>
            </div>

            <div class="lab-options-grid">
              ${activeGroup.items
                .map((item) => {
                  const isSelected = activeGroup.multi
                    ? state[activeTabMeta.stateKey].includes(item.id)
                    : state[activeTabMeta.stateKey] === item.id;
                  return `
                    <button
                      type="button"
                      class="lab-tile ${isSelected ? 'is-selected' : ''}"
                      data-state-key="${activeTabMeta.stateKey}"
                      data-multi="${activeGroup.multi}"
                      data-item-id="${item.id}"
                      aria-pressed="${isSelected}"
                    >
                      <span class="lab-droplet" style="background-color:${item.color};"></span>
                      <span>
                        <span class="lab-tile__name">${item.name}</span>
                        <span class="lab-tile__note">${item.note}</span>
                      </span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="lab-active-chips" aria-label="Elementos activos en tu plato">
            ${chips.map((chip) => `<span class="lab-chip">${chip}</span>`).join('')}
          </div>

          <div class="lab-actions">
            <button type="button" class="btn btn-dark btn-sm" data-studio-action="randomize">
              Sorpréndeme
            </button>
            <button type="button" class="btn btn-ghost-dark btn-sm" data-studio-action="reset">
              Reiniciar
            </button>
            ${
              activeEdition
                ? `<button type="button" class="btn btn-burgundy btn-sm" data-studio-action="open-edition" data-edition-id="${activeEdition.id}">
                    Ver menú de ${activeEdition.editionNumber} →
                  </button>`
                : ''
            }
          </div>

          <p class="micro-disclaimer" style="margin:0;">
            <span><strong>Actividad exclusiva:</strong> disponible únicamente en cenas participativas (${compatibleEditions
              .map((e) => e.editionNumber)
              .join(' y ')}). Exploración visual conceptual.</span>
          </p>
        </div>
      </div>
    `;
  }

  container.addEventListener('click', (event) => {
    const tabBtn = event.target.closest('[data-lab-tab]');
    if (tabBtn) {
      activeTab = tabBtn.dataset.labTab;
      render();
      return;
    }

    const editionBtn = event.target.closest('[data-studio-edition]');
    if (editionBtn) {
      state.editionId = editionBtn.dataset.studioEdition;
      render();
      return;
    }

    const tileBtn = event.target.closest('.lab-tile');
    if (tileBtn) {
      const stateKey = tileBtn.dataset.stateKey;
      const isMulti = tileBtn.dataset.multi === 'true';
      const itemId = tileBtn.dataset.itemId;

      if (isMulti) {
        const current = state[stateKey];
        state[stateKey] = current.includes(itemId)
          ? current.filter((x) => x !== itemId)
          : [...current, itemId];
      } else {
        state[stateKey] = itemId;
      }
      render();
      return;
    }

    const actionBtn = event.target.closest('[data-studio-action]');
    if (actionBtn) {
      const action = actionBtn.dataset.studioAction;
      if (action === 'reset') {
        state = {
          ...DEFAULT_DESSERT_STATE,
          editionId: state.editionId,
          fruits: [...DEFAULT_DESSERT_STATE.fruits],
          flowers: [...DEFAULT_DESSERT_STATE.flowers],
          textures: [...DEFAULT_DESSERT_STATE.textures],
        };
        render();
      } else if (action === 'randomize') {
        const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
        const pickMany = (arr) => {
          const shuffled = [...arr].sort(() => Math.random() - 0.5);
          return shuffled.slice(0, Math.random() > 0.4 ? 2 : 1).map((i) => i.id);
        };
        state = {
          editionId: state.editionId,
          base: pick(DESSERT_OPTIONS.base.items),
          sauce: pick(DESSERT_OPTIONS.sauces.items),
          decor: pick(DESSERT_OPTIONS.decor.items),
          fruits: pickMany(DESSERT_OPTIONS.fruits.items),
          flowers: pickMany(DESSERT_OPTIONS.flowers.items),
          textures: pickMany(DESSERT_OPTIONS.textures.items),
        };
        render();
      } else if (action === 'open-edition' && onOpenEdition) {
        onOpenEdition(actionBtn.dataset.editionId);
      }
    }
  });

  render();

  return {
    selectEdition(editionId) {
      if (compatibleEditions.some((e) => e.id === editionId)) {
        state.editionId = editionId;
        render();
      }
    },
  };
}
