# kalpGo Build Doc: app/api/ecommerce/products/route.ts

## Purpose
This blueprint governs the primary API interface for the unified catalog system.

## Placement
- **Source Blueprint File**: `024_app_api_ecommerce_products_route_ts.md`
- **Original Module Path**: `app/api/ecommerce/products/route.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\app\api\ecommerce\products\route.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `API Entry Layer`
- **Execution Phase**: `Phase 05 - Feature Entry APIs`

## Flow Fit
- **Phase Objective**: Expose the login and product APIs only after the underlying contracts, guards, and services are stable.
- **Why This File Exists**: This blueprint governs the primary API interface for the unified catalog system.
- **Implementation Order In Phase**: 2

## Smart Build Intent
Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Keep / Improve / Avoid
### Keep
- **Isolated Access**: Immediately triggers `requireTenantAccess` fetching the specific sub-DB map.
- **Aggregated GET Engine**: When returning datasets, it fires simultaneous `aggregate([{ $group: { _id: "$productId" } }])` pipes against the `variants` collection, combining them into root product documents simulating relational JOINs in MongoDB.
- **Delegated POST Creation**: Delegates the heavily matrixed product creation algorithm to `createProduct()` allowing atomic SDK-like usage.

### Improve
- Request parsing, validation, auth checks, and persistence separated into readable stages.
- Safer HTTP response handling and clearer failure messages.
- Mutation paths gated by the right tenant and role checks.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

### Avoid
- Do not ship loose or undocumented auth shortcuts as if they were production defaults.
- Do not perform mutation work before access checks finish.
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

## Dependency Map
### Upstream Documents
- 005_lib_api_auth_ts.md -> lib/api-auth.ts
- 002_lib_db_ts.md -> lib/db.ts
- 014_lib_product_service_ts.md -> lib/product-service.ts

### Raw Import Surface
- next/server
- @/lib/api-auth
- @/lib/db
- @/lib/commerce-template-options
- @/lib/product-service

### Downstream Documents
- None inside the documented blueprint set.

## Master Logic Notes
- Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `app/api/ecommerce/products/route.ts` for the KalpGo architecture.

Context:
- Phase: Phase 05 - Feature Entry APIs
- Layer: API Entry Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint governs the primary API interface for the unified catalog system.
- Smart Intent: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Isolated Access**: Immediately triggers `requireTenantAccess` fetching the specific sub-DB map.
- **Aggregated GET Engine**: When returning datasets, it fires simultaneous `aggregate([{ $group: { _id: "$productId" } }])` pipes against the `variants` collection, combining them into root product documents simulating relational JOINs in MongoDB.
- **Delegated POST Creation**: Delegates the heavily matrixed product creation algorithm to `createProduct()` allowing atomic SDK-like usage.

Improve deliberately:
- Request parsing, validation, auth checks, and persistence separated into readable stages.
- Safer HTTP response handling and clearer failure messages.
- Mutation paths gated by the right tenant and role checks.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

Avoid deliberately:
- Do not ship loose or undocumented auth shortcuts as if they were production defaults.
- Do not perform mutation work before access checks finish.
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

Dependencies to respect:
- 005_lib_api_auth_ts.md (lib/api-auth.ts)
- 002_lib_db_ts.md (lib/db.ts)
- 014_lib_product_service_ts.md (lib/product-service.ts)
- next/server (external or undocumented dependency)
- @/lib/commerce-template-options (external or undocumented dependency)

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
You have completed `app/api/ecommerce/products/route.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- No downstream touchpoints are documented in this set.
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `app/api/ecommerce/products/route.ts` against this checklist:
- Does it preserve the original blueprint purpose and exported surface?
- Are tenant boundaries, auth boundaries, or client/server runtime boundaries handled safely?
- Are error paths explicit, typed, and non-destructive?
- Are state normalization and persistence rules deterministic?
- What would fail first in production, and how should that be hardened without rewriting the module?
```

## Acceptance Checklist
- Returns explicit success and failure HTTP responses with typed JSON payloads.
- Runs the required auth or tenant guard before mutating data.
- Keeps request parsing, validation, and persistence clearly separated.
- Export names and payload shapes match the blueprint snapshot.
- Error paths fail safely and do not leak cross-tenant state.
- The implementation stays aligned with the module's direct dependencies and downstream consumers.

## Blueprint Snapshot
### Original Overview
This blueprint governs the primary API interface for the unified catalog system.

### Original Responsibilities
- **Isolated Access**: Immediately triggers `requireTenantAccess` fetching the specific sub-DB map.
- **Aggregated GET Engine**: When returning datasets, it fires simultaneous `aggregate([{ $group: { _id: "$productId" } }])` pipes against the `variants` collection, combining them into root product documents simulating relational JOINs in MongoDB.
- **Delegated POST Creation**: Delegates the heavily matrixed product creation algorithm to `createProduct()` allowing atomic SDK-like usage.

### Exact Source Reference
```typescript
import { NextResponse } from "next/server";
import { requireTenantAccess } from "@/lib/api-auth";
import { getTenantDb } from "@/lib/db";
import { normalizeProductTemplateKey } from "@/lib/commerce-template-options";

export const dynamic = "force-dynamic";

/**
 * GET /api/ecommerce/products — List products with optional search & category filter
 */
export async function GET(req: Request) {
  try {
    const access = await requireTenantAccess();
    if (!access.ok) return access.response;
    const tenantKey = access.tenantKey;
    const db = await getTenantDb(tenantKey);

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "";
    const status = searchParams.get("status") || "";
    const type = searchParams.get("type") || "";

    const filter: any = {};
    if (search) filter.name = { $regex: search, $options: "i" };
    if (category) filter.categoryIds = category;
    if (status) filter.status = status;
    if (type) filter.type = type;

    const products = await db
      .collection("products")
      .find(filter)
      .sort({ createdAt: -1 })
      .toArray();

    // Fetch variant counts per product
    const productIds = products.map((p) => p._id.toString());
    const variants = await db
      .collection("variants")
      .aggregate([
        { $match: { productId: { $in: productIds } } },
        {
          $group: {
            _id: "$productId",
            count: { $sum: 1 },
            totalStock: { $sum: "$stock" },
          },
        },
      ])
      .toArray();

    const variantMap = Object.fromEntries(
      variants.map((v) => [
        v._id,
        { count: v.count, totalStock: v.totalStock },
      ]),
    );

    const enriched = products.map((p) => ({
      ...p,
      variantCount: variantMap[p._id.toString()]?.count || 0,
      totalStock: variantMap[p._id.toString()]?.totalStock || p.stock || 0,
      primaryImage: p.primaryImageId
        ? (Array.isArray(p.gallery)
            ? p.gallery.find((item: any) => item?.id === p.primaryImageId)?.url
            : "") || ""
        : Array.isArray(p.images) && p.images.length > 0
          ? p.images[0]
          : "",
    }));

    return NextResponse.json(JSON.parse(JSON.stringify(enriched)));
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
import { createProduct } from "@/lib/product-service";

/**
 * POST /api/ecommerce/products — Create a new product with optional variants
 */

export async function POST(req: Request) {
  try {
    const access = await requireTenantAccess();
    if (!access.ok) return access.response;
    const tenantKey = access.tenantKey;
    const db = await getTenantDb(tenantKey);

    const body = await req.json();
    const result = await createProduct(db, body);

    return NextResponse.json({
      success: true,
      productId: result.productId,
      slug: result.slug,
      message: `Product "${body.name}" created.`,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
```
