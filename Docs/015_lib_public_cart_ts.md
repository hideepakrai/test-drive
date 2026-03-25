# kalpGo Build Doc: lib/public-cart.ts

## Purpose
This blueprint maps the strictly client-side e-commerce shopping cart.

## Placement
- **Source Blueprint File**: `015_lib_public_cart_ts.md`
- **Original Module Path**: `lib/public-cart.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\lib\public-cart.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `Client State Layer`
- **Execution Phase**: `Phase 03 - Tenant Data Models and Domain Services`

## Flow Fit
- **Phase Objective**: Implement the tenant-aware persistence layer, business models, product mutation logic, cart behavior, and runtime theming engine.
- **Why This File Exists**: This blueprint maps the strictly client-side e-commerce shopping cart.
- **Implementation Order In Phase**: 6

## Smart Build Intent
Preserve tenant-isolated client cart behavior, but keep the runtime deterministic and resilient to malformed browser storage.

## Keep / Improve / Avoid
### Keep
- **Isomorphic Mapping**: Isolates carts aggressively using `kalp_public_cart::${tenantKey}` in `localStorage` allowing massive platforms to host hundreds of distinct storefronts on the same domain without cart bleeding.
- **Cross-Tab Synchronization**: Instead of relying purely on React State, it dispatches a window-level `CustomEvent('kalp-public-cart-updated')` forcing all open tabs to identically re-fetch and render the new cart snapshot.
- **Line IDs**: Computes `normalizeLineId` dynamically combining the slug and active variant SKU to ensure cart deduping works flawlessly for products with complex matrices.

### Improve
- Browser guards and event handling that fail safely outside the happy path.
- Idempotent runtime behavior across repeated calls or multiple tabs.
- Smaller helper functions for normalization and side effects.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

### Avoid
- Do not mutate global browser state without making the operation repeat-safe.
- Do not assume window, document, or localStorage always exist.
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

## Dependency Map
### Upstream Documents
- None inside the documented blueprint set.

### Raw Import Surface
- No explicit imports were captured from the blueprint code block.

### Downstream Documents
- None inside the documented blueprint set.

## Master Logic Notes
- Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `lib/public-cart.ts` for the KalpGo architecture.

Context:
- Phase: Phase 03 - Tenant Data Models and Domain Services
- Layer: Client State Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint maps the strictly client-side e-commerce shopping cart.
- Smart Intent: Preserve tenant-isolated client cart behavior, but keep the runtime deterministic and resilient to malformed browser storage.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Isomorphic Mapping**: Isolates carts aggressively using `kalp_public_cart::${tenantKey}` in `localStorage` allowing massive platforms to host hundreds of distinct storefronts on the same domain without cart bleeding.
- **Cross-Tab Synchronization**: Instead of relying purely on React State, it dispatches a window-level `CustomEvent('kalp-public-cart-updated')` forcing all open tabs to identically re-fetch and render the new cart snapshot.
- **Line IDs**: Computes `normalizeLineId` dynamically combining the slug and active variant SKU to ensure cart deduping works flawlessly for products with complex matrices.

Improve deliberately:
- Browser guards and event handling that fail safely outside the happy path.
- Idempotent runtime behavior across repeated calls or multiple tabs.
- Smaller helper functions for normalization and side effects.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

Avoid deliberately:
- Do not mutate global browser state without making the operation repeat-safe.
- Do not assume window, document, or localStorage always exist.
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

Dependencies to respect:
- No direct dependencies were captured from the blueprint code block.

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
You have completed `lib/public-cart.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- No downstream touchpoints are documented in this set.
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `lib/public-cart.ts` against this checklist:
- Does it preserve the original blueprint purpose and exported surface?
- Are tenant boundaries, auth boundaries, or client/server runtime boundaries handled safely?
- Are error paths explicit, typed, and non-destructive?
- Are state normalization and persistence rules deterministic?
- What would fail first in production, and how should that be hardened without rewriting the module?
```

## Acceptance Checklist
- Browser-only APIs are guarded so server execution does not break.
- Cross-tab or runtime side effects are deterministic and event-driven.
- State normalization is consistent across read, write, and recompute flows.
- Export names and payload shapes match the blueprint snapshot.
- Error paths fail safely and do not leak cross-tenant state.
- The implementation stays aligned with the module's direct dependencies and downstream consumers.

## Blueprint Snapshot
### Original Overview
This blueprint maps the strictly client-side e-commerce shopping cart.

### Original Responsibilities
- **Isomorphic Mapping**: Isolates carts aggressively using `kalp_public_cart::${tenantKey}` in `localStorage` allowing massive platforms to host hundreds of distinct storefronts on the same domain without cart bleeding.
- **Cross-Tab Synchronization**: Instead of relying purely on React State, it dispatches a window-level `CustomEvent('kalp-public-cart-updated')` forcing all open tabs to identically re-fetch and render the new cart snapshot.
- **Line IDs**: Computes `normalizeLineId` dynamically combining the slug and active variant SKU to ensure cart deduping works flawlessly for products with complex matrices.

### Exact Source Reference
```typescript
export type PublicCartItem = {
    lineId: string;
    tenantKey: string;
    tenantSlug: string;
    productSlug: string;
    productName: string;
    productImage: string;
    sku: string;
    variantLabel: string;
    unitPrice: number;
    quantity: number;
};

export type PublicCartSnapshot = {
    items: PublicCartItem[];
    subtotal: number;
    totalQuantity: number;
};

const CART_EVENT = 'kalp-public-cart-updated';

function safeNumber(value: unknown, fallback = 0): number {
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : fallback;
}

function normalizeLineId(productSlug: string, sku: string): string {
    const slug = productSlug.trim().toLowerCase();
    const normalizedSku = sku.trim().toLowerCase() || 'default';
    return `${slug}::${normalizedSku}`;
}

function sanitizeCartItem(raw: unknown, tenantKey: string): PublicCartItem | null {
    if (!raw || typeof raw !== 'object') return null;
    const row = raw as Record<string, unknown>;
    const rowTenant = typeof row.tenantKey === 'string' ? row.tenantKey : '';
    if (rowTenant !== tenantKey) return null;
    const productSlug = typeof row.productSlug === 'string' ? row.productSlug.trim() : '';
    const productName = typeof row.productName === 'string' ? row.productName.trim() : '';
    if (!productSlug || !productName) return null;

    const sku = typeof row.sku === 'string' ? row.sku.trim() : '';
    const quantity = Math.max(1, Math.floor(safeNumber(row.quantity, 1)));
    const unitPrice = Math.max(0, safeNumber(row.unitPrice, 0));
    const tenantSlug = typeof row.tenantSlug === 'string' ? row.tenantSlug.trim() : tenantKey;
    const productImage = typeof row.productImage === 'string' ? row.productImage.trim() : '';
    const variantLabel = typeof row.variantLabel === 'string' ? row.variantLabel.trim() : '';
    const lineId = typeof row.lineId === 'string' && row.lineId.trim()
        ? row.lineId.trim()
        : normalizeLineId(productSlug, sku);

    return {
        lineId,
        tenantKey,
        tenantSlug,
        productSlug,
        productName,
        productImage,
        sku,
        variantLabel,
        unitPrice,
        quantity,
    };
}

function getStorageKey(tenantKey: string): string {
    return `kalp_public_cart::${tenantKey.trim().toLowerCase()}`;
}

function readItemsUnsafe(tenantKey: string): PublicCartItem[] {
    if (typeof window === 'undefined') return [];
    try {
        const raw = window.localStorage.getItem(getStorageKey(tenantKey));
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed
            .map((item) => sanitizeCartItem(item, tenantKey))
            .filter((item): item is PublicCartItem => Boolean(item));
    } catch {
        return [];
    }
}

function writeItemsUnsafe(tenantKey: string, items: PublicCartItem[]) {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(getStorageKey(tenantKey), JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(CART_EVENT, { detail: { tenantKey } }));
}

export function readPublicCart(tenantKey: string): PublicCartSnapshot {
    const items = readItemsUnsafe(tenantKey);
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    return { items, subtotal, totalQuantity };
}

export function upsertPublicCartItem(
    tenantKey: string,
    payload: Omit<PublicCartItem, 'lineId' | 'tenantKey'>
): PublicCartSnapshot {
    const normalizedLineId = normalizeLineId(payload.productSlug, payload.sku);
    const items = readItemsUnsafe(tenantKey);
    const index = items.findIndex((row) => row.lineId === normalizedLineId);
    const incomingQuantity = Math.max(1, Math.floor(safeNumber(payload.quantity, 1)));

    const nextItem: PublicCartItem = {
        lineId: normalizedLineId,
        tenantKey,
        tenantSlug: payload.tenantSlug.trim() || tenantKey,
        productSlug: payload.productSlug.trim(),
        productName: payload.productName.trim(),
        productImage: payload.productImage.trim(),
        sku: payload.sku.trim(),
        variantLabel: payload.variantLabel.trim(),
        unitPrice: Math.max(0, safeNumber(payload.unitPrice, 0)),
        quantity: incomingQuantity,
    };

    if (index >= 0) {
        items[index] = {
            ...items[index],
            ...nextItem,
            quantity: items[index].quantity + incomingQuantity,
        };
    } else {
        items.push(nextItem);
    }

    writeItemsUnsafe(tenantKey, items);
    return readPublicCart(tenantKey);
}

export function setPublicCartQuantity(tenantKey: string, lineId: string, quantity: number): PublicCartSnapshot {
    const items = readItemsUnsafe(tenantKey)
        .map((item) => (
            item.lineId === lineId
                ? { ...item, quantity: Math.max(0, Math.floor(safeNumber(quantity, item.quantity))) }
                : item
        ))
        .filter((item) => item.quantity > 0);
    writeItemsUnsafe(tenantKey, items);
    return readPublicCart(tenantKey);
}

export function removePublicCartItem(tenantKey: string, lineId: string): PublicCartSnapshot {
    const items = readItemsUnsafe(tenantKey).filter((item) => item.lineId !== lineId);
    writeItemsUnsafe(tenantKey, items);
    return readPublicCart(tenantKey);
}

export function clearPublicCart(tenantKey: string): PublicCartSnapshot {
    writeItemsUnsafe(tenantKey, []);
    return readPublicCart(tenantKey);
}

export function subscribePublicCart(callback: (tenantKey: string) => void): () => void {
    if (typeof window === 'undefined') return () => undefined;
    const handler = (event: Event) => {
        const detail = (event as CustomEvent<{ tenantKey?: string }>).detail;
        callback(typeof detail?.tenantKey === 'string' ? detail.tenantKey : '');
    };
    window.addEventListener(CART_EVENT, handler);
    return () => window.removeEventListener(CART_EVENT, handler);
}
```
