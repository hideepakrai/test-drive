# kalpGo Build Doc: components/AdminLayout.tsx

## Purpose
This blueprint renders the responsive unified dashboard navigation shell.

## Placement
- **Source Blueprint File**: `019_components_adminlayout_tsx.md`
- **Original Module Path**: `components/AdminLayout.tsx`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\components\AdminLayout.tsx`
- **Module Type**: `React Component / Assembly`
- **Architecture Layer**: `Client Component Layer`
- **Execution Phase**: `Phase 04 - UI Shells and Session Boundaries`

## Flow Fit
- **Phase Objective**: Build the authenticated and public application wrappers, navigation shell, auth providers, and client-side theme injector.
- **Why This File Exists**: This blueprint renders the responsive unified dashboard navigation shell.
- **Implementation Order In Phase**: 3

## Smart Build Intent
Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Keep / Improve / Avoid
### Keep
- **Responsive Scaffolding**: Uses tailwind state (`lg:hidden`, `h-screen`) coupled with localized React `<Menu>` toggling states to build entirely distinct layout flows for mobile administrating vs desktop administrating.
- **Active Path Routing**: Implements explicit `isPathActive` matching to natively colorize active active icons depending on the deeply nested `pathname` allowing visual breadcrumbing.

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
- None inside the documented blueprint set.

### Raw Import Surface
- react
- next/link
- next/navigation
- lucide-react

### Downstream Documents
- 021_app__dashboard__layout_tsx.md -> app/(dashboard)/layout.tsx

## Master Logic Notes
- Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `components/AdminLayout.tsx` for the KalpGo architecture.

Context:
- Phase: Phase 04 - UI Shells and Session Boundaries
- Layer: Client Component Layer
- Module Type: React Component / Assembly
- Purpose: This blueprint renders the responsive unified dashboard navigation shell.
- Smart Intent: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Responsive Scaffolding**: Uses tailwind state (`lg:hidden`, `h-screen`) coupled with localized React `<Menu>` toggling states to build entirely distinct layout flows for mobile administrating vs desktop administrating.
- **Active Path Routing**: Implements explicit `isPathActive` matching to natively colorize active active icons depending on the deeply nested `pathname` allowing visual breadcrumbing.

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
- react (external or undocumented dependency)
- next/link (external or undocumented dependency)
- next/navigation (external or undocumented dependency)
- lucide-react (external or undocumented dependency)

Downstream consumers to protect:
- 021_app__dashboard__layout_tsx.md (app/(dashboard)/layout.tsx)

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
You have completed `components/AdminLayout.tsx`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- 021_app__dashboard__layout_tsx.md (app/(dashboard)/layout.tsx)
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `components/AdminLayout.tsx` against this checklist:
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
This blueprint renders the responsive unified dashboard navigation shell.

### Original Responsibilities
- **Responsive Scaffolding**: Uses tailwind state (`lg:hidden`, `h-screen`) coupled with localized React `<Menu>` toggling states to build entirely distinct layout flows for mobile administrating vs desktop administrating.
- **Active Path Routing**: Implements explicit `isPathActive` matching to natively colorize active active icons depending on the deeply nested `pathname` allowing visual breadcrumbing.

### Exact Source Reference
```tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Tags,
  AlignLeft,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
  activeTenant?: string;
}

const SIDEBAR_LINKS = [
  { href: "/admin", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { href: "/admin/products", label: "Products", icon: <Package size={18} /> },
  {
    href: "/admin/categories",
    label: "Categories",
    icon: <AlignLeft size={18} />,
  },
  { href: "/admin/attributes", label: "Attributes", icon: <Tags size={18} /> },
  { href: "/admin/orders", label: "Orders", icon: <ShoppingCart size={18} /> },
];

export function AdminLayout({ children, activeTenant }: AdminLayoutProps) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const isPathActive = (href: string) => {
    if (href === "/admin" && pathname === "/admin") return true;
    if (href !== "/admin" && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200 overflow-hidden font-sans">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-slate-900 border-b border-slate-800 z-50 flex items-center justify-between px-4">
        <div className="font-bold text-lg text-white">Store Admin</div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed lg:static top-16 lg:top-0 left-0 h-[calc(100vh-4rem)] lg:h-screen bg-slate-900 border-r border-slate-800 transition-all z-40 flex flex-col
          ${isMobileMenuOpen ? "w-64" : "w-0 lg:w-64"} 
          ${isSidebarCollapsed ? "lg:w-20" : "lg:w-64"}
          overflow-hidden`}
      >
        <div className="h-16 hidden lg:flex items-center justify-center border-b border-slate-800">
          <span
            className={`font-bold text-xl text-white ${isSidebarCollapsed ? "hidden" : "block"}`}
          >
            Store Admin
          </span>
          {isSidebarCollapsed && (
            <span className="font-bold text-xl text-white">SA</span>
          )}
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <div
            className={`text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-3 ${isSidebarCollapsed ? "text-center" : ""}`}
          >
            {isSidebarCollapsed ? "..." : "Commerce"}
          </div>
          {SIDEBAR_LINKS.map((link) => {
            const active = isPathActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  active
                    ? "bg-cyan-500/10 text-cyan-400 font-medium"
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                } ${isSidebarCollapsed ? "justify-center" : ""}`}
                title={isSidebarCollapsed ? link.label : undefined}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.icon}
                {!isSidebarCollapsed && <span>{link.label}</span>}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-800">
          <button
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors ${isSidebarCollapsed ? "justify-center" : ""}`}
          >
            <LogOut size={18} />
            {!isSidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden pt-16 lg:pt-0 bg-slate-950">
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 relative">
          {children}
        </main>
      </div>
    </div>
  );
}
```
