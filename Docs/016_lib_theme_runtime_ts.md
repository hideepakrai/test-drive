# kalpGo Build Doc: lib/theme-runtime.ts

## Purpose
This blueprint acts as the imperative visual engine driving white-label branding across the SaaS ecosystem without requiring compilation steps.

## Placement
- **Source Blueprint File**: `016_lib_theme_runtime_ts.md`
- **Original Module Path**: `lib/theme-runtime.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\lib\theme-runtime.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `Runtime Theme Layer`
- **Execution Phase**: `Phase 03 - Tenant Data Models and Domain Services`

## Flow Fit
- **Phase Objective**: Implement the tenant-aware persistence layer, business models, product mutation logic, cart behavior, and runtime theming engine.
- **Why This File Exists**: This blueprint acts as the imperative visual engine driving white-label branding across the SaaS ecosystem without requiring compilation steps.
- **Implementation Order In Phase**: 7

## Smart Build Intent
Preserve the runtime theming engine, but keep DOM mutation tightly bounded and idempotent so design updates do not create hidden global breakage.

## Keep / Improve / Avoid
### Keep
- **Imperative DOM Mutation**: Executes raw native JS `document.documentElement.style.setProperty()` to override TailwindCSS internal hexcode mappings globally, translating database JSON configurations into actual runtime colors natively.
- **Preference Resolution**: Analyzes `payload.appearance.mode` resolving complex permutations between explicit user settings (`dark`, `light`) and operating system pass-through preferences using `window.matchMedia('(prefers-color-scheme: dark)')`.

### Improve
- Browser guards and event handling that fail safely outside the happy path.
- Idempotent runtime behavior across repeated calls or multiple tabs.
- Smaller helper functions for normalization and side effects.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

### Avoid
- Do not mutate global browser state without making the operation repeat-safe.
- Do not assume window, document, or localStorage always exist.
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

## Dependency Map
### Upstream Documents
- None inside the documented blueprint set.

### Raw Import Surface
- No explicit imports were captured from the blueprint code block.

### Downstream Documents
- 020_components_themeinjector_tsx.md -> components/ThemeInjector.tsx

## Master Logic Notes
- Runtime theming is a global side-effect surface; small mistakes cascade across the entire UI.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `lib/theme-runtime.ts` for the KalpGo architecture.

Context:
- Phase: Phase 03 - Tenant Data Models and Domain Services
- Layer: Runtime Theme Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint acts as the imperative visual engine driving white-label branding across the SaaS ecosystem without requiring compilation steps.
- Smart Intent: Preserve the runtime theming engine, but keep DOM mutation tightly bounded and idempotent so design updates do not create hidden global breakage.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Imperative DOM Mutation**: Executes raw native JS `document.documentElement.style.setProperty()` to override TailwindCSS internal hexcode mappings globally, translating database JSON configurations into actual runtime colors natively.
- **Preference Resolution**: Analyzes `payload.appearance.mode` resolving complex permutations between explicit user settings (`dark`, `light`) and operating system pass-through preferences using `window.matchMedia('(prefers-color-scheme: dark)')`.

Improve deliberately:
- Browser guards and event handling that fail safely outside the happy path.
- Idempotent runtime behavior across repeated calls or multiple tabs.
- Smaller helper functions for normalization and side effects.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

Avoid deliberately:
- Do not mutate global browser state without making the operation repeat-safe.
- Do not assume window, document, or localStorage always exist.
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

Dependencies to respect:
- No direct dependencies were captured from the blueprint code block.

Downstream consumers to protect:
- 020_components_themeinjector_tsx.md (components/ThemeInjector.tsx)

Task:
1. Rebuild or refine the module so it is production-usable, typed, and readable.
2. Preserve the exported API and naming implied by the blueprint snapshot unless a compatible correction is required.
3. Improve weak legacy patterns where necessary without broadening scope.
4. Keep tenant isolation, role boundaries, and runtime safety intact.
5. Return the final implementation plus any tightly-coupled companion edits needed for the module to work.

Done means:
- The file compiles in its expected runtime boundary.
- The contract matches the source blueprint intent.
- Edge cases mentioned in the responsibilities are covered.
- Known weak legacy shortcuts have been either hardened, isolated, or clearly flagged.
- You provide a short verification summary after coding.
```

### Integration Prompt
```text
You have completed `lib/theme-runtime.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- 020_components_themeinjector_tsx.md (components/ThemeInjector.tsx)
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `lib/theme-runtime.ts` against this checklist:
- Does it preserve the original blueprint purpose and exported surface?
- Are tenant boundaries, auth boundaries, or client/server runtime boundaries handled safely?
- Are error paths explicit, typed, and non-destructive?
- Are state normalization and persistence rules deterministic?
- What would fail first in production, and how should that be hardened without rewriting the module?
```

## Acceptance Checklist
- Browser-only APIs are guarded so server execution does not break.
- Cross-tab or runtime side effects are deterministic and event-driven.
- State normalization is consistent across read, write, and recompute flows.
- Export names and payload shapes match the blueprint snapshot.
- Error paths fail safely and do not leak cross-tenant state.
- The implementation stays aligned with the module's direct dependencies and downstream consumers.

## Blueprint Snapshot
### Original Overview
This blueprint acts as the imperative visual engine driving white-label branding across the SaaS ecosystem without requiring compilation steps.

### Original Responsibilities
- **Imperative DOM Mutation**: Executes raw native JS `document.documentElement.style.setProperty()` to override TailwindCSS internal hexcode mappings globally, translating database JSON configurations into actual runtime colors natively.
- **Preference Resolution**: Analyzes `payload.appearance.mode` resolving complex permutations between explicit user settings (`dark`, `light`) and operating system pass-through preferences using `window.matchMedia('(prefers-color-scheme: dark)')`.

### Exact Source Reference
```typescript
interface ThemePayload {
    colors?: Record<string, string>;
    brand?: Record<string, string>;
    buttons?: Record<string, string>;
    typography?: Record<string, string>;
    appearance?: Record<string, string>;
    layout?: Record<string, string>;
    borderRadius?: string | number;
}

function hexToRgb(hex: string): string {
    const value = hex.replace('#', '');
    if (value.length !== 6) return '0 240 255';
    const r = parseInt(value.slice(0, 2), 16);
    const g = parseInt(value.slice(2, 4), 16);
    const b = parseInt(value.slice(4, 6), 16);
    return `${r} ${g} ${b}`;
}

export function applyRuntimeTheme(payload: ThemePayload): void {
    const root = document.documentElement;
    const colors = payload.colors || payload.brand || {};
    const buttons = payload.buttons || {};
    const typography = payload.typography || {};
    const appearance = payload.appearance || {};
    const layout = payload.layout || {};

    const primary = colors.primary || '#00f0ff';
    const secondary = colors.secondary || '#8b5cf6';
    const accent = colors.accent || '#10b981';
    const background = colors.background || '#030712';
    const foreground = colors.foreground || '#f8fafc';
    const muted = colors.muted || '#94a3b8';
    const border = colors.border || 'rgba(31, 41, 55, 0.8)';
    const card = colors.card || 'rgba(17, 24, 39, 0.6)';

    root.style.setProperty('--color-primary', primary);
    root.style.setProperty('--color-secondary', secondary);
    root.style.setProperty('--color-accent', accent);
    root.style.setProperty('--color-background', background);

    root.style.setProperty('--primary', primary);
    root.style.setProperty('--secondary', secondary);
    root.style.setProperty('--background', background);
    root.style.setProperty('--surface', card);
    root.style.setProperty('--text', foreground);
    root.style.setProperty('--muted', muted);
    root.style.setProperty('--border', border);
    root.style.setProperty('--gradient-primary-rgb', hexToRgb(primary));
    root.style.setProperty('--gradient-secondary-rgb', hexToRgb(secondary));

    if (typography.bodyFont) root.style.setProperty('--font-brand', typography.bodyFont);
    const radius = buttons.radius || payload.borderRadius;
    if (radius) root.style.setProperty('--radius', `${radius}px`);

    const requestedMode = appearance.mode;
    let mode = requestedMode === 'light' ? 'light' : 'dark';
    if (requestedMode === 'system' && typeof window !== 'undefined') {
        const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches;
        mode = prefersDark ? 'dark' : 'light';
    }
    const chrome = appearance.chrome === 'flat' || appearance.chrome === 'solid' ? appearance.chrome : 'glass';
    root.setAttribute('data-theme-mode', mode);
    root.setAttribute('data-theme-chrome', chrome);

    if (layout.sidebar) root.setAttribute('data-admin-sidebar', layout.sidebar);
    if (layout.layout) root.setAttribute('data-admin-layout', layout.layout);
    if (layout.density) root.setAttribute('data-admin-density', layout.density);
    if (layout.direction) root.setAttribute('dir', layout.direction === 'rtl' ? 'rtl' : 'ltr');
}
```
