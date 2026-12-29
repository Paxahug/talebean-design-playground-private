# Component Source Map (`talebean-design-playground`)

- Canonical source branch: `Paxahug/tb-wave-116-commercial-exp`
- Canonical source commit: `6dca6113db3517a9bec70162b7dfd4019aa48365`

| Playground Path | Canonical Path | Adaptation Notes |
|---|---|---|
| `src/components/hybrid/HybridHome.tsx` | `components/hybrid/HybridHome.tsx` | Adapted Next.js Link/router to client-only adapter; centralized marketing copy via marketing-content.vi.json; added data-tb-content-id/data-tb-component-id. |
| `src/components/hybrid/Commercial116.tsx` | `components/hybrid/Commercial116.tsx` | Zero-AI deterministic cover preview, 3-page spread flip, 6 optional Gift fields, simulated packages from protected-boundaries.readonly.json. |
| `src/components/hybrid/PhysicalBook.tsx` | `components/hybrid/PhysicalBook.tsx` | Direct reuse of canonical PhysicalBook component and hybrid.module.css. |
| `src/components/hybrid/SampleBookExplorer.tsx` | `components/hybrid/SampleBookExplorer.tsx` | Direct reuse with client-only ExcerptReader adapter using approved customer-preview spreads. |
| `src/components/hybrid/StyleExplorer.tsx` | `components/hybrid/StyleExplorer.tsx` | Direct reuse of canonical StyleExplorer component. |
| `src/components/sky/JourneyHeader.tsx` | `components/sky/JourneyHeader.tsx` | Adapted Next.js Link/usePathname to client-only router; preserved responsive mobile <details> menu. |
| `src/components/SiteFooter.tsx` | `components/SiteFooter.tsx` | Adapted Next.js Link/usePathname to client-only router and playground siteConfig. |
| `src/pages/AboutPage.tsx` | `app/about/page.tsx` | Adapted canonical About page with centralized marketing-content IDs. |
| `src/pages/CreatePage.tsx` | `app/create/page.tsx` | Wraps CommercialPreview116 + CommercialTrust116 + CandidatePackages116 without server/factory coupling. |
| `src/pages/AnimationPlaygroundPage.tsx` | _(Playground-only)_ | New isolated /animation-playground route showcasing 9 motion primitives without altering homepage. |
