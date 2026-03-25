# kalpGo Build Doc: lib/db.ts

## Purpose
This blueprint establishes the root connection logic to MongoDB.

## Placement
- **Source Blueprint File**: `002_lib_db_ts.md`
- **Original Module Path**: `lib/db.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\lib\db.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `Infrastructure Layer`
- **Execution Phase**: `Phase 01 - Platform Foundation and Security`

## Flow Fit
- **Phase Objective**: Establish database connectivity, token primitives, role boundaries, and tenant-safe API guards before any higher-level feature work begins.
- **Why This File Exists**: This blueprint establishes the root connection logic to MongoDB.
- **Implementation Order In Phase**: 1

## Smart Build Intent
Preserve the shared connection contract, but keep the infrastructure portable, observable, and safe for real runtime environments rather than copying platform-specific workarounds blindly.

## Keep / Improve / Avoid
### Keep
- **DNS Resolution Hack**: Actively patches Node.js 18+ DNS resolution (`dns.setDefaultResultOrder("ipv4first")`) to prevent SRV record connection timeouts over IPv6.
- **Singleton Pooling**: Implements `GlobalWithMongo` caching the `_mongoClientPromise` so Next.js Hot Module Replacement doesn't exhaust the connection pool on compile.
- **Database Branching**: Exposes `getTenantDb()` automatically extracting `TENANT_DB_NAME` and `getMasterDb()` for root agency data, enforcing strict tenant isolation at the connection acquisition layer.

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
- None inside the documented blueprint set.

### Raw Import Surface
- mongodb
- node:dns/promises

### Downstream Documents
- 023_app_api_admin_auth_login_route_ts.md -> app/api/admin/auth/login/route.ts
- 024_app_api_ecommerce_products_route_ts.md -> app/api/ecommerce/products/route.ts
- 005_lib_api_auth_ts.md -> lib/api-auth.ts
- 010_lib_models_agency_ts.md -> lib/models/agency.ts
- 011_lib_models_navigation_ts.md -> lib/models/navigation.ts
- 013_lib_models_sitefooter_ts.md -> lib/models/siteFooter.ts
- 012_lib_models_siteheader_ts.md -> lib/models/siteHeader.ts

## Master Logic Notes
- Treat this as the root infrastructure contract for every tenant and master data call.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `lib/db.ts` for the KalpGo architecture.

Context:
- Phase: Phase 01 - Platform Foundation and Security
- Layer: Infrastructure Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint establishes the root connection logic to MongoDB.
- Smart Intent: Preserve the shared connection contract, but keep the infrastructure portable, observable, and safe for real runtime environments rather than copying platform-specific workarounds blindly.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **DNS Resolution Hack**: Actively patches Node.js 18+ DNS resolution (`dns.setDefaultResultOrder("ipv4first")`) to prevent SRV record connection timeouts over IPv6.
- **Singleton Pooling**: Implements `GlobalWithMongo` caching the `_mongoClientPromise` so Next.js Hot Module Replacement doesn't exhaust the connection pool on compile.
- **Database Branching**: Exposes `getTenantDb()` automatically extracting `TENANT_DB_NAME` and `getMasterDb()` for root agency data, enforcing strict tenant isolation at the connection acquisition layer.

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
- mongodb (external or undocumented dependency)
- node:dns/promises (external or undocumented dependency)

Downstream consumers to protect:
- 023_app_api_admin_auth_login_route_ts.md (app/api/admin/auth/login/route.ts)
- 024_app_api_ecommerce_products_route_ts.md (app/api/ecommerce/products/route.ts)
- 005_lib_api_auth_ts.md (lib/api-auth.ts)
- 010_lib_models_agency_ts.md (lib/models/agency.ts)
- 011_lib_models_navigation_ts.md (lib/models/navigation.ts)
- 013_lib_models_sitefooter_ts.md (lib/models/siteFooter.ts)
- 012_lib_models_siteheader_ts.md (lib/models/siteHeader.ts)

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
You have completed `lib/db.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- 023_app_api_admin_auth_login_route_ts.md (app/api/admin/auth/login/route.ts)
- 024_app_api_ecommerce_products_route_ts.md (app/api/ecommerce/products/route.ts)
- 005_lib_api_auth_ts.md (lib/api-auth.ts)
- 010_lib_models_agency_ts.md (lib/models/agency.ts)
- 011_lib_models_navigation_ts.md (lib/models/navigation.ts)
- 013_lib_models_sitefooter_ts.md (lib/models/siteFooter.ts)
- 012_lib_models_siteheader_ts.md (lib/models/siteHeader.ts)
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `lib/db.ts` against this checklist:
- Does it preserve the original blueprint purpose and exported surface?
- Are tenant boundaries, auth boundaries, or client/server runtime boundaries handled safely?
- Are error paths explicit, typed, and non-destructive?
- Are state normalization and persistence rules deterministic?
- What would fail first in production, and how should that be hardened without rewriting the module?
```

## Acceptance Checklist
- Low-level helpers remain stateless except for intended singleton caching.
- Environment fallback behavior is explicit and production-safe.
- Consumers can rely on the exported functions without hidden side effects.
- Export names and payload shapes match the blueprint snapshot.
- Error paths fail safely and do not leak cross-tenant state.
- The implementation stays aligned with the module's direct dependencies and downstream consumers.

## Blueprint Snapshot
### Original Overview
This blueprint establishes the root connection logic to MongoDB.

### Original Responsibilities
- **DNS Resolution Hack**: Actively patches Node.js 18+ DNS resolution (`dns.setDefaultResultOrder("ipv4first")`) to prevent SRV record connection timeouts over IPv6.
- **Singleton Pooling**: Implements `GlobalWithMongo` caching the `_mongoClientPromise` so Next.js Hot Module Replacement doesn't exhaust the connection pool on compile.
- **Database Branching**: Exposes `getTenantDb()` automatically extracting `TENANT_DB_NAME` and `getMasterDb()` for root agency data, enforcing strict tenant isolation at the connection acquisition layer.

### Exact Source Reference
```typescript
import { MongoClient, Db } from "mongodb";
import dns from "node:dns/promises";

// Fix for Node.js 18+ DNS resolution issues on some Windows setups/networks
if (dns && (dns as any).setDefaultResultOrder) {
  (dns as any).setDefaultResultOrder("ipv4first");
}

// Ensure SRV records can be resolved reliably via public DNS
try {
  dns.setServers(["1.1.1.1", "8.8.8.8"]);
} catch (e) {
  console.warn("Failed to set custom DNS servers", e);
}

interface GlobalWithMongo {
  _mongoClientPromise?: Promise<MongoClient>;
  _mongoClient?: MongoClient;
}

const globalWithMongo = global as unknown as GlobalWithMongo;

export async function connectToDatabase(): Promise<MongoClient> {
  const envSource = process.env.MONGO_URI
    ? "MONGO_URI"
    : process.env.MONGODB_URI
      ? "MONGODB_URI"
      : "NONE";
  const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

  console.log(`[DB] Connection attempt using source: ${envSource}`);

  if (!MONGODB_URI) {
    console.error(
      "CRITICAL: No connection string found (checked MONGO_URI and MONGODB_URI)",
    );
    throw new Error("Missing MongoDB connection string");
  }

  if (globalWithMongo._mongoClient) {
    return globalWithMongo._mongoClient;
  }

  if (!globalWithMongo._mongoClientPromise) {
    console.log(`[DB] Attempting to connect to MongoDB...`);
    const opts = {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
    };

    globalWithMongo._mongoClientPromise = MongoClient.connect(MONGODB_URI, opts)
      .then((client) => {
        console.log("[DB] MongoDB Connected successfully");
        globalWithMongo._mongoClient = client;
        return client;
      })
      .catch((err) => {
        console.error("[DB] MongoDB CONNECTION ERROR:", err.message);
        globalWithMongo._mongoClientPromise = undefined;
        throw err;
      });
  }

  return globalWithMongo._mongoClientPromise;
}

export async function getTenantDb(tenantId?: string): Promise<Db> {
  const defaultDbName = process.env.TENANT_DB_NAME || "ecommerce_tenant_db";
  const defaultClient = await connectToDatabase();

  return defaultClient.db(defaultDbName);
}

export async function getMasterDb(): Promise<Db> {
  const masterDbName = process.env.MASTER_DB_NAME || "kalp_master";
  const client = await connectToDatabase();

  console.log("===>> DB Client Retrieved for:", masterDbName);
  return client.db(masterDbName);
}

export async function getSystemDb(): Promise<Db> {
  return getMasterDb();
}
```
