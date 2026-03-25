# kalpGo Build Doc: lib/role-scope.ts

## Purpose
This blueprint acts as the absolute dictionary for rank-based UI accessibility and scope routing.

## Placement
- **Source Blueprint File**: `004_lib_role_scope_ts.md`
- **Original Module Path**: `lib/role-scope.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\lib\role-scope.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `Role Governance Layer`
- **Execution Phase**: `Phase 01 - Platform Foundation and Security`

## Flow Fit
- **Phase Objective**: Establish database connectivity, token primitives, role boundaries, and tenant-safe API guards before any higher-level feature work begins.
- **Why This File Exists**: This blueprint acts as the absolute dictionary for rank-based UI accessibility and scope routing.
- **Implementation Order In Phase**: 3

## Smart Build Intent
Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Keep / Improve / Avoid
### Keep
- **Rank Hierarchy**: Defines `ROLE_PROFILE_META` prioritizing roles geometrically (Super Admin down to Viewer), enabling math-based permission evaluations.
- **Hardcoded Path Barriers**: The constant `ADMIN_ROUTE_SCOPE_RULES` forces exact role matches against URL path prefixes (`/tenants`, `/terminal`), allowing `canRoleAccessAdminPath` to globally deny illegal navigations before React rendering.
- **Session Substitution**: Exposes `resolveRoleSwitchCandidates`, giving higher-tier users the ability to degrade their active session to lower tiers temporarily to simulate user interfaces.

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
- None inside the documented blueprint set.

### Raw Import Surface
- No explicit imports were captured from the blueprint code block.

### Downstream Documents
- 017_components_adminauthprovider_tsx.md -> components/AdminAuthProvider.tsx
- 018_components_customerauthprovider_tsx.md -> components/CustomerAuthProvider.tsx

## Master Logic Notes
- Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `lib/role-scope.ts` for the KalpGo architecture.

Context:
- Phase: Phase 01 - Platform Foundation and Security
- Layer: Role Governance Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint acts as the absolute dictionary for rank-based UI accessibility and scope routing.
- Smart Intent: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Rank Hierarchy**: Defines `ROLE_PROFILE_META` prioritizing roles geometrically (Super Admin down to Viewer), enabling math-based permission evaluations.
- **Hardcoded Path Barriers**: The constant `ADMIN_ROUTE_SCOPE_RULES` forces exact role matches against URL path prefixes (`/tenants`, `/terminal`), allowing `canRoleAccessAdminPath` to globally deny illegal navigations before React rendering.
- **Session Substitution**: Exposes `resolveRoleSwitchCandidates`, giving higher-tier users the ability to degrade their active session to lower tiers temporarily to simulate user interfaces.

Improve deliberately:
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

Avoid deliberately:
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

Dependencies to respect:
- No direct dependencies were captured from the blueprint code block.

Downstream consumers to protect:
- 017_components_adminauthprovider_tsx.md (components/AdminAuthProvider.tsx)
- 018_components_customerauthprovider_tsx.md (components/CustomerAuthProvider.tsx)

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
You have completed `lib/role-scope.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- 017_components_adminauthprovider_tsx.md (components/AdminAuthProvider.tsx)
- 018_components_customerauthprovider_tsx.md (components/CustomerAuthProvider.tsx)
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `lib/role-scope.ts` against this checklist:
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
This blueprint acts as the absolute dictionary for rank-based UI accessibility and scope routing.

### Original Responsibilities
- **Rank Hierarchy**: Defines `ROLE_PROFILE_META` prioritizing roles geometrically (Super Admin down to Viewer), enabling math-based permission evaluations.
- **Hardcoded Path Barriers**: The constant `ADMIN_ROUTE_SCOPE_RULES` forces exact role matches against URL path prefixes (`/tenants`, `/terminal`), allowing `canRoleAccessAdminPath` to globally deny illegal navigations before React rendering.
- **Session Substitution**: Exposes `resolveRoleSwitchCandidates`, giving higher-tier users the ability to degrade their active session to lower tiers temporarily to simulate user interfaces.

### Exact Source Reference
```typescript
export const ROLE_PROFILES = [
    'platform_owner',
    'platform_admin',
    'tenant_owner',
    'tenant_admin',
    'staff',
    'ai_agent',
    'viewer',
] as const;

export type RoleProfileKey = (typeof ROLE_PROFILES)[number];

export interface RoleProfileMeta {
    label: string;
    rank: number;
    bodhHint: string;
}

const DEFAULT_ROLE: RoleProfileKey = 'viewer';

export const ROLE_PROFILE_META: Record<RoleProfileKey, RoleProfileMeta> = {
    platform_owner: {
        label: 'Super Admin',
        rank: 10,
        bodhHint: 'Full platform governance across agencies, businesses, and system contracts.',
    },
    platform_admin: {
        label: 'Platform Admin',
        rank: 8,
        bodhHint: 'Platform operations and system controls without ownership-level actions.',
    },
    tenant_owner: {
        label: 'Agency Admin',
        rank: 7,
        bodhHint: 'Agency-level control of assigned businesses, plans, and policy boundaries.',
    },
    tenant_admin: {
        label: 'Business Admin',
        rank: 5,
        bodhHint: 'Operational control inside one business including content, catalog, and business settings.',
    },
    staff: {
        label: 'Staff',
        rank: 2,
        bodhHint: 'Day-to-day workspace operations with role-limited mutations.',
    },
    ai_agent: {
        label: 'AI Agent',
        rank: 1,
        bodhHint: 'Automation/service principal with strict tenant-safe, read-first bounded execution.',
    },
    viewer: {
        label: 'Viewer',
        rank: 0,
        bodhHint: 'Read-only workspace visibility.',
    },
};

const ROLE_SWITCH_CANDIDATES: Record<RoleProfileKey, RoleProfileKey[]> = {
    platform_owner: ['platform_owner', 'platform_admin', 'tenant_owner', 'tenant_admin', 'staff', 'ai_agent', 'viewer'],
    platform_admin: ['platform_admin', 'tenant_owner', 'tenant_admin', 'staff', 'ai_agent', 'viewer'],
    tenant_owner: ['tenant_owner', 'tenant_admin', 'staff', 'ai_agent', 'viewer'],
    tenant_admin: ['tenant_admin', 'staff', 'ai_agent', 'viewer'],
    staff: ['staff', 'ai_agent', 'viewer'],
    ai_agent: ['ai_agent', 'viewer'],
    viewer: ['viewer'],
};

const READ_ONLY_UI_ROLES: RoleProfileKey[] = ['ai_agent', 'viewer'];

interface RouteScopeRule {
    pathPrefix: string;
    allowedRoles: RoleProfileKey[];
}

const ADMIN_ROUTE_SCOPE_RULES: RouteScopeRule[] = [
    { pathPrefix: '/admin/registry', allowedRoles: ['platform_owner', 'platform_admin'] },
    { pathPrefix: '/tenants', allowedRoles: ['platform_owner', 'platform_admin'] },
    { pathPrefix: '/admin', allowedRoles: ['platform_owner'] },
    { pathPrefix: '/agency/resources', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner'] },
    { pathPrefix: '/agency/settings', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner'] },
    { pathPrefix: '/tenant/resources', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner', 'tenant_admin', 'staff', 'ai_agent', 'viewer'] },
    { pathPrefix: '/settings/export', allowedRoles: ['platform_owner', 'platform_admin'] },
    { pathPrefix: '/users', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner'] },
    { pathPrefix: '/settings/platform', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner'] },
    { pathPrefix: '/settings/tenant', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner', 'tenant_admin'] },
    { pathPrefix: '/settings/admin-theme', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner'] },
    { pathPrefix: '/settings/user', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner', 'tenant_admin', 'staff', 'ai_agent', 'viewer'] },
    { pathPrefix: '/kalpbodh', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner', 'tenant_admin', 'staff', 'ai_agent', 'viewer'] },
    { pathPrefix: '/terminal', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner'] },
    { pathPrefix: '/discover/qa', allowedRoles: ['platform_owner', 'platform_admin'] },
    { pathPrefix: '/catalog-builder', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner', 'tenant_admin'] },
    { pathPrefix: '/proposal-builder', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner', 'tenant_admin'] },
    { pathPrefix: '/resume-builder', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner', 'tenant_admin'] },
    { pathPrefix: '/portfolio-profile-builder', allowedRoles: ['platform_owner', 'platform_admin', 'tenant_owner', 'tenant_admin'] },
];

export function isRoleProfile(value: string): value is RoleProfileKey {
    return ROLE_PROFILES.includes(value as RoleProfileKey);
}

export function normalizeRoleProfile(value: string | null | undefined, fallback: RoleProfileKey = DEFAULT_ROLE): RoleProfileKey {
    if (value && isRoleProfile(value)) return value;
    return fallback;
}

export function getRoleMeta(role: string): RoleProfileMeta {
    return ROLE_PROFILE_META[normalizeRoleProfile(role)];
}

export function resolveRoleSwitchCandidates(sessionRole: string): RoleProfileKey[] {
    const normalizedSessionRole = normalizeRoleProfile(sessionRole);
    return ROLE_SWITCH_CANDIDATES[normalizedSessionRole] || [normalizedSessionRole];
}

export function resolveRoleProfileForView(sessionRole: string, requestedRole: string | null | undefined): RoleProfileKey {
    const normalizedSessionRole = normalizeRoleProfile(sessionRole);
    const allowed = resolveRoleSwitchCandidates(normalizedSessionRole);
    const normalizedRequested = normalizeRoleProfile(requestedRole, normalizedSessionRole);
    return allowed.includes(normalizedRequested) ? normalizedRequested : normalizedSessionRole;
}

export function isScopedRoleView(sessionRole: string, activeRole: string): boolean {
    return normalizeRoleProfile(sessionRole) !== normalizeRoleProfile(activeRole);
}

export function canRoleAccessAdminPath(role: string, pathname: string): boolean {
    const normalizedRole = normalizeRoleProfile(role);
    const normalizedPath = pathname.trim().toLowerCase();
    if (!normalizedPath.startsWith('/')) return true;

    const matchedRule = [...ADMIN_ROUTE_SCOPE_RULES]
        .sort((a, b) => b.pathPrefix.length - a.pathPrefix.length)
        .find(rule => normalizedPath === rule.pathPrefix || normalizedPath.startsWith(`${rule.pathPrefix}/`));

    if (!matchedRule) return true;
    return matchedRule.allowedRoles.includes(normalizedRole);
}

export function canRoleMutateUi(role: string): boolean {
    const normalizedRole = normalizeRoleProfile(role);
    return !READ_ONLY_UI_ROLES.includes(normalizedRole);
}
```
