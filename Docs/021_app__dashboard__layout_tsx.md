# kalpGo Build Doc: app/(dashboard)/layout.tsx

## Purpose
This blueprint establishes the primary security perimeter and layout context for the tenant administrative suite.

## Placement
- **Source Blueprint File**: `021_app__dashboard__layout_tsx.md`
- **Original Module Path**: `app/(dashboard)/layout.tsx`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\app\(dashboard)\layout.tsx`
- **Module Type**: `React Component / Assembly`
- **Architecture Layer**: `Application Shell Layer`
- **Execution Phase**: `Phase 04 - UI Shells and Session Boundaries`

## Flow Fit
- **Phase Objective**: Build the authenticated and public application wrappers, navigation shell, auth providers, and client-side theme injector.
- **Why This File Exists**: This blueprint establishes the primary security perimeter and layout context for the tenant administrative suite.
- **Implementation Order In Phase**: 5

## Smart Build Intent
Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Keep / Improve / Avoid
### Keep
- **Context Provisioning**: Nests the `<AdminAuthProvider>` wrapping the entire dashboard tree in the secure simulated session context, ensuring arbitrary child pages (like Products or Orders) always have access to tenant keys and roles without prop drilling.
- **Visual Framing**: Mounts the `<AdminLayout>` structural shell preventing redundant hydration of sidebars and navigation headers as users navigate between dashboard tabs.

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
- 019_components_adminlayout_tsx.md -> components/AdminLayout.tsx
- 017_components_adminauthprovider_tsx.md -> components/AdminAuthProvider.tsx

### Raw Import Surface
- next
- @/components/AdminLayout
- @/components/AdminAuthProvider

### Downstream Documents
- None inside the documented blueprint set.

## Master Logic Notes
- Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `app/(dashboard)/layout.tsx` for the KalpGo architecture.

Context:
- Phase: Phase 04 - UI Shells and Session Boundaries
- Layer: Application Shell Layer
- Module Type: React Component / Assembly
- Purpose: This blueprint establishes the primary security perimeter and layout context for the tenant administrative suite.
- Smart Intent: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Context Provisioning**: Nests the `<AdminAuthProvider>` wrapping the entire dashboard tree in the secure simulated session context, ensuring arbitrary child pages (like Products or Orders) always have access to tenant keys and roles without prop drilling.
- **Visual Framing**: Mounts the `<AdminLayout>` structural shell preventing redundant hydration of sidebars and navigation headers as users navigate between dashboard tabs.

Improve deliberately:
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

Avoid deliberately:
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

Dependencies to respect:
- 019_components_adminlayout_tsx.md (components/AdminLayout.tsx)
- 017_components_adminauthprovider_tsx.md (components/AdminAuthProvider.tsx)
- next (external or undocumented dependency)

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
You have completed `app/(dashboard)/layout.tsx`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- No downstream touchpoints are documented in this set.
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `app/(dashboard)/layout.tsx` against this checklist:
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
This blueprint establishes the primary security perimeter and layout context for the tenant administrative suite.

### Original Responsibilities
- **Context Provisioning**: Nests the `<AdminAuthProvider>` wrapping the entire dashboard tree in the secure simulated session context, ensuring arbitrary child pages (like Products or Orders) always have access to tenant keys and roles without prop drilling.
- **Visual Framing**: Mounts the `<AdminLayout>` structural shell preventing redundant hydration of sidebars and navigation headers as users navigate between dashboard tabs.

### Exact Source Reference
```tsx
import type { Metadata } from "next";
import "../globals.css";
import { AdminLayout } from "@/components/AdminLayout";
import { AdminAuthProvider } from "@/components/AdminAuthProvider";
export const metadata: Metadata = {
  title: "Standalone Store Dashboard",
  description: "Standalone B2B eCommerce Dashboard.",
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AdminAuthProvider>
          <AdminLayout>{children}</AdminLayout>
        </AdminAuthProvider>
      </body>
    </html>
  );
}
```
