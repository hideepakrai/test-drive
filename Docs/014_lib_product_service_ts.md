# kalpGo Build Doc: lib/product-service.ts

## Purpose
This blueprint isolates the core logic for translating frontend Product Studio drafts into MongoDB Documents.

## Placement
- **Source Blueprint File**: `014_lib_product_service_ts.md`
- **Original Module Path**: `lib/product-service.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\lib\product-service.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `Domain Service Layer`
- **Execution Phase**: `Phase 03 - Tenant Data Models and Domain Services`

## Flow Fit
- **Phase Objective**: Implement the tenant-aware persistence layer, business models, product mutation logic, cart behavior, and runtime theming engine.
- **Why This File Exists**: This blueprint isolates the core logic for translating frontend Product Studio drafts into MongoDB Documents.
- **Implementation Order In Phase**: 5

## Smart Build Intent
Keep the deterministic normalization and insertion flow, but harden validation and payload shaping so product creation remains predictable under real user input.

## Keep / Improve / Avoid
### Keep
- **Slug Enforcement**: The `ensureUniqueProductSlug` algorithm loops against the database affixing numeric suffixes (`-2`, `-3`) to prevent collision errors natively.
- **Media Normalization**: Transforms flat string arrays and complex gallery objects natively into a strictly ordered `GalleryItem[]` layout mapping the `primaryImageId`.
- **Compound Insertion**: The `createProduct` pipeline handles inserting the master product document and then intelligently breaking down and bulk-inserting the corresponding SKUs into the `variants` collection in a single transaction-like flow.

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
- mongodb
- ./commerce-template-options

### Downstream Documents
- 024_app_api_ecommerce_products_route_ts.md -> app/api/ecommerce/products/route.ts

## Master Logic Notes
- This service owns the most mutation-heavy normalization path in the set and should stay deterministic.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `lib/product-service.ts` for the KalpGo architecture.

Context:
- Phase: Phase 03 - Tenant Data Models and Domain Services
- Layer: Domain Service Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint isolates the core logic for translating frontend Product Studio drafts into MongoDB Documents.
- Smart Intent: Keep the deterministic normalization and insertion flow, but harden validation and payload shaping so product creation remains predictable under real user input.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Slug Enforcement**: The `ensureUniqueProductSlug` algorithm loops against the database affixing numeric suffixes (`-2`, `-3`) to prevent collision errors natively.
- **Media Normalization**: Transforms flat string arrays and complex gallery objects natively into a strictly ordered `GalleryItem[]` layout mapping the `primaryImageId`.
- **Compound Insertion**: The `createProduct` pipeline handles inserting the master product document and then intelligently breaking down and bulk-inserting the corresponding SKUs into the `variants` collection in a single transaction-like flow.

Improve deliberately:
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

Avoid deliberately:
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

Dependencies to respect:
- mongodb (external or undocumented dependency)
- ./commerce-template-options (external or undocumented dependency)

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
You have completed `lib/product-service.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- 024_app_api_ecommerce_products_route_ts.md (app/api/ecommerce/products/route.ts)
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `lib/product-service.ts` against this checklist:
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
This blueprint isolates the core logic for translating frontend Product Studio drafts into MongoDB Documents.

### Original Responsibilities
- **Slug Enforcement**: The `ensureUniqueProductSlug` algorithm loops against the database affixing numeric suffixes (`-2`, `-3`) to prevent collision errors natively.
- **Media Normalization**: Transforms flat string arrays and complex gallery objects natively into a strictly ordered `GalleryItem[]` layout mapping the `primaryImageId`.
- **Compound Insertion**: The `createProduct` pipeline handles inserting the master product document and then intelligently breaking down and bulk-inserting the corresponding SKUs into the `variants` collection in a single transaction-like flow.

### Exact Source Reference
```typescript
import { Db, ObjectId } from "mongodb";
import { normalizeProductTemplateKey } from "./commerce-template-options";

export type GalleryItem = {
  id: string;
  url: string;
  alt: string;
  order: number;
};

const PRODUCT_DESCRIPTION_MAX = 2000;

export function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function normalizeGallery(value: unknown): GalleryItem[] {
  if (!Array.isArray(value)) return [];
  const items: GalleryItem[] = [];
  for (let index = 0; index < value.length; index += 1) {
    const item = value[index];
    if (typeof item === "string") {
      const url = item.trim();
      if (!url) continue;
      items.push({
        id: `gallery-${index + 1}-${Date.now()}`,
        url,
        alt: "",
        order: index,
      });
      continue;
    }
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const url = typeof row.url === "string" ? row.url.trim() : "";
    if (!url) continue;
    const id =
      typeof row.id === "string" && row.id.trim()
        ? row.id.trim()
        : `gallery-${index + 1}-${Date.now()}`;
    items.push({
      id,
      url,
      alt: typeof row.alt === "string" ? row.alt : "",
      order: typeof row.order === "number" ? row.order : index,
    });
  }
  return items
    .sort((a, b) => a.order - b.order)
    .map((item, index) => ({ ...item, order: index }));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

export function sanitizeDescription(value: unknown): string {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (trimmed.length <= PRODUCT_DESCRIPTION_MAX) return trimmed;
  return trimmed.slice(0, PRODUCT_DESCRIPTION_MAX).trimEnd();
}

export async function ensureUniqueProductSlug(
  collection: any,
  requestedSlug: string,
): Promise<string> {
  const base = slugify(requestedSlug) || "product";
  let candidate = base;
  let suffix = 2;

  while (
    await collection.findOne({ slug: candidate }, { projection: { _id: 1 } })
  ) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }

  return candidate;
}

export type CreateProductPayload = {
  name: string;
  sku: string;
  type?: string;
  price?: number;
  description?: string;
  status?: string;
  categoryIds?: string[];
  attributeSetId?: string | null;
  attributeSetIds?: string[];
  images?: string[];
  gallery?: any[];
  primaryImageId?: string;
  variants?: any[];
  businessType?: string[];
  pricing?: any;
  options?: any[];
  sourceRefs?: string[];
  relatedProductIds?: string[];
  templateKey?: string;
  slug?: string;
  primaryCategoryId?: string | null;
};

export async function createProduct(db: Db, payload: CreateProductPayload) {
  const {
    name,
    sku,
    type,
    price,
    description,
    status,
    categoryIds,
    attributeSetId,
    attributeSetIds,
    images,
    gallery,
    primaryImageId,
    variants,
    businessType,
    pricing,
    options,
    sourceRefs,
    relatedProductIds,
    templateKey,
    slug,
    primaryCategoryId,
  } = payload;

  if (!name || !sku) {
    throw new Error("Name and SKU are required.");
  }

  const normalizedPrice =
    Number(pricing?.price !== undefined ? pricing.price : price) || 0;

  const normalizedGallery = normalizeGallery(gallery);
  const resolvedImages =
    normalizedGallery.length > 0
      ? normalizedGallery.map((item) => item.url)
      : Array.isArray(images)
        ? images
        : [];
  const resolvedPrimaryImageId =
    typeof primaryImageId === "string" && primaryImageId.trim()
      ? primaryImageId.trim()
      : normalizedGallery[0]?.id || "";

  const productsCol = db.collection("products");
  const nextSlug = await ensureUniqueProductSlug(
    productsCol,
    typeof slug === "string" && slug.trim() ? slug : name,
  );

  const product = {
    type: typeof type === "string" && type.trim() ? type.trim() : "physical",
    name,
    slug: nextSlug,
    sku: sku.trim(),
    price: normalizedPrice,
    description: sanitizeDescription(description),
    status: status || "draft",
    categoryIds: categoryIds || [],
    attributeSetId: attributeSetId || null,
    attributeSetIds: Array.isArray(attributeSetIds) ? attributeSetIds : [],
    businessType: normalizeStringArray(businessType),
    pricing: pricing || {
      price: normalizedPrice,
      compareAtPrice: 0,
      costPerItem: 0,
      chargeTax: true,
      trackQuantity: true,
    },
    options: Array.isArray(options) ? options : [],
    sourceRefs: Array.isArray(sourceRefs)
      ? sourceRefs.filter((item: unknown) => typeof item === "string")
      : [],
    relatedProductIds: normalizeStringArray(relatedProductIds),
    templateKey: normalizeProductTemplateKey(templateKey),
    gallery: normalizedGallery,
    primaryImageId: resolvedPrimaryImageId,
    primaryCategoryId: primaryCategoryId || null,
    images: resolvedImages,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const result = await productsCol.insertOne(product);
  const productId = result.insertedId.toString();

  // Insert variants if provided
  if (variants && Array.isArray(variants) && variants.length > 0) {
    const variantDocs = variants.map((v: any) => ({
      productId,
      sku:
        v.sku ||
        `${sku}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      title: v.title || "",
      price: Number(v.price ?? normalizedPrice) || normalizedPrice,
      stock: Number(v.stock || 0),
      compareAtPrice: Number(v.compareAtPrice || 0),
      cost: Number(v.cost || 0),
      optionValues: v.optionValues || {},
      imageId: typeof v.imageId === "string" ? v.imageId : "",
      status: v.status || "active",
      createdAt: new Date(),
    }));
    await db.collection("variants").insertMany(variantDocs);
  }

  return {
    productId,
    slug: nextSlug,
  };
}
```
