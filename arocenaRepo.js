/**
 * AROCENA A LA MESA — Capa de Repositorio conectada a Supabase
 * Proyecto: arocena-a-la-mesa (https://trlkjfhgizpdhwyrzemr.supabase.co)
 *
 * Lee ediciones, menús y perfiles desde Supabase con respaldo automático local
 * (para funcionar también sin conexión), y guarda los registros de interés
 * directamente en `public.interest_registrations` (RLS: inserción pública,
 * sin lectura pública para proteger los datos de los asistentes).
 */

import { EDITIONS } from '../data/editions.js';
import { DEMO_CHEFS } from '../data/chefs.js';

export const SUPABASE_CONFIG = {
  enabled: true,
  url: 'https://trlkjfhgizpdhwyrzemr.supabase.co',
  publishableKey: 'sb_publishable_BmhA0gHVKQE3AAK5jgpyWQ_d9LgtiDh',
};

const STORAGE_KEY = 'arocena_mesa_interest_simulations_v1';

function buildHeaders(extra = {}) {
  return {
    apikey: SUPABASE_CONFIG.publishableKey,
    ...extra,
  };
}

function mapEditionRow(row) {
  const menuRows = Array.isArray(row.menu_items)
    ? [...row.menu_items].sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
    : [];

  return {
    id: row.id,
    slug: row.slug,
    editionNumber: row.edition_number,
    title: row.title,
    subtitle: row.subtitle,
    category: row.category,
    status: row.status,
    layoutSpan: row.layout_span || 'standard',
    accentColor: row.accent_color || '#54242C',
    surfaceTint: row.surface_tint || '#171717',
    artisticTheme: row.artistic_theme,
    shortDescription: row.short_description,
    story: row.story,
    artisticInspiration: row.artistic_inspiration,
    chefLabel: row.chef_label,
    chefNote: row.chef_note,
    eventDate: row.event_date,
    eventSchedule: row.event_schedule,
    accessInfo: row.access_info,
    priceMxn: row.price_mxn != null ? Number(row.price_mxn) : null,
    coursesCount: row.courses_count || 4,
    maxCapacity: row.max_capacity || 30,
    hasDessertActivity: Boolean(row.has_dessert_activity),
    dessertActivityContext: row.dessert_activity_context,
    image: row.hero_image_url,
    includes: Array.isArray(row.includes) ? row.includes : [],
    menu: menuRows.map((m) => ({
      id: m.id,
      course: m.course_type,
      name: m.name,
      artisticTag: m.artistic_tag,
      priceLabel: m.price_label,
      ingredients: m.ingredients_description,
      story: m.curatorial_story,
      pairingNote: m.pairing_note,
      chefCredit: m.chef_credit,
      image: m.image_url,
    })),
  };
}

function mapChefRow(row) {
  return {
    id: row.id,
    slug: row.slug,
    isDemo: Boolean(row.is_demo),
    badge: row.badge || 'Perfil demostrativo',
    name: row.display_name,
    project: row.project_name,
    specialty: row.specialty,
    philosophy: row.culinary_philosophy,
    featuredMenus: Array.isArray(row.featured_concepts) ? row.featured_concepts : [],
    image: row.image_url,
  };
}

export async function fetchEditions() {
  if (SUPABASE_CONFIG.enabled && SUPABASE_CONFIG.url && SUPABASE_CONFIG.publishableKey) {
    try {
      const response = await fetch(
        `${SUPABASE_CONFIG.url}/rest/v1/editions?select=*,menu_items(*)&is_published=eq.true&order=sort_order.asc`,
        { headers: buildHeaders() }
      );
      if (response.ok) {
        const rows = await response.json();
        if (Array.isArray(rows) && rows.length > 0) {
          return rows.map(mapEditionRow);
        }
      }
    } catch {
      // Respaldo silencioso a datos locales si se abre sin internet
    }
  }
  return EDITIONS;
}

export async function fetchEditionById(id) {
  const editions = await fetchEditions();
  return editions.find((item) => item.id === id || item.slug === id) || null;
}

export async function fetchChefs() {
  if (SUPABASE_CONFIG.enabled && SUPABASE_CONFIG.url && SUPABASE_CONFIG.publishableKey) {
    try {
      const response = await fetch(
        `${SUPABASE_CONFIG.url}/rest/v1/chefs?select=*&is_published=eq.true&order=sort_order.asc`,
        { headers: buildHeaders() }
      );
      if (response.ok) {
        const rows = await response.json();
        if (Array.isArray(rows) && rows.length > 0) {
          return rows.map(mapChefRow);
        }
      }
    } catch {
      // Respaldo silencioso a datos locales
    }
  }
  return DEMO_CHEFS;
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function submitInterestRegistration(payload) {
  const record = {
    id: `SIM-${Date.now().toString(36).toUpperCase()}`,
    ...payload,
    isSimulation: true,
    syncedToSupabase: false,
    createdAt: new Date().toISOString(),
  };

  if (SUPABASE_CONFIG.enabled && SUPABASE_CONFIG.url && SUPABASE_CONFIG.publishableKey) {
    try {
      const response = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/interest_registrations`, {
        method: 'POST',
        headers: buildHeaders({
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        }),
        body: JSON.stringify({
          edition_id: UUID_REGEX.test(String(record.editionId || '')) ? record.editionId : null,
          edition_slug: record.editionSlug || null,
          edition_title: record.editionTitle,
          full_name: record.fullName,
          email: record.email,
          phone: record.phone || null,
          guests_count: record.guestsCount,
          preferred_date_note: record.preferredDateNote || null,
          special_requests: record.specialRequests || null,
          estimated_total_mxn: record.estimatedTotalMxn ?? null,
          is_simulation: true,
        }),
      });
      if (response.ok) {
        record.syncedToSupabase = true;
      }
    } catch {
      // Si falla red, se guarda localmente para no interrumpir al visitante
    }
  }

  const existing = getSavedRegistrations();
  existing.unshift(record);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 12)));
  } catch {
    // Silencioso si el almacenamiento local no está disponible
  }
  return record;
}

export function getSavedRegistrations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
