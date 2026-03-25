# kalpGo Master Logic

## Purpose
kalpGo is the AI-operable documentation layer for the core architecture blueprints in this folder. Its job is to convert descriptive source snapshots into a build-ready execution system so an AI coding agent can start development with minimal extra interpretation.

## Intended Outcome
- One master orchestration document that explains the build order and the non-negotiable architectural logic.
- One enhanced build document for every source blueprint in `core_architecture`.
- A prompt-driven workflow where each file can be implemented, integrated, and verified with low ambiguity.

## Master Logic
- Build platform foundations before business modules.
- Enforce tenant isolation at the database, token, cookie, and API boundary layers.
- Keep master data and tenant data intentionally separate.
- Let business templates and vocabulary context shape UI semantics instead of hardcoding one industry model.
- Treat runtime theming and public cart state as client-side side effects that must remain deterministic and scoped.
- Build feature routes only after the underlying auth, service, and persistence contracts are stable.

## Smart Planning Rules
- Do not treat the source snapshot as sacred if it contains obvious shortcuts, duplication, or development-only behavior.
- Preserve behavior contracts first, then improve clarity, validation, and production safety.
- Prefer capability completeness over one-to-one structural mimicry.
- Keep abstractions narrow: simplify messy files, but do not redesign the whole system during one module build.
- Surface assumptions explicitly whenever the blueprint leaves room for interpretation.

## Development Flow
## Phase 01 - Platform Foundation and Security
Establish database connectivity, token primitives, role boundaries, and tenant-safe API guards before any higher-level feature work begins.

- `002_lib_db_ts.md` -> `lib/db.ts`: This blueprint establishes the root connection logic to MongoDB.
- `003_lib_jwt_ts.md` -> `lib/jwt.ts`: This blueprint handles the cryptographic signing of the core authentication objects.
- `004_lib_role_scope_ts.md` -> `lib/role-scope.ts`: This blueprint acts as the absolute dictionary for rank-based UI accessibility and scope routing.
- `005_lib_api_auth_ts.md` -> `lib/api-auth.ts`: This blueprint establishes the secure API middleware boundary for tenant isolation.

## Phase 02 - Business Registry and Ecosystem Contracts
Define the registry, ecosystem plans, business templates, and vocabulary adaptation rules that shape the product for each business type.

- `006_lib_contracts_registry_ts.md` -> `lib/contracts/registry.ts`: This blueprint defines the structural typing boundaries for the central `RegistrySnapshot`.
- `007_lib_agency_ecosystem_ts.md` -> `lib/agency-ecosystem.ts`: This blueprint validates the complex ecosystem and master-tenant structural limitations.
- `008_lib_business_templates_ts.md` -> `lib/business-templates.ts`: This blueprint acts as the primordial configuration map mapping real-world industries into application boundaries.
- `009_lib_business_context_ts.md` -> `lib/business-context.ts`: This blueprint implements a heuristic natural-language AI translator mapping UI terminology natively to the business domain.

## Phase 03 - Tenant Data Models and Domain Services
Implement the tenant-aware persistence layer, business models, product mutation logic, cart behavior, and runtime theming engine.

- `010_lib_models_agency_ts.md` -> `lib/models/agency.ts`: This blueprint defines the master `AgencyDocument` data model determining the highest level of tenant architectural limits.
- `011_lib_models_navigation_ts.md` -> `lib/models/navigation.ts`: This blueprint maps the dynamic menu configuration schema.
- `012_lib_models_siteheader_ts.md` -> `lib/models/siteHeader.ts`: This blueprint exposes the dynamic site-builder layout schema for Headers.
- `013_lib_models_sitefooter_ts.md` -> `lib/models/siteFooter.ts`: This blueprint mimics the header logic precisely but scoped exclusively to `templateType: "footer"`.
- `014_lib_product_service_ts.md` -> `lib/product-service.ts`: This blueprint isolates the core logic for translating frontend Product Studio drafts into MongoDB Documents.
- `015_lib_public_cart_ts.md` -> `lib/public-cart.ts`: This blueprint maps the strictly client-side e-commerce shopping cart.
- `016_lib_theme_runtime_ts.md` -> `lib/theme-runtime.ts`: This blueprint acts as the imperative visual engine driving white-label branding across the SaaS ecosystem without requiring compilation steps.

## Phase 04 - UI Shells and Session Boundaries
Build the authenticated and public application wrappers, navigation shell, auth providers, and client-side theme injector.

- `017_components_adminauthprovider_tsx.md` -> `components/AdminAuthProvider.tsx`: This blueprint constructs the React Context boundary wrapping all authenticated Dashboard routes.
- `018_components_customerauthprovider_tsx.md` -> `components/CustomerAuthProvider.tsx`: This blueprint is a structural clone of the Admin Auth Provider but bound exclusively to public customer interfaces.
- `019_components_adminlayout_tsx.md` -> `components/AdminLayout.tsx`: This blueprint renders the responsive unified dashboard navigation shell.
- `020_components_themeinjector_tsx.md` -> `components/ThemeInjector.tsx`: This blueprint acts as a headless interceptor component resolving dynamic styling context on the client edge.
- `021_app__dashboard__layout_tsx.md` -> `app/(dashboard)/layout.tsx`: This blueprint establishes the primary security perimeter and layout context for the tenant administrative suite.
- `022_app__public__layout_tsx.md` -> `app/(public)/layout.tsx`: This blueprint establishes the root wrapper for public-facing storefront and business pages.

## Phase 05 - Feature Entry APIs
Expose the login and product APIs only after the underlying contracts, guards, and services are stable.

- `023_app_api_admin_auth_login_route_ts.md` -> `app/api/admin/auth/login/route.ts`: This blueprint establishes the session cookie payload for simulated administrative logins.
- `024_app_api_ecommerce_products_route_ts.md` -> `app/api/ecommerce/products/route.ts`: This blueprint governs the primary API interface for the unified catalog system.


## Capability Streams
## Stream A - Trust Boundary
Secure connectivity, session primitives, role governance, and tenant-safe request guards that the rest of the product can trust.

- `002_lib_db_ts.md` -> `lib/db.ts`: This blueprint establishes the root connection logic to MongoDB.
- `003_lib_jwt_ts.md` -> `lib/jwt.ts`: This blueprint handles the cryptographic signing of the core authentication objects.
- `004_lib_role_scope_ts.md` -> `lib/role-scope.ts`: This blueprint acts as the absolute dictionary for rank-based UI accessibility and scope routing.
- `005_lib_api_auth_ts.md` -> `lib/api-auth.ts`: This blueprint establishes the secure API middleware boundary for tenant isolation.
- `023_app_api_admin_auth_login_route_ts.md` -> `app/api/admin/auth/login/route.ts`: This blueprint establishes the session cookie payload for simulated administrative logins.

## Stream B - Adaptive Business Engine
A data-driven business model where industry templates, ecosystem policy, and vocabulary overrides can reshape the product without rewriting the app.

- `006_lib_contracts_registry_ts.md` -> `lib/contracts/registry.ts`: This blueprint defines the structural typing boundaries for the central `RegistrySnapshot`.
- `007_lib_agency_ecosystem_ts.md` -> `lib/agency-ecosystem.ts`: This blueprint validates the complex ecosystem and master-tenant structural limitations.
- `008_lib_business_templates_ts.md` -> `lib/business-templates.ts`: This blueprint acts as the primordial configuration map mapping real-world industries into application boundaries.
- `009_lib_business_context_ts.md` -> `lib/business-context.ts`: This blueprint implements a heuristic natural-language AI translator mapping UI terminology natively to the business domain.

## Stream C - Tenant Data and Commerce Core
Tenant-scoped persistence for agencies, navigations, headers, footers, products, and client storefront state.

- `010_lib_models_agency_ts.md` -> `lib/models/agency.ts`: This blueprint defines the master `AgencyDocument` data model determining the highest level of tenant architectural limits.
- `011_lib_models_navigation_ts.md` -> `lib/models/navigation.ts`: This blueprint maps the dynamic menu configuration schema.
- `012_lib_models_siteheader_ts.md` -> `lib/models/siteHeader.ts`: This blueprint exposes the dynamic site-builder layout schema for Headers.
- `013_lib_models_sitefooter_ts.md` -> `lib/models/siteFooter.ts`: This blueprint mimics the header logic precisely but scoped exclusively to `templateType: "footer"`.
- `014_lib_product_service_ts.md` -> `lib/product-service.ts`: This blueprint isolates the core logic for translating frontend Product Studio drafts into MongoDB Documents.
- `015_lib_public_cart_ts.md` -> `lib/public-cart.ts`: This blueprint maps the strictly client-side e-commerce shopping cart.
- `024_app_api_ecommerce_products_route_ts.md` -> `app/api/ecommerce/products/route.ts`: This blueprint governs the primary API interface for the unified catalog system.

## Stream D - Experience Runtime
Operator and customer-facing shells that assemble the secure flows, dynamic navigation, and white-label runtime behavior into a usable interface.

- `016_lib_theme_runtime_ts.md` -> `lib/theme-runtime.ts`: This blueprint acts as the imperative visual engine driving white-label branding across the SaaS ecosystem without requiring compilation steps.
- `020_components_themeinjector_tsx.md` -> `components/ThemeInjector.tsx`: This blueprint acts as a headless interceptor component resolving dynamic styling context on the client edge.
- `017_components_adminauthprovider_tsx.md` -> `components/AdminAuthProvider.tsx`: This blueprint constructs the React Context boundary wrapping all authenticated Dashboard routes.
- `018_components_customerauthprovider_tsx.md` -> `components/CustomerAuthProvider.tsx`: This blueprint is a structural clone of the Admin Auth Provider but bound exclusively to public customer interfaces.
- `019_components_adminlayout_tsx.md` -> `components/AdminLayout.tsx`: This blueprint renders the responsive unified dashboard navigation shell.
- `021_app__dashboard__layout_tsx.md` -> `app/(dashboard)/layout.tsx`: This blueprint establishes the primary security perimeter and layout context for the tenant administrative suite.
- `022_app__public__layout_tsx.md` -> `app/(public)/layout.tsx`: This blueprint establishes the root wrapper for public-facing storefront and business pages.


## One-Text-Set Launch Prompt
Paste the block below into an AI coding workflow when you want it to begin implementation from this doc set.

```text
You are the implementation agent for KalpGo.

Read the documentation set in `ecommerce_docs/core_architecture/kalpGo` and build the system in phase order.

Execution rules:
1. Start with `000_kalpGo_master_logic.md`, then read `001_kalpGo_smart_plan.md`.
2. Implement the files in the documented phase sequence, but think in terms of capability streams, not blind file cloning.
3. For each file, read its matching kalpGo doc and follow the Implementation Prompt, then the Integration Prompt, then the Verification Prompt.
4. Treat the source blueprint as an intent spec, not a verbatim code target.
5. Preserve tenant isolation, master-vs-tenant database boundaries, role scope rules, and runtime safety boundaries.
6. Keep exported names, payload shapes, and route contracts aligned with the blueprint intent unless a compatible correction is clearly better.
7. Harden or isolate weak legacy shortcuts instead of copying them straight into production code.
8. Prefer narrow, production-usable code over speculative abstractions.
9. After each phase, verify that downstream files can consume the completed contracts without rework.

Delivery expectation:
- Produce working code, minimal companion edits, and a short verification summary.
- Flag only real blockers; otherwise continue until the documented phase is complete.
```

## Usage Pattern
1. Read this master doc first.
2. Read `001_kalpGo_smart_plan.md` to understand the product intent and upgrade rules.
3. Open the per-file kalpGo doc that matches the module you want to build.
4. Use the Implementation Prompt to generate the file.
5. Use the Integration Prompt after wiring related imports or callers.
6. Use the Verification Prompt to harden the result before moving to the next phase.

## Document Manifest
- `021_app__dashboard__layout_tsx.md` | `app/(dashboard)/layout.tsx` | Application Shell Layer | This blueprint establishes the primary security perimeter and layout context for the tenant administrative suite.
- `022_app__public__layout_tsx.md` | `app/(public)/layout.tsx` | Application Shell Layer | This blueprint establishes the root wrapper for public-facing storefront and business pages.
- `023_app_api_admin_auth_login_route_ts.md` | `app/api/admin/auth/login/route.ts` | API Entry Layer | This blueprint establishes the session cookie payload for simulated administrative logins.
- `024_app_api_ecommerce_products_route_ts.md` | `app/api/ecommerce/products/route.ts` | API Entry Layer | This blueprint governs the primary API interface for the unified catalog system.
- `017_components_adminauthprovider_tsx.md` | `components/AdminAuthProvider.tsx` | Client Component Layer | This blueprint constructs the React Context boundary wrapping all authenticated Dashboard routes.
- `019_components_adminlayout_tsx.md` | `components/AdminLayout.tsx` | Client Component Layer | This blueprint renders the responsive unified dashboard navigation shell.
- `018_components_customerauthprovider_tsx.md` | `components/CustomerAuthProvider.tsx` | Client Component Layer | This blueprint is a structural clone of the Admin Auth Provider but bound exclusively to public customer interfaces.
- `020_components_themeinjector_tsx.md` | `components/ThemeInjector.tsx` | Client Component Layer | This blueprint acts as a headless interceptor component resolving dynamic styling context on the client edge.
- `007_lib_agency_ecosystem_ts.md` | `lib/agency-ecosystem.ts` | Ecosystem Policy Layer | This blueprint validates the complex ecosystem and master-tenant structural limitations.
- `005_lib_api_auth_ts.md` | `lib/api-auth.ts` | Access Control Layer | This blueprint establishes the secure API middleware boundary for tenant isolation.
- `009_lib_business_context_ts.md` | `lib/business-context.ts` | Business Vocabulary Layer | This blueprint implements a heuristic natural-language AI translator mapping UI terminology natively to the business domain.
- `008_lib_business_templates_ts.md` | `lib/business-templates.ts` | Business Template Layer | This blueprint acts as the primordial configuration map mapping real-world industries into application boundaries.
- `006_lib_contracts_registry_ts.md` | `lib/contracts/registry.ts` | Registry Contract Layer | This blueprint defines the structural typing boundaries for the central `RegistrySnapshot`.
- `002_lib_db_ts.md` | `lib/db.ts` | Infrastructure Layer | This blueprint establishes the root connection logic to MongoDB.
- `003_lib_jwt_ts.md` | `lib/jwt.ts` | Security Primitive Layer | This blueprint handles the cryptographic signing of the core authentication objects.
- `010_lib_models_agency_ts.md` | `lib/models/agency.ts` | Tenant Data Model Layer | This blueprint defines the master `AgencyDocument` data model determining the highest level of tenant architectural limits.
- `011_lib_models_navigation_ts.md` | `lib/models/navigation.ts` | Tenant Data Model Layer | This blueprint maps the dynamic menu configuration schema.
- `013_lib_models_sitefooter_ts.md` | `lib/models/siteFooter.ts` | Tenant Data Model Layer | This blueprint mimics the header logic precisely but scoped exclusively to `templateType: "footer"`.
- `012_lib_models_siteheader_ts.md` | `lib/models/siteHeader.ts` | Tenant Data Model Layer | This blueprint exposes the dynamic site-builder layout schema for Headers.
- `014_lib_product_service_ts.md` | `lib/product-service.ts` | Domain Service Layer | This blueprint isolates the core logic for translating frontend Product Studio drafts into MongoDB Documents.
- `015_lib_public_cart_ts.md` | `lib/public-cart.ts` | Client State Layer | This blueprint maps the strictly client-side e-commerce shopping cart.
- `004_lib_role_scope_ts.md` | `lib/role-scope.ts` | Role Governance Layer | This blueprint acts as the absolute dictionary for rank-based UI accessibility and scope routing.
- `016_lib_theme_runtime_ts.md` | `lib/theme-runtime.ts` | Runtime Theme Layer | This blueprint acts as the imperative visual engine driving white-label branding across the SaaS ecosystem without requiring compilation steps.
