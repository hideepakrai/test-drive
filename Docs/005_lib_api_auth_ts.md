# kalpGo Build Doc: lib/api-auth.ts

## Purpose
This blueprint establishes the secure API middleware boundary for tenant isolation.

## Placement
- **Source Blueprint File**: `005_lib_api_auth_ts.md`
- **Original Module Path**: `lib/api-auth.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\lib\api-auth.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `Access Control Layer`
- **Execution Phase**: `Phase 01 - Platform Foundation and Security`

## Flow Fit
- **Phase Objective**: Establish database connectivity, token primitives, role boundaries, and tenant-safe API guards before any higher-level feature work begins.
- **Why This File Exists**: This blueprint establishes the secure API middleware boundary for tenant isolation.
- **Implementation Order In Phase**: 4

## Smart Build Intent
Treat this as the system trust gate: keep the authorization contract exact, but prefer clearer validation, typed return shapes, and explicit failure handling over loose legacy patterns.

## Keep / Improve / Avoid
### Keep
- **RBAC Validation**: Evaluates `isPlatformRole` vs `canMutateTenantScope` to determine read-only vs write access.
- **Context Resolution**: The `getSessionContext` utility verifies the JWT and aligns it directly against the HTTP-only `kalp_active_tenant` cookie to resolve the true working boundary.
- **Guard Functions**: Exposes `requireTenantAccess` which automatically forces a strict return of `{ ok: false, status: 403 }` preventing subsequent API business logic from executing if a tenant-boundary mismatch is detected.

### Improve
- Production-safe environment handling and log hygiene.
- Clear low-level contracts with minimal surprise side effects.
- Security-sensitive behavior made easier to audit.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

### Avoid
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

## Dependency Map
### Upstream Documents
- 002_lib_db_ts.md -> lib/db.ts
- 003_lib_jwt_ts.md -> lib/jwt.ts

### Raw Import Surface
- next/headers
- mongodb
- @/lib/db
- @/lib/jwt
- next/server

### Downstream Documents
- 024_app_api_ecommerce_products_route_ts.md -> app/api/ecommerce/products/route.ts

## Master Logic Notes
- This file is the central tenant-boundary guard. Weakness here leaks access system-wide.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `lib/api-auth.ts` for the KalpGo architecture.

Context:
- Phase: Phase 01 - Platform Foundation and Security
- Layer: Access Control Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint establishes the secure API middleware boundary for tenant isolation.
- Smart Intent: Treat this as the system trust gate: keep the authorization contract exact, but prefer clearer validation, typed return shapes, and explicit failure handling over loose legacy patterns.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **RBAC Validation**: Evaluates `isPlatformRole` vs `canMutateTenantScope` to determine read-only vs write access.
- **Context Resolution**: The `getSessionContext` utility verifies the JWT and aligns it directly against the HTTP-only `kalp_active_tenant` cookie to resolve the true working boundary.
- **Guard Functions**: Exposes `requireTenantAccess` which automatically forces a strict return of `{ ok: false, status: 403 }` preventing subsequent API business logic from executing if a tenant-boundary mismatch is detected.

Improve deliberately:
- Production-safe environment handling and log hygiene.
- Clear low-level contracts with minimal surprise side effects.
- Security-sensitive behavior made easier to audit.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

Avoid deliberately:
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

Dependencies to respect:
- 002_lib_db_ts.md (lib/db.ts)
- 003_lib_jwt_ts.md (lib/jwt.ts)
- next/headers (external or undocumented dependency)
- mongodb (external or undocumented dependency)
- next/server (external or undocumented dependency)

Downstream consumers to protect:
- 024_app_api_ecommerce_products_route_ts.md (app/api/ecommerce/products/route.ts)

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
You have completed `lib/api-auth.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- 024_app_api_ecommerce_products_route_ts.md (app/api/ecommerce/products/route.ts)
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `lib/api-auth.ts` against this checklist:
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
This blueprint establishes the secure API middleware boundary for tenant isolation.

### Original Responsibilities
- **RBAC Validation**: Evaluates `isPlatformRole` vs `canMutateTenantScope` to determine read-only vs write access.
- **Context Resolution**: The `getSessionContext` utility verifies the JWT and aligns it directly against the HTTP-only `kalp_active_tenant` cookie to resolve the true working boundary.
- **Guard Functions**: Exposes `requireTenantAccess` which automatically forces a strict return of `{ ok: false, status: 403 }` preventing subsequent API business logic from executing if a tenant-boundary mismatch is detected.

### Exact Source Reference
```typescript
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getMasterDb } from "@/lib/db";
import { verifyToken, type JwtPayload } from "@/lib/jwt";
import { NextResponse } from "next/server";

export const PLATFORM_ROLES = ["platform_owner", "platform_admin"] as const;
export const TENANT_ADMIN_ROLES = [
  "platform_owner",
  "platform_admin",
  "tenant_owner",
  "tenant_admin",
] as const;
export const READ_ONLY_MUTATION_ROLES = ["viewer", "ai_agent"] as const;

export interface SessionContext {
  payload: JwtPayload;
  activeTenant: string;
}

export function isPlatformRole(role: string): boolean {
  return PLATFORM_ROLES.includes(role as (typeof PLATFORM_ROLES)[number]);
}

export function hasAnyRole(
  role: string,
  allowedRoles: readonly string[],
): boolean {
  return allowedRoles.includes(role);
}

export function canMutateTenantScope(role: string): boolean {
  return !READ_ONLY_MUTATION_ROLES.includes(
    role as (typeof READ_ONLY_MUTATION_ROLES)[number],
  );
}

export function canAccessTenant(
  session: SessionContext,
  tenantKey: string,
): boolean {
  if (isPlatformRole(session.payload.role)) return true;
  return session.payload.tenantKey === tenantKey;
}

/**
 * Resolve the effective tenant key for API handlers and enforce tenant isolation.
 * Returns null when a non-platform actor tries to access a tenant outside session scope.
 */
export function resolveAuthorizedTenantKey(
  session: SessionContext,
): string | null {
  const tenantKey = session.activeTenant || session.payload.tenantKey || "demo";
  if (!tenantKey) return null;
  if (!canAccessTenant(session, tenantKey)) return null;
  return tenantKey;
}

export async function requireTenantAccess(): Promise<
  | { ok: true; session: SessionContext; tenantKey: string }
  | { ok: false; response: NextResponse }
> {
  const session = await getSessionContext();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  const tenantKey = resolveAuthorizedTenantKey(session);
  if (!tenantKey) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Forbidden: cross-tenant access denied." },
        { status: 403 },
      ),
    };
  }

  return { ok: true, session, tenantKey };
}

export async function requireTenantMutationAccess(): Promise<
  | { ok: true; session: SessionContext; tenantKey: string }
  | { ok: false; response: NextResponse }
> {
  const access = await requireTenantAccess();
  if (!access.ok) return access;

  if (!canMutateTenantScope(access.session.payload.role)) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: `Read-only role "${access.session.payload.role}" cannot perform mutations in this context.`,
        },
        { status: 403 },
      ),
    };
  }

  return access;
}

export async function getSessionContext(): Promise<SessionContext | null> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("kalp_session")?.value;

  if (!sessionToken) return null;

  const payload = await verifyToken(sessionToken);

  if (!payload) return null;

  return {
    payload,
    activeTenant:
      cookieStore.get("kalp_active_tenant")?.value ||
      payload.tenantKey ||
      "demo",
  };
}

export async function getTenantByKey(key: string): Promise<{
  key: string;
  subscriptionLevel?: string;
  name?: string;
  agencyId?: string;
} | null> {
  const masterDb = await getMasterDb();
  const tenant = await masterDb
    .collection("tenants")
    .findOne(
      { key },
      { projection: { key: 1, subscriptionLevel: 1, name: 1, agencyId: 1 } },
    );
  if (!tenant) return null;
  return {
    key: tenant.key as string,
    subscriptionLevel:
      (tenant.subscriptionLevel as string | undefined) || undefined,
    name: (tenant.name as string | undefined) || undefined,
    agencyId: tenant.agencyId
      ? (tenant.agencyId as ObjectId).toString()
      : undefined,
  };
}

export async function getUserById(userId: string): Promise<{
  _id: string;
  role?: string;
  tenantKey?: string;
  email?: string;
  agencyId?: string;
} | null> {
  if (!ObjectId.isValid(userId)) return null;
  const masterDb = await getMasterDb();
  const user = await masterDb
    .collection("users")
    .findOne(
      { _id: new ObjectId(userId) },
      { projection: { _id: 1, role: 1, tenantKey: 1, email: 1, agencyId: 1 } },
    );
  if (!user) return null;
  return {
    _id: user._id.toString(),
    role: user.role as string | undefined,
    tenantKey: user.tenantKey as string | undefined,
    email: user.email as string | undefined,
    agencyId: user.agencyId
      ? (user.agencyId as ObjectId).toString()
      : undefined,
  };
}
```
