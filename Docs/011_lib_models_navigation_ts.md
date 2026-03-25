# kalpGo Build Doc: lib/models/navigation.ts

## Purpose
This blueprint maps the dynamic menu configuration schema.

## Placement
- **Source Blueprint File**: `011_lib_models_navigation_ts.md`
- **Original Module Path**: `lib/models/navigation.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\lib\models\navigation.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `Tenant Data Model Layer`
- **Execution Phase**: `Phase 03 - Tenant Data Models and Domain Services`

## Flow Fit
- **Phase Objective**: Implement the tenant-aware persistence layer, business models, product mutation logic, cart behavior, and runtime theming engine.
- **Why This File Exists**: This blueprint maps the dynamic menu configuration schema.
- **Implementation Order In Phase**: 2

## Smart Build Intent
Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Keep / Improve / Avoid
### Keep
- **Recursive Typings**: Heavily utilizes hierarchical array types (`NavigationItem` with nested `children?`) enabling infinite-depth dropdowns and `MegaMenuColumn` rendering.
- **Tenant Isolation**: Every helper mutation (`getNavigationsBySite`, `updateNavigation`) demands `tenantKey` as the first argument, forcibly pointing queries at `getTenantDb(tenantKey)` mitigating cross-tenant data leaks.

### Improve
- Defensive tenant or master DB scoping on every data access helper.
- Safer serialization boundaries for values returned to the app layer.
- Cleaner CRUD helper structure without changing the storage contract.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

### Avoid
- Do not mix master and tenant data scopes.
- Do not skip ObjectId validation or serialization cleanup.
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

## Dependency Map
### Upstream Documents
- 002_lib_db_ts.md -> lib/db.ts

### Raw Import Surface
- mongodb
- @/lib/db

### Downstream Documents
- None inside the documented blueprint set.

## Master Logic Notes
- Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `lib/models/navigation.ts` for the KalpGo architecture.

Context:
- Phase: Phase 03 - Tenant Data Models and Domain Services
- Layer: Tenant Data Model Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint maps the dynamic menu configuration schema.
- Smart Intent: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Recursive Typings**: Heavily utilizes hierarchical array types (`NavigationItem` with nested `children?`) enabling infinite-depth dropdowns and `MegaMenuColumn` rendering.
- **Tenant Isolation**: Every helper mutation (`getNavigationsBySite`, `updateNavigation`) demands `tenantKey` as the first argument, forcibly pointing queries at `getTenantDb(tenantKey)` mitigating cross-tenant data leaks.

Improve deliberately:
- Defensive tenant or master DB scoping on every data access helper.
- Safer serialization boundaries for values returned to the app layer.
- Cleaner CRUD helper structure without changing the storage contract.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

Avoid deliberately:
- Do not mix master and tenant data scopes.
- Do not skip ObjectId validation or serialization cleanup.
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

Dependencies to respect:
- 002_lib_db_ts.md (lib/db.ts)
- mongodb (external or undocumented dependency)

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
You have completed `lib/models/navigation.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- No downstream touchpoints are documented in this set.
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `lib/models/navigation.ts` against this checklist:
- Does it preserve the original blueprint purpose and exported surface?
- Are tenant boundaries, auth boundaries, or client/server runtime boundaries handled safely?
- Are error paths explicit, typed, and non-destructive?
- Are state normalization and persistence rules deterministic?
- What would fail first in production, and how should that be hardened without rewriting the module?
```

## Acceptance Checklist
- Every read and write is scoped to the correct tenant or master database.
- ObjectId validation and null-return behavior are defensive and explicit.
- Helper functions preserve serialization safety for Next.js boundaries.
- Export names and payload shapes match the blueprint snapshot.
- Error paths fail safely and do not leak cross-tenant state.
- The implementation stays aligned with the module's direct dependencies and downstream consumers.

## Blueprint Snapshot
### Original Overview
This blueprint maps the dynamic menu configuration schema.

### Original Responsibilities
- **Recursive Typings**: Heavily utilizes hierarchical array types (`NavigationItem` with nested `children?`) enabling infinite-depth dropdowns and `MegaMenuColumn` rendering.
- **Tenant Isolation**: Every helper mutation (`getNavigationsBySite`, `updateNavigation`) demands `tenantKey` as the first argument, forcibly pointing queries at `getTenantDb(tenantKey)` mitigating cross-tenant data leaks.

### Exact Source Reference
```typescript
import { ObjectId, Db } from "mongodb";
import { getTenantDb } from "@/lib/db";

export type NavigationItemType = "link" | "dropdown" | "mega";
export type NavigationItemTarget = "_self" | "_blank";

export interface MegaMenuColumn {
  title: string;
  links: {
    label: string;
    url: string;
    target?: NavigationItemTarget;
  }[];
}

export interface NavigationItem {
  id: string; // Internal UUID or unique string for drag and drop
  label: string;
  url: string;
  target: NavigationItemTarget;
  type: NavigationItemType;
  children?: NavigationItem[];
  megaMenuColumns?: MegaMenuColumn[];
}

export interface NavigationDocument {
  _id?: ObjectId;
  siteId: string; // Equivalent to tenantKey
  name: string; // e.g., "Primary Menu", "Footer Menu"
  items: NavigationItem[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Retrieves all navigations for a specific site (tenant).
 */
export async function getNavigationsBySite(
  tenantKey: string,
): Promise<NavigationDocument[]> {
  const db = await getTenantDb(tenantKey);
  const navigations = await db
    .collection<NavigationDocument>("navigations")
    .find({})
    .sort({ updatedAt: -1 })
    .toArray();
  return JSON.parse(JSON.stringify(navigations));
}

/**
 * Retrieves a specific navigation by its ID within a tenant database.
 */
export async function getNavigationById(
  tenantKey: string,
  id: string | ObjectId,
): Promise<NavigationDocument | null> {
  if (!id || (typeof id === "string" && !ObjectId.isValid(id))) return null;
  const db = await getTenantDb(tenantKey);
  const nav = await db
    .collection<NavigationDocument>("navigations")
    .findOne({ _id: new ObjectId(id) });
  return nav ? JSON.parse(JSON.stringify(nav)) : null;
}

/**
 * Creates a new navigation menu.
 */
export async function createNavigation(
  tenantKey: string,
  payload: Omit<
    NavigationDocument,
    "_id" | "siteId" | "createdAt" | "updatedAt"
  >,
): Promise<ObjectId> {
  const db = await getTenantDb(tenantKey);
  const now = new Date();
  const doc: NavigationDocument = {
    ...payload,
    siteId: tenantKey,
    createdAt: now,
    updatedAt: now,
  };
  const result = await db.collection("navigations").insertOne(doc);
  return result.insertedId;
}

/**
 * Updates an existing navigation menu.
 */
export async function updateNavigation(
  tenantKey: string,
  id: string | ObjectId,
  payload: Partial<
    Omit<NavigationDocument, "_id" | "siteId" | "createdAt" | "updatedAt">
  >,
): Promise<boolean> {
  if (!id || (typeof id === "string" && !ObjectId.isValid(id))) return false;
  const db = await getTenantDb(tenantKey);
  const result = await db.collection("navigations").updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        ...payload,
        updatedAt: new Date(),
      },
    },
  );
  return result.modifiedCount > 0;
}

/**
 * Deletes a navigation menu.
 */
export async function deleteNavigation(
  tenantKey: string,
  id: string | ObjectId,
): Promise<boolean> {
  if (!id || (typeof id === "string" && !ObjectId.isValid(id))) return false;
  const db = await getTenantDb(tenantKey);
  const result = await db
    .collection("navigations")
    .deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount > 0;
}
```
