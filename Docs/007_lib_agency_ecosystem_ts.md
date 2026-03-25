# kalpGo Build Doc: lib/agency-ecosystem.ts

## Purpose
This blueprint validates the complex ecosystem and master-tenant structural limitations.

## Placement
- **Source Blueprint File**: `007_lib_agency_ecosystem_ts.md`
- **Original Module Path**: `lib/agency-ecosystem.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\lib\agency-ecosystem.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `Ecosystem Policy Layer`
- **Execution Phase**: `Phase 02 - Business Registry and Ecosystem Contracts`

## Flow Fit
- **Phase Objective**: Define the registry, ecosystem plans, business templates, and vocabulary adaptation rules that shape the product for each business type.
- **Why This File Exists**: This blueprint validates the complex ecosystem and master-tenant structural limitations.
- **Implementation Order In Phase**: 2

## Smart Build Intent
Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Keep / Improve / Avoid
### Keep
- **Plan Hierarchies**: Maps exact hard limits logic (`maxProducts`, `aiCreditsMonthly`) into standard tier brackets (`Basic`, `Pro`, `Enterprise`).
- **Token Locking**: Uses `AgencyPlanTier['tokenPolicy']` to execute programmatic paywalling, actively locking design attributes (`typography`, `appearance`) behind specific subscription arrays.
- **Whitelabel Synthesis**: Executes deep object normalizations transforming `whiteLabel` and `media` fallbacks to ensure un-configured agencies default seamlessly to root Kalp namespaces (Kalp Vistar/Kalp Megh).

### Improve
- More maintainable data normalization and lookup patterns.
- Rules and template catalogs structured for future vertical expansion.
- Clear separation between static configuration and runtime decision logic.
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
- @/lib/frontend-token-policy

### Downstream Documents
- None inside the documented blueprint set.

## Master Logic Notes
- Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `lib/agency-ecosystem.ts` for the KalpGo architecture.

Context:
- Phase: Phase 02 - Business Registry and Ecosystem Contracts
- Layer: Ecosystem Policy Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint validates the complex ecosystem and master-tenant structural limitations.
- Smart Intent: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Plan Hierarchies**: Maps exact hard limits logic (`maxProducts`, `aiCreditsMonthly`) into standard tier brackets (`Basic`, `Pro`, `Enterprise`).
- **Token Locking**: Uses `AgencyPlanTier['tokenPolicy']` to execute programmatic paywalling, actively locking design attributes (`typography`, `appearance`) behind specific subscription arrays.
- **Whitelabel Synthesis**: Executes deep object normalizations transforming `whiteLabel` and `media` fallbacks to ensure un-configured agencies default seamlessly to root Kalp namespaces (Kalp Vistar/Kalp Megh).

Improve deliberately:
- More maintainable data normalization and lookup patterns.
- Rules and template catalogs structured for future vertical expansion.
- Clear separation between static configuration and runtime decision logic.
- Stronger typing and clearer function boundaries than the raw snapshot.
- Explicit handling for edge cases, null paths, and malformed input.
- Implementation structure that makes future extension easier without widening the public contract.

Avoid deliberately:
- Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.
- Do not widen the module into adjacent concerns just because the source file is large.
- Do not change exported names or external behavior unless a compatible correction is clearly required.

Dependencies to respect:
- mongodb (external or undocumented dependency)
- @/lib/frontend-token-policy (external or undocumented dependency)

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
You have completed `lib/agency-ecosystem.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- No downstream touchpoints are documented in this set.
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `lib/agency-ecosystem.ts` against this checklist:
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
This blueprint validates the complex ecosystem and master-tenant structural limitations.

### Original Responsibilities
- **Plan Hierarchies**: Maps exact hard limits logic (`maxProducts`, `aiCreditsMonthly`) into standard tier brackets (`Basic`, `Pro`, `Enterprise`).
- **Token Locking**: Uses `AgencyPlanTier['tokenPolicy']` to execute programmatic paywalling, actively locking design attributes (`typography`, `appearance`) behind specific subscription arrays.
- **Whitelabel Synthesis**: Executes deep object normalizations transforming `whiteLabel` and `media` fallbacks to ensure un-configured agencies default seamlessly to root Kalp namespaces (Kalp Vistar/Kalp Megh).

### Exact Source Reference
```typescript
import { ObjectId } from 'mongodb';
import type { TokenFamily } from '@/lib/frontend-token-policy';

export type AgencyPlanBillingCycle = 'monthly' | 'yearly' | 'custom';
export type AgencyPlanStatus = 'draft' | 'active' | 'archived';

export interface AgencyPlanTier {
    key: string;
    name: string;
    badge: string;
    description: string;
    monthlyPrice: number;
    yearlyPrice: number;
    price: number; // Snapshot compatibility
    currency: string;
    billingCycle: AgencyPlanBillingCycle; // Snapshot compatibility
    isPublished: boolean;
    status: AgencyPlanStatus;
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
    tokenPolicy?: {
        lockFamilies: TokenFamily[];
        requiredDefaults: TokenFamily[];
        reasons: Partial<Record<TokenFamily, string>>;
    };
}

export interface AgencyWhiteLabelSettings {
    brandName: string;
    shortName: string;
    logoUrl: string;
    compactLogoUrl: string;
    faviconUrl: string;
}

export interface AgencyMediaSettings {
    libraryName: string;
    cloudName: string;
    rootPath: string;
    sharedPrefix: string;
    enablePopulateFromKalp: boolean;
    categories: string[];
}

export interface AgencyEcosystemSettings {
    version: number;
    isHubEcosystem: boolean;
    hubId: string;
    terminologyOverrides: Record<string, string>;
    whiteLabel: AgencyWhiteLabelSettings;
    media: AgencyMediaSettings;
    planCatalog: AgencyPlanTier[];
    updatedAt: Date;
}

function normalizeToken(value: string): string {
    return value
        .toLowerCase()
        .trim()
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function toNumber(value: unknown, fallback: number, min = 0): number {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.max(min, parsed);
}

function toStringArray(value: unknown): string[] {
    if (!Array.isArray(value)) return [];
    return Array.from(
        new Set(
            value
                .filter((item): item is string => typeof item === 'string')
                .map((item) => item.trim())
                .filter(Boolean)
        )
    );
}

function normalizePlanStatus(value: unknown): AgencyPlanStatus {
    if (value === 'active' || value === 'archived' || value === 'draft') return value;
    return 'active';
}

function normalizeBillingCycle(value: unknown): AgencyPlanBillingCycle {
    if (value === 'monthly' || value === 'yearly' || value === 'custom') return value;
    return 'monthly';
}

function normalizeTokenFamilyArray(value: unknown): TokenFamily[] {
    return toStringArray(value).filter(
        (item): item is TokenFamily => item === 'colors' || item === 'typography' || item === 'appearance'
    );
}

function normalizeTokenPolicy(value: unknown): AgencyPlanTier['tokenPolicy'] {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return undefined;
    }
    const raw = value as Record<string, unknown>;
    const lockFamilies = normalizeTokenFamilyArray(raw.lockFamilies);
    const requiredDefaults = normalizeTokenFamilyArray(raw.requiredDefaults);
    const reasonsRaw = raw.reasons && typeof raw.reasons === 'object' && !Array.isArray(raw.reasons)
        ? raw.reasons as Record<string, unknown>
        : {};
    const reasons = Object.fromEntries(
        Object.entries(reasonsRaw)
            .filter(([key, val]) =>
                (key === 'colors' || key === 'typography' || key === 'appearance')
                && typeof val === 'string'
                && val.trim().length > 0
            )
            .map(([key, val]) => [key, String(val).trim()])
    ) as Partial<Record<TokenFamily, string>>;
    if (lockFamilies.length === 0 && requiredDefaults.length === 0 && Object.keys(reasons).length === 0) {
        return undefined;
    }
    return {
        lockFamilies,
        requiredDefaults,
        reasons,
    };
}

function buildDefaultPlanCatalog(): AgencyPlanTier[] {
    return [
        {
            key: 'basic',
            name: 'Basic',
            badge: 'Starter',
            description: 'Fast launch plan for single storefront and core publishing.',
            monthlyPrice: 19,
            yearlyPrice: 190,
            price: 19,
            currency: 'USD',
            billingCycle: 'monthly',
            isPublished: true,
            status: 'active',
            modules: ['website', 'branding', 'products', 'ecommerce', 'marketing', 'media', 'kalpbodh', 'real_estate'],
            plugins: ['catalog_builder'],
            features: ['catalog_management', 'billing_management'],
            limits: {
                maxUsers: 3,
                maxProducts: 250,
                storageGb: 5,
                aiCreditsMonthly: 5000,
                maxPublishedPages: 25,
            },
            support: {
                channel: 'email',
                slaHours: 72,
            },
            tokenPolicy: {
                lockFamilies: ['typography', 'appearance'],
                requiredDefaults: ['typography'],
                reasons: {
                    typography: 'Typography controls are locked by Basic plan.',
                    appearance: 'Appearance controls are locked by Basic plan.',
                },
            },
        },
        {
            key: 'pro',
            name: 'Pro',
            badge: 'Growth',
            description: 'Advanced growth plan with richer content and proposal workflows.',
            monthlyPrice: 79,
            yearlyPrice: 790,
            price: 79,
            currency: 'USD',
            billingCycle: 'monthly',
            isPublished: true,
            status: 'active',
            modules: ['website', 'branding', 'products', 'ecommerce', 'marketing', 'media', 'blog', 'portfolio', 'invoicing', 'kalpbodh', 'real_estate'],
            plugins: ['catalog_builder', 'proposal_builder'],
            features: ['catalog_management', 'billing_management', 'kalpbodh_analysis_workspace', 'kalpbodh_strategy_workspace'],
            limits: {
                maxUsers: 12,
                maxProducts: 5000,
                storageGb: 40,
                aiCreditsMonthly: 35000,
                maxPublishedPages: 120,
            },
            support: {
                channel: 'priority_email',
                slaHours: 24,
            },
            tokenPolicy: {
                lockFamilies: ['appearance'],
                requiredDefaults: [],
                reasons: {
                    appearance: 'Advanced appearance controls are locked by Pro plan.',
                },
            },
        },
        {
            key: 'enterprise',
            name: 'Enterprise',
            badge: 'Scale',
            description: 'Scale-grade plan for multi-team operations with premium support.',
            monthlyPrice: 199,
            yearlyPrice: 1990,
            price: 199,
            currency: 'USD',
            billingCycle: 'monthly',
            isPublished: true,
            status: 'active',
            modules: ['website', 'branding', 'products', 'ecommerce', 'bookings', 'marketing', 'media', 'blog', 'portfolio', 'invoicing', 'source', 'kalpbodh', 'real_estate'],
            plugins: ['catalog_builder', 'proposal_builder', 'resume_builder', 'portfolio_builder'],
            features: ['catalog_management', 'billing_management', 'kalpbodh_analysis_workspace', 'kalpbodh_strategy_workspace', 'kalpbodh_artifact_memory'],
            limits: {
                maxUsers: 50,
                maxProducts: 100000,
                storageGb: 250,
                aiCreditsMonthly: 150000,
                maxPublishedPages: 999,
            },
            support: {
                channel: 'dedicated_manager',
                slaHours: 8,
            },
            tokenPolicy: {
                lockFamilies: [],
                requiredDefaults: [],
                reasons: {},
            },
        },
    ];
}

function normalizePlanTier(input: unknown, fallback: AgencyPlanTier): AgencyPlanTier {
    const raw = input && typeof input === 'object' && !Array.isArray(input)
        ? input as Record<string, unknown>
        : {};
    const key = typeof raw.key === 'string' && raw.key.trim() ? normalizeToken(raw.key) : fallback.key;
    const currency = typeof raw.currency === 'string' && raw.currency.trim() ? raw.currency.trim().toUpperCase() : fallback.currency;
    return {
        key,
        name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : fallback.name,
        badge: typeof raw.badge === 'string' && raw.badge.trim() ? raw.badge.trim() : fallback.badge,
        description: typeof raw.description === 'string' ? raw.description.trim() : fallback.description,
        monthlyPrice: toNumber(raw.monthlyPrice, fallback.monthlyPrice, 0),
        yearlyPrice: toNumber(raw.yearlyPrice, fallback.yearlyPrice, 0),
        price: toNumber(raw.price || raw.monthlyPrice, fallback.price || fallback.monthlyPrice, 0),
        currency,
        billingCycle: normalizeBillingCycle(raw.billingCycle || fallback.billingCycle || 'monthly'),
        isPublished: typeof raw.isPublished === 'boolean' ? raw.isPublished : fallback.isPublished,
        status: normalizePlanStatus(raw.status || fallback.status),
        modules: toStringArray(raw.modules).length > 0 ? toStringArray(raw.modules) : fallback.modules,
        plugins: toStringArray(raw.plugins).length > 0 ? toStringArray(raw.plugins) : fallback.plugins,
        features: toStringArray(raw.features),
        limits: {
            maxUsers: toNumber((raw.limits as Record<string, unknown> | undefined)?.maxUsers, fallback.limits.maxUsers, 1),
            maxProducts: toNumber((raw.limits as Record<string, unknown> | undefined)?.maxProducts, fallback.limits.maxProducts, 1),
            storageGb: toNumber((raw.limits as Record<string, unknown> | undefined)?.storageGb, fallback.limits.storageGb, 1),
            aiCreditsMonthly: toNumber((raw.limits as Record<string, unknown> | undefined)?.aiCreditsMonthly, fallback.limits.aiCreditsMonthly, 0),
            maxPublishedPages: toNumber((raw.limits as Record<string, unknown> | undefined)?.maxPublishedPages, fallback.limits.maxPublishedPages, 1),
        },
        support: {
            channel: (
                (raw.support as Record<string, unknown> | undefined)?.channel === 'priority_email'
                || (raw.support as Record<string, unknown> | undefined)?.channel === 'dedicated_manager'
                || (raw.support as Record<string, unknown> | undefined)?.channel === 'email'
            )
                ? (raw.support as Record<string, unknown>).channel as AgencyPlanTier['support']['channel']
                : fallback.support.channel,
            slaHours: toNumber((raw.support as Record<string, unknown> | undefined)?.slaHours, fallback.support.slaHours, 1),
        },
        tokenPolicy: normalizeTokenPolicy(raw.tokenPolicy) || fallback.tokenPolicy,
    };
}

export function getDefaultAgencyTerminology(): Record<string, string> {
    return {
        'nav.media': 'Kalp Vistar',
        'nav.library': 'Kalp Vistar',
        'global.library': 'Kalp Vistar',
        'nav.settings': 'Niyantran',
        'global.controlPanel': 'Niyantran',
        'global.cloud': 'Kalp Megh',
        'global.storage': 'Kalp Megh',
    };
}

export function resolveAgencyIdFromUnknown(value: unknown): string | null {
    if (!value) return null;
    const id = String(value);
    return ObjectId.isValid(id) ? id : null;
}

export function normalizeAgencyEcosystem(
    input: unknown,
    agencyName: string,
    agencyId?: string
): AgencyEcosystemSettings {
    const raw = input && typeof input === 'object' && !Array.isArray(input)
        ? input as Record<string, unknown>
        : {};
    const defaultPlans = buildDefaultPlanCatalog();
    const rawPlans = Array.isArray(raw.planCatalog) ? raw.planCatalog : [];
    const planCatalog = (rawPlans.length > 0 ? rawPlans : defaultPlans)
        .map((item, index) => normalizePlanTier(item, defaultPlans[index] || defaultPlans[defaultPlans.length - 1]))
        .filter((plan, index, array) => array.findIndex((candidate) => candidate.key === plan.key) === index);

    const defaultHubId = agencyId ? `hub_${agencyId.slice(-8)}` : normalizeToken(agencyName || 'agency');
    const terminologyOverrides = {
        ...getDefaultAgencyTerminology(),
        ...(raw.terminologyOverrides && typeof raw.terminologyOverrides === 'object'
            ? Object.fromEntries(
                Object.entries(raw.terminologyOverrides as Record<string, unknown>)
                    .filter(([key, value]) => typeof value === 'string' && key.trim())
                    .map(([key, value]) => [key.trim(), String(value).trim()])
            )
            : {}),
    };

    const whiteLabelRaw = raw.whiteLabel && typeof raw.whiteLabel === 'object'
        ? raw.whiteLabel as Record<string, unknown>
        : {};
    const shortNameFallback = agencyName.trim().split(/\s+/).slice(0, 2).join(' ');

    const mediaRaw = raw.media && typeof raw.media === 'object'
        ? raw.media as Record<string, unknown>
        : {};

    return {
        version: toNumber(raw.version, 1, 1),
        isHubEcosystem: raw.isHubEcosystem === true,
        hubId: typeof raw.hubId === 'string' && raw.hubId.trim() ? normalizeToken(raw.hubId) : defaultHubId,
        terminologyOverrides,
        whiteLabel: {
            brandName: typeof whiteLabelRaw.brandName === 'string' && whiteLabelRaw.brandName.trim()
                ? whiteLabelRaw.brandName.trim()
                : agencyName,
            shortName: typeof whiteLabelRaw.shortName === 'string' && whiteLabelRaw.shortName.trim()
                ? whiteLabelRaw.shortName.trim()
                : shortNameFallback || agencyName,
            logoUrl: typeof whiteLabelRaw.logoUrl === 'string' ? whiteLabelRaw.logoUrl.trim() : '',
            compactLogoUrl: typeof whiteLabelRaw.compactLogoUrl === 'string' ? whiteLabelRaw.compactLogoUrl.trim() : '',
            faviconUrl: typeof whiteLabelRaw.faviconUrl === 'string' ? whiteLabelRaw.faviconUrl.trim() : '',
        },
        media: {
            libraryName: typeof mediaRaw.libraryName === 'string' && mediaRaw.libraryName.trim()
                ? mediaRaw.libraryName.trim()
                : 'Kalp Vistar',
            cloudName: typeof mediaRaw.cloudName === 'string' && mediaRaw.cloudName.trim()
                ? mediaRaw.cloudName.trim()
                : 'Kalp Megh',
            rootPath: typeof mediaRaw.rootPath === 'string' && mediaRaw.rootPath.trim()
                ? mediaRaw.rootPath.trim()
                : `s3://kalp-megh-assets/${agencyId || normalizeToken(agencyName)}`,
            sharedPrefix: typeof mediaRaw.sharedPrefix === 'string' && mediaRaw.sharedPrefix.trim()
                ? mediaRaw.sharedPrefix.trim()
                : '/shared',
            enablePopulateFromKalp: mediaRaw.enablePopulateFromKalp !== false,
            categories: toStringArray(mediaRaw.categories).length > 0
                ? toStringArray(mediaRaw.categories)
                : ['logos', 'icons', 'backgrounds', 'banners', 'videos', 'templates'],
        },
        planCatalog,
        updatedAt: raw.updatedAt instanceof Date
            ? raw.updatedAt
            : (typeof raw.updatedAt === 'string' ? new Date(raw.updatedAt) : new Date()),
    };
}

export function resolveAgencyPlan(input: {
    ecosystem: AgencyEcosystemSettings;
    requestedPlanKey?: string;
}): AgencyPlanTier | null {
    const catalog = Array.isArray(input.ecosystem.planCatalog) ? input.ecosystem.planCatalog : [];
    if (catalog.length === 0) return null;
    const requestedKey = typeof input.requestedPlanKey === 'string' ? normalizeToken(input.requestedPlanKey) : '';
    if (requestedKey) {
        const explicit = catalog.find((plan) => normalizeToken(plan.key) === requestedKey);
        if (explicit) return explicit;
    }
    const firstPublished = catalog.find((plan) => plan.status !== 'archived' && plan.isPublished);
    if (firstPublished) return firstPublished;
    return catalog.find((plan) => plan.status !== 'archived') || catalog[0];
}

export function filterCapabilitiesByAgencyPlan(input: {
    modules: string[];
    plugins: string[];
    plan: AgencyPlanTier | null;
}): { modules: string[]; plugins: string[] } {
    if (!input.plan) {
        return {
            modules: toStringArray(input.modules),
            plugins: toStringArray(input.plugins),
        };
    }
    const allowedModules = new Set(toStringArray(input.plan.modules));
    const allowedPlugins = new Set(toStringArray(input.plan.plugins));

    const nextModules = toStringArray(input.modules).filter((module) => allowedModules.has(module));
    const nextPlugins = toStringArray(input.plugins).filter((plugin) => allowedPlugins.has(plugin));
    return {
        modules: nextModules.length > 0 ? nextModules : toStringArray(input.plan.modules),
        plugins: nextPlugins.length > 0 ? nextPlugins : toStringArray(input.plan.plugins),
    };
}
```
