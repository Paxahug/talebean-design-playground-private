import { journeyStorageKey } from './customer-journey';
import { navigatePlayground } from '@/adapters/router';

export type JourneyInputPatch = {
  preferredName?: string;
  age?: number;
  productLine?: string;
  world?: string;
  illustrationStyle?: string;
};

export function saveJourneySelection(
  patch: JourneyInputPatch,
  _flags?: { theme?: boolean; style?: boolean }
) {
  try {
    const existing = JSON.parse(sessionStorage.getItem(journeyStorageKey) ?? '{}');
    const merged = {
      ...existing,
      input: {
        ...(existing?.input ?? {}),
        ...patch,
      },
      savedAt: new Date().toISOString(),
    };
    sessionStorage.setItem(journeyStorageKey, JSON.stringify(merged));
  } catch {
    // Client-only mock adapter; ignore storage errors in restricted contexts.
  }
}

export function enterJourney(
  patch: JourneyInputPatch,
  flags?: { theme?: boolean; style?: boolean }
) {
  saveJourneySelection(patch, flags);
  navigatePlayground('/create');
}
