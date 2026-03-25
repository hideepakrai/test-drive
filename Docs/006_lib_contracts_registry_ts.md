# kalpGo Build Doc: lib/contracts/registry.ts

## Purpose
This blueprint defines the structural typing boundaries for the central `RegistrySnapshot`.

## Placement
- **Source Blueprint File**: `006_lib_contracts_registry_ts.md`
- **Original Module Path**: `lib/contracts/registry.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\lib\contracts\registry.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `Registry Contract Layer`
- **Execution Phase**: `Phase 02 - Business Registry and Ecosystem Contracts`

## Flow Fit
- **Phase Objective**: Define the registry, ecosystem plans, business templates, and vocabulary adaptation rules that shape the product for each business type.
- **Why This File Exists**: This blueprint defines the structural typing boundaries for the central `RegistrySnapshot`.
- **Implementation Order In Phase**: 1

## Smart Build Intent
Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Keep / Improve / Avoid
### Keep
- **State Preservation**: The `RegistrySnapshot` acts as a master context object tracking `activePresetId`, custom `vocabularyProfile`, and all initialized `plugins/modules`.
- **Abstract Contracts**: Standardizes the shape of how extensions insert endpoints into the dashboard (`ModuleRouteAffordance`) guaranteeing unified parsing by the Layout system.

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
- None inside the documented blueprint set.

## Master Logic Notes
- Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `lib/contracts/registry.ts` for the KalpGo architecture.

Context:
- Phase: Phase 02 - Business Registry and Ecosystem Contracts
- Layer: Registry Contract Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint defines the structural typing boundaries for the central `RegistrySnapshot`.
- Smart Intent: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **State Preservation**: The `RegistrySnapshot` acts as a master context object tracking `activePresetId`, custom `vocabularyProfile`, and all initialized `plugins/modules`.
- **Abstract Contracts**: Standardizes the shape of how extensions insert endpoints into the dashboard (`ModuleRouteAffordance`) guaranteeing unified parsing by the Layout system.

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
You have completed `lib/contracts/registry.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- No downstream touchpoints are documented in this set.
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `lib/contracts/registry.ts` against this checklist:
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
This blueprint defines the structural typing boundaries for the central `RegistrySnapshot`.

### Original Responsibilities
- **State Preservation**: The `RegistrySnapshot` acts as a master context object tracking `activePresetId`, custom `vocabularyProfile`, and all initialized `plugins/modules`.
- **Abstract Contracts**: Standardizes the shape of how extensions insert endpoints into the dashboard (`ModuleRouteAffordance`) guaranteeing unified parsing by the Layout system.

### Exact Source Reference
```typescript
export interface NavEntrySpec {
    id: string;
    label: string;
    path: string;
    icon?: string;
    parentId?: string;
    order?: number;
    requiredPermissionId?: string;
    businessContexts?: string[];
}

export interface RegistrySnapshot {
    timestamp: number;
    activePresetId: string;
    activeThemeId?: string;
    navigation: NavEntrySpec[];
    navigationOverrides?: Record<string, Partial<NavEntrySpec>>;
    activeBusinessContexts?: string[];
    enabledPlugins?: string[];
    vocabularyProfile?: any;
    modules: Record<string, import('./module').ModuleContract>;
    aliases: Record<string, string>;
    routes: any[];
    permissions: Record<string, { description: string; moduleId: string }>;
    themes: Record<string, any>;
    presets: Record<string, any>;
    // Runtime extension fields
    moduleRouteIndex?: ModuleRouteAffordance[];
    enabledModules?: string[];
    activeTenantKey?: string;
    featureDefinitions?: any[];
    optionDefinitions?: any[];
    pluginDefinitions?: any[];
    enabledFeatures?: string[];
    enabledOptions?: string[];
}

export interface ThemeSpec {
    id: string;
    name: string;
    // Add more fields as discovered
}

export interface PresetSpec {
    id: string;
    name: string;
    enabledModuleKeys: string[];
    themeId: string;
}

export interface RouteSpec {
    path: string;
    component?: string;
}

export interface ModuleRouteAffordance {
    moduleKey: string;
    path: string;
}
```
