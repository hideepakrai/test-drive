# kalpGo Build Doc: lib/models/agency.ts

## Purpose
This blueprint defines the master `AgencyDocument` data model determining the highest level of tenant architectural limits.

## Placement
- **Source Blueprint File**: `010_lib_models_agency_ts.md`
- **Original Module Path**: `lib/models/agency.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\lib\models\agency.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `Tenant Data Model Layer`
- **Execution Phase**: `Phase 03 - Tenant Data Models and Domain Services`

## Flow Fit
- **Phase Objective**: Implement the tenant-aware persistence layer, business models, product mutation logic, cart behavior, and runtime theming engine.
- **Why This File Exists**: This blueprint defines the master `AgencyDocument` data model determining the highest level of tenant architectural limits.
- **Implementation Order In Phase**: 1

## Smart Build Intent
Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Keep / Improve / Avoid
### Keep
- **Hard Limits**: Tracks active consumption against quotas (`maxTenants`, `maxStorageMB`) under `AgencyLimits`.
- **Billing & Tiers**: Stores detailed subscription models within `AgencyPlanTier` containing granular feature flags and support SLA definitions.
- **Custom Domains**: Tracks proxy definitions under `AgencyDomainSettings` indicating if `fallbackToPlatform` routing is active.
- **Data Access Layer**: Provides raw MongoDB helper functions (`getAgencyById`, `getAgencyByDomain`) pulling exclusively from `getMasterDb()` since Agencies live outside tenant siloes.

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
You are implementing `lib/models/agency.ts` for the KalpGo architecture.

Context:
- Phase: Phase 03 - Tenant Data Models and Domain Services
- Layer: Tenant Data Model Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint defines the master `AgencyDocument` data model determining the highest level of tenant architectural limits.
- Smart Intent: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Hard Limits**: Tracks active consumption against quotas (`maxTenants`, `maxStorageMB`) under `AgencyLimits`.
- **Billing & Tiers**: Stores detailed subscription models within `AgencyPlanTier` containing granular feature flags and support SLA definitions.
- **Custom Domains**: Tracks proxy definitions under `AgencyDomainSettings` indicating if `fallbackToPlatform` routing is active.
- **Data Access Layer**: Provides raw MongoDB helper functions (`getAgencyById`, `getAgencyByDomain`) pulling exclusively from `getMasterDb()` since Agencies live outside tenant siloes.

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
You have completed `lib/models/agency.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- No downstream touchpoints are documented in this set.
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `lib/models/agency.ts` against this checklist:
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
This blueprint defines the master `AgencyDocument` data model determining the highest level of tenant architectural limits.

### Original Responsibilities
- **Hard Limits**: Tracks active consumption against quotas (`maxTenants`, `maxStorageMB`) under `AgencyLimits`.
- **Billing & Tiers**: Stores detailed subscription models within `AgencyPlanTier` containing granular feature flags and support SLA definitions.
- **Custom Domains**: Tracks proxy definitions under `AgencyDomainSettings` indicating if `fallbackToPlatform` routing is active.
- **Data Access Layer**: Provides raw MongoDB helper functions (`getAgencyById`, `getAgencyByDomain`) pulling exclusively from `getMasterDb()` since Agencies live outside tenant siloes.

### Exact Source Reference
```typescript
import { ObjectId } from 'mongodb';
import { getMasterDb } from '@/lib/db';

export interface AgencyLimits {
    maxTenants: number;
    maxBusinesses: number;
    maxStorageMB: number;
    activeTenants: number;
    activeBusinesses: number;
}

export interface AgencyIntegrations {
    mongodbUri?: string;
    awsAccessKeyId?: string;
    awsSecretAccessKey?: string;
    awsRegion?: string;
    awsBucketName?: string;
}

export interface AgencyPlanTier {
    key: string;
    name: string;
    badge: string;
    description: string;
    price: number;
    currency: string;
    billingCycle: 'monthly' | 'yearly' | 'custom';
    isPublished: boolean;
    status: 'draft' | 'active' | 'archived';
    modules: string[];
    plugins: string[];
    features: string[];
    limits: {
        maxUsers: number;
        maxProducts: number;
        storageGb: number;
        aiCreditsMonthly: number;
        maxPublishedPages: number;
    };
    support: {
        channel: 'email' | 'priority_email' | 'dedicated_manager';
        slaHours: number;
    };
}

export interface AgencyEcosystemSettings {
    version: number;
    isHubEcosystem: boolean;
    hubId: string;
    terminologyOverrides: Record<string, string>;
    whiteLabel: {
        brandName: string;
        shortName: string;
        logoUrl: string;
        compactLogoUrl: string;
        faviconUrl: string;
    };
    media: {
        libraryName: string;
        cloudName: string;
        rootPath: string;
        sharedPrefix: string;
        enablePopulateFromKalp: boolean;
        categories: string[];
    };
    planCatalog: AgencyPlanTier[];
    updatedAt: Date;
}

export interface AgencyDomainSettings {
    enabled: boolean;
    tenantSubdomainEnabled: boolean;
    status: 'draft' | 'active';
    fallbackToPlatform: boolean;
    verifiedAt?: Date | null;
    updatedAt?: Date;
}

export interface AgencyDocument {
    _id: ObjectId;
    name: string;
    ownerId: ObjectId;
    ownerUserId?: ObjectId;
    ownerEmail?: string;
    customDomain?: string;
    domainSettings?: AgencyDomainSettings;
    plan: 'Starter' | 'Pro' | 'Enterprise';
    limits: AgencyLimits;
    infraProfile?: {
        version: number;
        status: 'active' | 'draft' | 'failed';
        activatedAt?: Date;
        updatedAt?: Date;
        database?: Record<string, unknown>;
        storage?: Record<string, unknown>;
        ai?: Record<string, unknown>;
    };
    integrations?: AgencyIntegrations;
    ecosystem?: AgencyEcosystemSettings;
    createdAt: Date;
    updatedAt: Date;
}

export type CreateAgencyPayload = Omit<AgencyDocument, '_id' | 'createdAt' | 'updatedAt'>;

/**
 * Retrieves an Agency by its internal ID.
 */
export async function getAgencyById(id: string | ObjectId): Promise<AgencyDocument | null> {
    if (!id || (typeof id === 'string' && !ObjectId.isValid(id))) return null;
    const db = await getMasterDb();
    const agency = await db.collection<AgencyDocument>('agencies').findOne({ _id: new ObjectId(id) });
    return agency;
}

/**
 * Retrieves an Agency by its assigned custom domain (used by middleware proxy logic).
 */
export async function getAgencyByDomain(domain: string): Promise<AgencyDocument | null> {
    if (!domain) return null;
    const db = await getMasterDb();
    const agency = await db.collection<AgencyDocument>('agencies').findOne({ customDomain: domain });
    return agency;
}

/**
 * Creates a new Agency workspace.
 */
export async function createAgency(payload: CreateAgencyPayload): Promise<ObjectId> {
    const db = await getMasterDb();
    const doc: Omit<AgencyDocument, '_id'> = {
        ...payload,
        ownerId: new ObjectId(payload.ownerId),
        createdAt: new Date(),
        updatedAt: new Date(),
    };
    const result = await db.collection('agencies').insertOne(doc);
    return result.insertedId;
}
```
