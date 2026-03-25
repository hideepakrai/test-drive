# kalpGo Build Doc: lib/models/siteFooter.ts

## Purpose
This blueprint mimics the header logic precisely but scoped exclusively to `templateType: "footer"`.

## Placement
- **Source Blueprint File**: `013_lib_models_sitefooter_ts.md`
- **Original Module Path**: `lib/models/siteFooter.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\lib\models\siteFooter.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `Tenant Data Model Layer`
- **Execution Phase**: `Phase 03 - Tenant Data Models and Domain Services`

## Flow Fit
- **Phase Objective**: Implement the tenant-aware persistence layer, business models, product mutation logic, cart behavior, and runtime theming engine.
- **Why This File Exists**: This blueprint mimics the header logic precisely but scoped exclusively to `templateType: "footer"`.
- **Implementation Order In Phase**: 4

## Smart Build Intent
Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Keep / Improve / Avoid
### Keep
- **Tenant Bound Lookup**: Binds explicitly against `templates` collections under specific `tenantKey`s.
- **Status Mechanics**: Leverages native MongoDB `$set` boolean flips to swap live active footer themes seamlessly without downtime.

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
You are implementing `lib/models/siteFooter.ts` for the KalpGo architecture.

Context:
- Phase: Phase 03 - Tenant Data Models and Domain Services
- Layer: Tenant Data Model Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint mimics the header logic precisely but scoped exclusively to `templateType: "footer"`.
- Smart Intent: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Tenant Bound Lookup**: Binds explicitly against `templates` collections under specific `tenantKey`s.
- **Status Mechanics**: Leverages native MongoDB `$set` boolean flips to swap live active footer themes seamlessly without downtime.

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
You have completed `lib/models/siteFooter.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- No downstream touchpoints are documented in this set.
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `lib/models/siteFooter.ts` against this checklist:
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
This blueprint mimics the header logic precisely but scoped exclusively to `templateType: "footer"`.

### Original Responsibilities
- **Tenant Bound Lookup**: Binds explicitly against `templates` collections under specific `tenantKey`s.
- **Status Mechanics**: Leverages native MongoDB `$set` boolean flips to swap live active footer themes seamlessly without downtime.

### Exact Source Reference
```typescript
import { ObjectId, Db } from "mongodb";
import { getTenantDb } from "@/lib/db";

export interface SiteFooterDocument {
  _id?: ObjectId;
  siteId: string;
  templateType: "footer";
  name: string;
  html: string;
  css: string;
  isActive: boolean;
  updatedAt: Date;
}

/**
 * Retrieves the current active global footer for a site.
 */
export async function getActiveSiteFooter(
  tenantKey: string,
): Promise<SiteFooterDocument | null> {
  const db = await getTenantDb(tenantKey);
  const footer = await db
    .collection<SiteFooterDocument>("templates")
    .findOne({ siteId: tenantKey, templateType: "footer", isActive: true });
  return footer ? JSON.parse(JSON.stringify(footer)) : null;
}

/**
 * Retrieves all saved footers for a site.
 */
export async function getAllSiteFooters(
  tenantKey: string,
): Promise<SiteFooterDocument[]> {
  const db = await getTenantDb(tenantKey);
  const footers = await db
    .collection<SiteFooterDocument>("templates")
    .find({ siteId: tenantKey, templateType: "footer" })
    .sort({ updatedAt: -1 })
    .toArray();
  return JSON.parse(JSON.stringify(footers));
}

/**
 * Retrieves a specific footer by ID.
 */
export async function getSiteFooterById(
  tenantKey: string,
  id: string | ObjectId,
): Promise<SiteFooterDocument | null> {
  if (!id || (typeof id === "string" && !ObjectId.isValid(id))) return null;
  const db = await getTenantDb(tenantKey);
  const footer = await db.collection<SiteFooterDocument>("templates").findOne({
    _id: new ObjectId(id),
    siteId: tenantKey,
    templateType: "footer",
  });
  return footer ? JSON.parse(JSON.stringify(footer)) : null;
}

/**
 * Saves or updates a site footer.
 */
export async function saveSiteFooter(
  tenantKey: string,
  payload: {
    id?: string | ObjectId;
    name: string;
    html: string;
    css: string;
    isActive?: boolean;
  },
): Promise<boolean> {
  const db = await getTenantDb(tenantKey);
  const now = new Date();

  // If this footer is being set to active, deactivate all others first
  if (payload.isActive) {
    await db
      .collection("templates")
      .updateMany(
        { siteId: tenantKey, templateType: "footer" },
        { $set: { isActive: false } },
      );
  }

  const { id, ...data } = payload;
  const filter = id
    ? { _id: new ObjectId(id), siteId: tenantKey, templateType: "footer" }
    : { name: payload.name, siteId: tenantKey, templateType: "footer" };

  const result = await db.collection("templates").updateOne(
    filter,
    {
      $set: {
        ...data,
        siteId: tenantKey,
        templateType: "footer",
        isActive: payload.isActive ?? false,
        updatedAt: now,
      },
    },
    { upsert: true },
  );

  return result.modifiedCount > 0 || result.upsertedCount > 0;
}

/**
 * Activates a specific site footer.
 */
export async function activateSiteFooter(
  tenantKey: string,
  id: string | ObjectId,
): Promise<boolean> {
  if (!id || (typeof id === "string" && !ObjectId.isValid(id))) return false;
  const db = await getTenantDb(tenantKey);

  // Deactivate all others
  await db
    .collection("templates")
    .updateMany(
      { siteId: tenantKey, templateType: "footer" },
      { $set: { isActive: false } },
    );

  // Activate specific one
  const result = await db
    .collection("templates")
    .updateOne(
      { _id: new ObjectId(id), siteId: tenantKey, templateType: "footer" },
      { $set: { isActive: true, updatedAt: new Date() } },
    );

  return result.modifiedCount > 0;
}

/**
 * Deletes a site footer.
 */
export async function deleteSiteFooter(
  tenantKey: string,
  id: string | ObjectId,
): Promise<boolean> {
  if (!id || (typeof id === "string" && !ObjectId.isValid(id))) return false;
  const db = await getTenantDb(tenantKey);
  const result = await db.collection("templates").deleteOne({
    _id: new ObjectId(id),
    siteId: tenantKey,
    templateType: "footer",
  });
  return result.deletedCount > 0;
}

/**
 * Clears the active site footer.
 */
export async function clearSiteFooter(tenantKey: string): Promise<boolean> {
  const db = await getTenantDb(tenantKey);
  const result = await db
    .collection("templates")
    .updateMany(
      { siteId: tenantKey, templateType: "footer" },
      { $set: { isActive: false, updatedAt: new Date() } },
    );
  return result.modifiedCount > 0;
}
```
