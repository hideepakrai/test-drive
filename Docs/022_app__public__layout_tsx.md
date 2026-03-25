# kalpGo Build Doc: app/(public)/layout.tsx

## Purpose
This blueprint establishes the root wrapper for public-facing storefront and business pages.

## Placement
- **Source Blueprint File**: `022_app__public__layout_tsx.md`
- **Original Module Path**: `app/(public)/layout.tsx`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\app\(public)\layout.tsx`
- **Module Type**: `React Component / Assembly`
- **Architecture Layer**: `Application Shell Layer`
- **Execution Phase**: `Phase 04 - UI Shells and Session Boundaries`

## Flow Fit
- **Phase Objective**: Build the authenticated and public application wrappers, navigation shell, auth providers, and client-side theme injector.
- **Why This File Exists**: This blueprint establishes the root wrapper for public-facing storefront and business pages.
- **Implementation Order In Phase**: 6

## Smart Build Intent
Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Keep / Improve / Avoid
### Keep
- **Context Provisioning**: Mounts the `<CustomerAuthProvider>` separating public end-users into a strictly defined anonymous/customer scope, preventing token leakage into the admin namespace.
- **Internationalization Shell**: Mounts `<I18nProvider>` setting the stage for dynamic vocabulary overrides resolved by the Tenant Business Context heuristic engines lower in the component tree.

### Improve
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

### Avoid
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

## Dependency Map
### Upstream Documents
- 018_components_customerauthprovider_tsx.md -> components/CustomerAuthProvider.tsx

### Raw Import Surface
- next
- @/components/CustomerAuthProvider
- @/lib/i18n/context

### Downstream Documents
- None inside the documented blueprint set.

## Master Logic Notes
- Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `app/(public)/layout.tsx` for the KalpGo architecture.

Context:
- Phase: Phase 04 - UI Shells and Session Boundaries
- Layer: Application Shell Layer
- Module Type: React Component / Assembly
- Purpose: This blueprint establishes the root wrapper for public-facing storefront and business pages.
- Smart Intent: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Context Provisioning**: Mounts the `<CustomerAuthProvider>` separating public end-users into a strictly defined anonymous/customer scope, preventing token leakage into the admin namespace.
- **Internationalization Shell**: Mounts `<I18nProvider>` setting the stage for dynamic vocabulary overrides resolved by the Tenant Business Context heuristic engines lower in the component tree.

Improve deliberately:
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

Avoid deliberately:
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

Dependencies to respect:
- 018_components_customerauthprovider_tsx.md (components/CustomerAuthProvider.tsx)
- next (external or undocumented dependency)
- @/lib/i18n/context (external or undocumented dependency)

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
You have completed `app/(public)/layout.tsx`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- No downstream touchpoints are documented in this set.
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `app/(public)/layout.tsx` against this checklist:
- Does it preserve the original blueprint purpose and exported surface?
- Are tenant boundaries, auth boundaries, or client/server runtime boundaries handled safely?
- Are error paths explicit, typed, and non-destructive?
- Are state normalization and persistence rules deterministic?
- What would fail first in production, and how should that be hardened without rewriting the module?
```

## Acceptance Checklist
- The file expresses one clear responsibility inside the architecture flow.
- Inputs are normalized before any downstream branching occurs.
- The module stays composable and does not absorb unrelated concerns.
- Export names and payload shapes match the blueprint snapshot.
- Error paths fail safely and do not leak cross-tenant state.
- The implementation stays aligned with the module's direct dependencies and downstream consumers.

## Blueprint Snapshot
### Original Overview
This blueprint establishes the root wrapper for public-facing storefront and business pages.

### Original Responsibilities
- **Context Provisioning**: Mounts the `<CustomerAuthProvider>` separating public end-users into a strictly defined anonymous/customer scope, preventing token leakage into the admin namespace.
- **Internationalization Shell**: Mounts `<I18nProvider>` setting the stage for dynamic vocabulary overrides resolved by the Tenant Business Context heuristic engines lower in the component tree.

### Exact Source Reference
```tsx
import type { Metadata } from "next";
import "../tailwind.css";
import { CustomerAuthProvider } from "@/components/CustomerAuthProvider";
import { I18nProvider } from "@/lib/i18n/context";

export const metadata: Metadata = {
  title: "KalpTree",
  description: "Public portal powered by KalpZero.",
};

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CustomerAuthProvider>
          <I18nProvider>{children}</I18nProvider>
        </CustomerAuthProvider>
      </body>
    </html>
  );
}
```
