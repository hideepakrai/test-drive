# kalpGo Build Doc: components/ThemeInjector.tsx

## Purpose
This blueprint acts as a headless interceptor component resolving dynamic styling context on the client edge.

## Placement
- **Source Blueprint File**: `020_components_themeinjector_tsx.md`
- **Original Module Path**: `components/ThemeInjector.tsx`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\components\ThemeInjector.tsx`
- **Module Type**: `React Component / Assembly`
- **Architecture Layer**: `Client Component Layer`
- **Execution Phase**: `Phase 04 - UI Shells and Session Boundaries`

## Flow Fit
- **Phase Objective**: Build the authenticated and public application wrappers, navigation shell, auth providers, and client-side theme injector.
- **Why This File Exists**: This blueprint acts as a headless interceptor component resolving dynamic styling context on the client edge.
- **Implementation Order In Phase**: 4

## Smart Build Intent
Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Keep / Improve / Avoid
### Keep
- **Path Analysis Engine**: Features deep URL analysis regex mimicking wildcard server rules natively (`resolveTenantHint`) parsing tenant slugs out of public structures (like `/p/tenant/[tenantSlug]`).
- **Cascade Fetching**: Attempts rolling sequence fetches for brand theme context against `/api/public/business`, `/api/settings/admin-theme`, or fallback routes.
- **Cross-Tab Reactivity**: Listens explicitly to `kalp-theme-refresh` global window events allowing the Studio UI Editor to stream color palettes locally without relying on heavy WebSocket pipes.

### Improve
- Simpler state transitions so routing and hydration remain predictable.
- Client-only effects guarded cleanly to avoid render-time surprises.
- Context shape and lifecycle logic made easier to reason about.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

### Avoid
- Do not let route guards create redirect loops or hydration mismatches.
- Do not hide critical auth state inside opaque side effects.
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

## Dependency Map
### Upstream Documents
- 016_lib_theme_runtime_ts.md -> lib/theme-runtime.ts

### Raw Import Surface
- react
- @/lib/theme-runtime

### Downstream Documents
- None inside the documented blueprint set.

## Master Logic Notes
- Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `components/ThemeInjector.tsx` for the KalpGo architecture.

Context:
- Phase: Phase 04 - UI Shells and Session Boundaries
- Layer: Client Component Layer
- Module Type: React Component / Assembly
- Purpose: This blueprint acts as a headless interceptor component resolving dynamic styling context on the client edge.
- Smart Intent: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Path Analysis Engine**: Features deep URL analysis regex mimicking wildcard server rules natively (`resolveTenantHint`) parsing tenant slugs out of public structures (like `/p/tenant/[tenantSlug]`).
- **Cascade Fetching**: Attempts rolling sequence fetches for brand theme context against `/api/public/business`, `/api/settings/admin-theme`, or fallback routes.
- **Cross-Tab Reactivity**: Listens explicitly to `kalp-theme-refresh` global window events allowing the Studio UI Editor to stream color palettes locally without relying on heavy WebSocket pipes.

Improve deliberately:
- Simpler state transitions so routing and hydration remain predictable.
- Client-only effects guarded cleanly to avoid render-time surprises.
- Context shape and lifecycle logic made easier to reason about.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

Avoid deliberately:
- Do not let route guards create redirect loops or hydration mismatches.
- Do not hide critical auth state inside opaque side effects.
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

Dependencies to respect:
- 016_lib_theme_runtime_ts.md (lib/theme-runtime.ts)
- react (external or undocumented dependency)

Downstream consumers to protect:
- No downstream consumer is documented in this set.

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
You have completed `components/ThemeInjector.tsx`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- No downstream touchpoints are documented in this set.
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `components/ThemeInjector.tsx` against this checklist:
- Does it preserve the original blueprint purpose and exported surface?
- Are tenant boundaries, auth boundaries, or client/server runtime boundaries handled safely?
- Are error paths explicit, typed, and non-destructive?
- Are state normalization and persistence rules deterministic?
- What would fail first in production, and how should that be hardened without rewriting the module?
```

## Acceptance Checklist
- Client-only side effects are wrapped in the correct React lifecycle boundary.
- State, context, and redirects do not create hydration or navigation loops.
- The component composes cleanly with the surrounding shell and imported utilities.
- Export names and payload shapes match the blueprint snapshot.
- Error paths fail safely and do not leak cross-tenant state.
- The implementation stays aligned with the module's direct dependencies and downstream consumers.

## Blueprint Snapshot
### Original Overview
This blueprint acts as a headless interceptor component resolving dynamic styling context on the client edge.

### Original Responsibilities
- **Path Analysis Engine**: Features deep URL analysis regex mimicking wildcard server rules natively (`resolveTenantHint`) parsing tenant slugs out of public structures (like `/p/tenant/[tenantSlug]`).
- **Cascade Fetching**: Attempts rolling sequence fetches for brand theme context against `/api/public/business`, `/api/settings/admin-theme`, or fallback routes.
- **Cross-Tab Reactivity**: Listens explicitly to `kalp-theme-refresh` global window events allowing the Studio UI Editor to stream color palettes locally without relying on heavy WebSocket pipes.

### Exact Source Reference
```tsx
'use client';

import { useEffect } from 'react';
import { applyRuntimeTheme } from '@/lib/theme-runtime';

const RESERVED_PUBLIC_TOP_LEVEL_ROUTES = new Set([
    'admin',
    'api',
    'blog',
    'bookings',
    'branding',
    'business',
    'catalog',
    'catalog-builder',
    'c',
    'cart',
    'checkout',
    'claim',
    'commerce',
    'customers',
    'dashboard',
    'discover',
    'ecommerce',
    'forms',
    'front-builder',
    'front-builder-v2',
    'invoices',
    'kalpbodh',
    'login',
    'marketing',
    'media',
    'onboarding',
    'p',
    'packages',
    'page',
    'pages',
    'portfolio',
    'product',
    'proposal',
    'proposal-builder',
    'profile',
    'portfolio-profile-builder',
    'resume',
    'resume-builder',
    'settings',
    'sources',
    'tenants',
    'terminal',
    'travel',
    'users',
]);

function isLikelyPublicSlugPath(pathname: string): boolean {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length !== 1) return false;
    return !RESERVED_PUBLIC_TOP_LEVEL_ROUTES.has(parts[0]);
}

function resolveTenantHint(pathname: string): string {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length === 0) return '';

    if (pathname.startsWith('/business/')) return parts[1] || '';
    if (pathname.startsWith('/p/tenant/')) return parts[2] || '';

    if (pathname.startsWith('/p/')
        || pathname.startsWith('/c/')
        || pathname.startsWith('/product/')
        || pathname.startsWith('/catalog/')
        || pathname.startsWith('/resume/')
        || pathname.startsWith('/profile/')
        || pathname.startsWith('/cart/')
        || pathname.startsWith('/checkout/')) {
        const routeSlug = parts[1] || '';
        return routeSlug.includes('--') ? routeSlug.split('--')[0] : routeSlug;
    }

    if (isLikelyPublicSlugPath(pathname)) return parts[0] || '';
    return '';
}

/**
 * ThemeInjector
 * Fetches tenant brand tokens and injects them as CSS variables.
 * Supports both authenticated dashboard routes and public business pages.
 */
export function ThemeInjector() {
    useEffect(() => {
        const loadTheme = async () => {
            const pathname = window.location.pathname;
            const tenantHint = resolveTenantHint(pathname);
            if (tenantHint) {
                const publicRes = await fetch(`/api/public/business/${encodeURIComponent(tenantHint)}`);
                if (publicRes.ok) {
                    const data = await publicRes.json();
                    applyRuntimeTheme(data.brandKit || { brand: data.brand || {} });
                    return;
                }
            }

            const adminThemeRes = await fetch('/api/settings/admin-theme');
            if (adminThemeRes.ok) {
                const adminThemeData = await adminThemeRes.json();
                applyRuntimeTheme(adminThemeData || {});
                return;
            }

            const brandRes = await fetch('/api/settings/brand');
            if (brandRes.ok) {
                const brandData = await brandRes.json();
                applyRuntimeTheme(brandData || {});
                return;
            }

            const tenantRes = await fetch('/api/settings/tenant');
            if (tenantRes.ok) {
                const tenantData = await tenantRes.json();
                applyRuntimeTheme({ brand: tenantData.brand || {} });
            }
        };

        const handleRefresh = (event: Event) => {
            const detail = (event as CustomEvent<{ payload?: unknown }>).detail;
            if (detail?.payload && typeof detail.payload === 'object') {
                applyRuntimeTheme(detail.payload as Record<string, unknown>);
                return;
            }
            loadTheme().catch(() => { });
        };

        loadTheme().catch(() => { });
        window.addEventListener('kalp-theme-refresh', handleRefresh);
        return () => {
            window.removeEventListener('kalp-theme-refresh', handleRefresh);
        };
    }, []);

    return null;
}
```
