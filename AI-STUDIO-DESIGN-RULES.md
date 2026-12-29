# AI Studio Design Rules — TaleBean Design Playground

1. **Allowed Edit Zones**:
   - Marketing copy: `src/content/marketing-content.vi.json` (`CONTENT_ONLY`)
   - Visual styling/spacing: `src/styles/*.css`, `src/components/**/*.css` (`CSS_ONLY`)
   - Motion experiments: `src/motion/*`, `src/pages/AnimationPlaygroundPage.tsx` (`ANIMATION_ONLY`)
   - Approved marketing imagery: `public/**` (`ASSET_ONLY`)
2. **Locked / Protected Boundaries (DO NOT EDIT)**:
   - `src/content/protected-boundaries.readonly.json` (simulated pricing, legal entity, privacy policy, zero-budget flags)
   - `src/lib/**` and `src/shared/**`
3. **Annotation Mode**:
   - Preserve `data-tb-content-id` and `data-tb-component-id` attributes when editing components.
4. **Vietnamese Typography & Mobile**:
   - Keep full Vietnamese diacritics (NFC), Lora / Plus Jakarta Sans / Playfair Display fonts, and 0 horizontal overflow at 360px & 390px.
