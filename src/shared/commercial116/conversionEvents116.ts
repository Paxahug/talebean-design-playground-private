// Client-only mock conversion event recorder for TaleBean Design Playground.
// Zero network requests; stores recent events in memory/sessionStorage for inspection.

export type ConversionEvent116 =
  | 'homepage_view'
  | 'personalization_started'
  | 'world_selected'
  | 'preview_viewed'
  | 'draft_saved'
  | 'about_view';

const STORAGE_KEY = 'tb_playground_events_v1';

export function recordConversion116(
  event: ConversionEvent116,
  meta?: Record<string, string | number | boolean>
) {
  try {
    const list = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '[]');
    list.push({ event, meta: meta ?? {}, at: new Date().toISOString() });
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(-30)));
  } catch {
    // Ignore storage errors in sandboxed iframes.
  }
}
