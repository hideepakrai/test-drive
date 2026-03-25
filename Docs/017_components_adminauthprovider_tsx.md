# kalpGo Build Doc: components/AdminAuthProvider.tsx

## Purpose
This blueprint constructs the React Context boundary wrapping all authenticated Dashboard routes.

## Placement
- **Source Blueprint File**: `017_components_adminauthprovider_tsx.md`
- **Original Module Path**: `components/AdminAuthProvider.tsx`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\components\AdminAuthProvider.tsx`
- **Module Type**: `React Component / Assembly`
- **Architecture Layer**: `Client Component Layer`
- **Execution Phase**: `Phase 04 - UI Shells and Session Boundaries`

## Flow Fit
- **Phase Objective**: Build the authenticated and public application wrappers, navigation shell, auth providers, and client-side theme injector.
- **Why This File Exists**: This blueprint constructs the React Context boundary wrapping all authenticated Dashboard routes.
- **Implementation Order In Phase**: 1

## Smart Build Intent
Preserve the route-guard and session-context behavior, but simplify the implementation if possible so redirects, loading states, and role persistence remain understandable and stable.

## Keep / Improve / Avoid
### Keep
- **Lifecycle Fetching**: Executes continuous session verification against `/api/admin/auth/me`.
- **Route Blacklisting**: Hardcodes a massive set of `RESERVED_PUBLIC_TOP_LEVEL_ROUTES` (e.g. `discover`, `checkout`). If a user hits a non-public route without a valid context, the `useEffect` guard aggressively forces a `router.replace('/admin/login')`.
- **Role Persistence**: Silently drops an encoded string into `localStorage` mimicking their last degraded role simulation (`kalp_role_view::tenant::email`), keeping their impersonation active across hard reloads.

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
- 004_lib_role_scope_ts.md -> lib/role-scope.ts

### Raw Import Surface
- react
- next/navigation
- @/lib/role-scope

### Downstream Documents
- 021_app__dashboard__layout_tsx.md -> app/(dashboard)/layout.tsx

## Master Logic Notes
- This provider must prevent redirect loops while keeping session context accurate across route changes.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `components/AdminAuthProvider.tsx` for the KalpGo architecture.

Context:
- Phase: Phase 04 - UI Shells and Session Boundaries
- Layer: Client Component Layer
- Module Type: React Component / Assembly
- Purpose: This blueprint constructs the React Context boundary wrapping all authenticated Dashboard routes.
- Smart Intent: Preserve the route-guard and session-context behavior, but simplify the implementation if possible so redirects, loading states, and role persistence remain understandable and stable.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Lifecycle Fetching**: Executes continuous session verification against `/api/admin/auth/me`.
- **Route Blacklisting**: Hardcodes a massive set of `RESERVED_PUBLIC_TOP_LEVEL_ROUTES` (e.g. `discover`, `checkout`). If a user hits a non-public route without a valid context, the `useEffect` guard aggressively forces a `router.replace('/admin/login')`.
- **Role Persistence**: Silently drops an encoded string into `localStorage` mimicking their last degraded role simulation (`kalp_role_view::tenant::email`), keeping their impersonation active across hard reloads.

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
- 004_lib_role_scope_ts.md (lib/role-scope.ts)
- react (external or undocumented dependency)
- next/navigation (external or undocumented dependency)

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
You have completed `components/AdminAuthProvider.tsx`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- 021_app__dashboard__layout_tsx.md (app/(dashboard)/layout.tsx)
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `components/AdminAuthProvider.tsx` against this checklist:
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
This blueprint constructs the React Context boundary wrapping all authenticated Dashboard routes.

### Original Responsibilities
- **Lifecycle Fetching**: Executes continuous session verification against `/api/admin/auth/me`.
- **Route Blacklisting**: Hardcodes a massive set of `RESERVED_PUBLIC_TOP_LEVEL_ROUTES` (e.g. `discover`, `checkout`). If a user hits a non-public route without a valid context, the `useEffect` guard aggressively forces a `router.replace('/admin/login')`.
- **Role Persistence**: Silently drops an encoded string into `localStorage` mimicking their last degraded role simulation (`kalp_role_view::tenant::email`), keeping their impersonation active across hard reloads.

### Exact Source Reference
```tsx
"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import { useRouter, usePathname } from "next/navigation";
type AccessContext = any;
import {
  getRoleMeta,
  isScopedRoleView,
  resolveRoleProfileForView,
  resolveRoleSwitchCandidates,
  type RoleProfileKey,
} from "@/lib/role-scope";

export type MockAuthContextType = AccessContext & {
  roleRank: number;
  switchRole: (roleProfile: string) => void;
  currentProfile: RoleProfileKey;
  sessionRole: RoleProfileKey;
  availableProfiles: RoleProfileKey[];
  isScopedRoleView: boolean;
  user: {
    email: string;
    name: string;
    role: string;
    tenantKey: string;
    subscriptionLevel: string;
  } | null;
  logout: () => void;
  isLoading: boolean;
  refreshSession: () => Promise<void>;
};

const AuthContext = createContext<MockAuthContextType | null>(null);

const RESERVED_PUBLIC_TOP_LEVEL_ROUTES = new Set([
  "admin",
  "blog",
  "bookings",
  "branding",
  "business",
  "catalog",
  "catalog-builder",
  "c",
  "cart",
  "checkout",
  "claim",
  "commerce",
  "customers",
  "dashboard",
  "discover",
  "ecommerce",
  "forms",
  "front-builder",
  "front-builder-v2",
  "invoices",
  "kalpbodh",
  "login",
  "marketing",
  "media",
  "onboarding",
  "p",
  "packages",
  "page",
  "pages",
  "portfolio",
  "product",
  "proposal",
  "proposal-builder",
  "profile",
  "portfolio-profile-builder",
  "resume",
  "resume-builder",
  "settings",
  "sources",
  "tenants",
  "terminal",
  "travel",
  "users",
]);

function isLikelyPublicSlugPath(pathname: string): boolean {
  const pathnameSegments = pathname.split("/").filter(Boolean);
  if (pathnameSegments.length !== 1) return false;
  return !RESERVED_PUBLIC_TOP_LEVEL_ROUTES.has(pathnameSegments[0]);
}

function isAuthBypassPublicPath(pathname: string): boolean {
  return (
    pathname === "/" ||
    pathname.startsWith("/packages/") ||
    pathname.startsWith("/business/") ||
    pathname.startsWith("/proposal/") ||
    pathname.startsWith("/catalog/") ||
    pathname.startsWith("/resume/") ||
    pathname.startsWith("/profile/") ||
    pathname === "/catalog-builder" ||
    pathname === "/front-builder" ||
    pathname === "/front-builder-v2" ||
    pathname === "/resume-builder" ||
    pathname === "/portfolio-profile-builder" ||
    pathname === "/claim" ||
    pathname.startsWith("/claim/") ||
    pathname === "/discover" ||
    pathname.startsWith("/discover/") ||
    pathname.startsWith("/p/") ||
    pathname.startsWith("/c/") ||
    pathname.startsWith("/product/") ||
    pathname.startsWith("/cart/") ||
    pathname.startsWith("/checkout/") ||
    isLikelyPublicSlugPath(pathname)
  );
}

function getRoleViewStorageKey(
  user: { email: string; tenantKey: string } | null,
): string | null {
  if (!user?.email || !user?.tenantKey) return null;
  return `kalp_role_view::${user.tenantKey}::${user.email}`.toLowerCase();
}

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<MockAuthContextType["user"]>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [profileKey, setProfileKey] = useState<RoleProfileKey>("tenant_admin");
  const isLoggingOut = useRef(false);
  const lastCheckedPath = useRef<string | null>(null);

  const fetchSession = React.useCallback(() => {
    setIsLoading(true);
    return fetch("/api/admin/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated && data.user) {
          setUser(data.user);
          const sessionRole = resolveRoleProfileForView(
            data.user.role,
            data.user.role,
          );
          const storageKey = getRoleViewStorageKey(data.user);
          const persistedRole = storageKey
            ? window.localStorage.getItem(storageKey)
            : null;
          setProfileKey(resolveRoleProfileForView(sessionRole, persistedRole));
        } else {
          setUser(null);
        }
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => setIsLoading(false));
  }, []);

  // Re-fetch session on every pathname change so a fresh cookie after login is
  // picked up before the redirect guard runs.

  useEffect(() => {
    if (isLoggingOut.current) {
      isLoggingOut.current = false;
      lastCheckedPath.current = pathname;
      return;
    }
    fetchSession().then(() => {
      lastCheckedPath.current = pathname;
    });
  }, [pathname, fetchSession]);

  //Route-aware redirect guard. Keeps public routes like /discover open without login.
  useEffect(() => {
    if (isLoading) return;
    if (lastCheckedPath.current !== pathname) return; // Wait for session sync for the current path
    if (user) return;
    const isPublicPath = isAuthBypassPublicPath(pathname);
    if (
      pathname === "/admin/login" ||
      pathname === "/onboarding" ||
      isPublicPath
    )
      return;
    router.replace("/admin/login");
  }, [isLoading, pathname, router, user]);

  useEffect(() => {
    const storageKey = getRoleViewStorageKey(user);
    if (!storageKey) return;
    window.localStorage.setItem(storageKey, profileKey);
  }, [user, profileKey]);

  const switchRole = (newProfile: string) => {
    if (!user?.role) return;
    setProfileKey(resolveRoleProfileForView(user.role, newProfile));
  };

  const logout = async () => {
    console.log("logout");
    isLoggingOut.current = true;
    setUser(null);
    await fetch("/api/admin/auth/logout", { method: "POST" });
    const storageKey = getRoleViewStorageKey(user);
    if (storageKey) window.localStorage.removeItem(storageKey);
    router.push("/");
  };

  // Compose the access context from the active view profile
  const sessionRole = resolveRoleProfileForView(
    user?.role || "tenant_admin",
    user?.role || "tenant_admin",
  );
  const effectiveProfileKey = resolveRoleProfileForView(
    sessionRole,
    profileKey,
  );
  const roleMeta = getRoleMeta(effectiveProfileKey);
  const availableProfiles = resolveRoleSwitchCandidates(sessionRole);

  const contextValue: MockAuthContextType = {
    tenantId: user?.tenantKey || "demo",
    userId: user?.email || "anonymous",
    roleIds: [effectiveProfileKey],
    roleRank: roleMeta.rank,
    subscriptionLevel: user?.subscriptionLevel || "starter",
    flags: { beta: sessionRole === "platform_owner" },
    currentProfile: effectiveProfileKey,
    sessionRole,
    availableProfiles,
    isScopedRoleView: isScopedRoleView(sessionRole, effectiveProfileKey),
    switchRole,
    user,
    logout,
    isLoading,
    refreshSession: fetchSession,
    enabledModules: ["marketing", "sales", "content", "email"],
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AdminAuthProvider");
  return ctx;
}
```
