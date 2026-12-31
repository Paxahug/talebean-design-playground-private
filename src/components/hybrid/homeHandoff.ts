export const HOME_STUDIO_HANDOFF_KEY = 'tb_home_studio_handoff_v1';
export const STUDIO_DRAFT_KEY = 'tb116_playground_draft_v1';

export type CharacterLookId = 'short-hair' | 'long-hair' | 'curly-hair' | 'glasses';

export interface HomeStudioHandoff {
  preferredName?: string;
  characterLook?: CharacterLookId;
  world?: string;
  customIdea?: string;
  illustrationStyle?: string;
  updatedAt?: number;
}

export const CHARACTER_LOOK_MAP: Record<
  CharacterLookId,
  {
    labelVi: string;
    labelEn: string;
    hair?: string;
    glasses?: string;
  }
> = {
  'short-hair': {
    labelVi: 'Tóc ngắn',
    labelEn: 'Short hair',
    hair: 'Tóc ngắn gọn',
    glasses: 'Không đeo kính',
  },
  'long-hair': {
    labelVi: 'Tóc dài',
    labelEn: 'Long hair',
    hair: 'Tóc dài buộc gọn',
    glasses: 'Không đeo kính',
  },
  'curly-hair': {
    labelVi: 'Tóc xoăn',
    labelEn: 'Curly hair',
    hair: 'Tóc xoăn nhẹ',
    glasses: 'Không đeo kính',
  },
  glasses: {
    labelVi: 'Đeo kính',
    labelEn: 'Glasses',
    glasses: 'Kính tròn nhỏ',
  },
};

export function loadHomeStudioHandoff(): HomeStudioHandoff | null {
  try {
    const raw = sessionStorage.getItem(HOME_STUDIO_HANDOFF_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as HomeStudioHandoff) : null;
  } catch {
    return null;
  }
}

export function saveHomeStudioHandoff(patch: HomeStudioHandoff): void {
  try {
    const existing = loadHomeStudioHandoff() ?? {};
    const next: HomeStudioHandoff = {
      ...existing,
      ...patch,
      updatedAt: Date.now(),
    };
    sessionStorage.setItem(HOME_STUDIO_HANDOFF_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

/**
 * Synchronizes entry state into BOTH the handoff store and the /create studio draft
 * so any entry point (Home Worlds, Home Styles, Sample Reader, /stories, /styles)
 * arrives with accurate name, world, art style, and a fresh cover title (never stale).
 */
export function prepareCreateEntry(
  patch: HomeStudioHandoff,
  options?: { clearCustomIdea?: boolean; resetCustomTitle?: boolean }
): void {
  try {
    const existingHandoff = loadHomeStudioHandoff() ?? {};
    const nextHandoff: HomeStudioHandoff = {
      ...existingHandoff,
      ...patch,
      ...(options?.clearCustomIdea ? { customIdea: '' } : {}),
      updatedAt: Date.now(),
    };
    sessionStorage.setItem(HOME_STUDIO_HANDOFF_KEY, JSON.stringify(nextHandoff));

    const existingDraftRaw = sessionStorage.getItem(STUDIO_DRAFT_KEY);
    if (existingDraftRaw) {
      const parsedDraft = JSON.parse(existingDraftRaw);
      if (parsedDraft && typeof parsedDraft === 'object') {
        const nextDraft: Record<string, unknown> = { ...parsedDraft };

        if (typeof patch.preferredName === 'string' && patch.preferredName.trim()) {
          nextDraft.name = patch.preferredName.trim();
        }
        if (typeof patch.world === 'string' && patch.world) {
          if (parsedDraft.world !== patch.world || options?.resetCustomTitle) {
            nextDraft.customTitle = '';
          }
          nextDraft.world = patch.world;
        } else if (options?.resetCustomTitle) {
          nextDraft.customTitle = '';
        }
        if (typeof patch.illustrationStyle === 'string' && patch.illustrationStyle) {
          nextDraft.style = patch.illustrationStyle;
        }
        if (options?.clearCustomIdea) {
          nextDraft.storyIdea = '';
        } else if (typeof patch.customIdea === 'string') {
          nextDraft.storyIdea = patch.customIdea.trim();
        }
        if (patch.characterLook && CHARACTER_LOOK_MAP[patch.characterLook]) {
          const look = CHARACTER_LOOK_MAP[patch.characterLook];
          if (look.hair) nextDraft.hair = look.hair;
          if (look.glasses) nextDraft.glasses = look.glasses;
        }

        sessionStorage.setItem(STUDIO_DRAFT_KEY, JSON.stringify(nextDraft));
      }
    }
  } catch {
    // Ignore storage errors
  }
}
