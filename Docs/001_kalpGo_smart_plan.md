# kalpGo Smart Plan

## What We Actually Need
We do not need a blind rewrite of legacy-looking source snapshots. We need a build-ready architecture pack that helps an AI generate a cleaner, safer, and still-compatible implementation of the KalpZero commerce foundation.

## Core Product Understanding
- This system is a multi-tenant business operating layer, not just an eCommerce storefront.
- Security and tenant isolation are the first-order constraints.
- Business templates and vocabulary overrides are strategic differentiators because they let one product adapt to multiple industries.
- Admin and public experiences are separate shells that share core business logic but must not leak identity or scope.
- The docs should help an AI move from architecture to working code with fewer guesses and fewer unsafe shortcuts.

## Decision Rules For AI Generation
- Preserve the business outcome even if the implementation shape improves.
- Use the source code snapshot to infer required contracts, not to justify legacy duplication.
- If the blueprint contains insecure or obviously dev-only behavior, isolate it behind an explicit development rule or replace it with a safer compatible path.
- Prefer typed helpers, smaller functions, and explicit validation to monolithic procedural code.
- Keep the platform adaptable across industries; avoid hardcoding one vertical into shared infrastructure.

## What Good Output Looks Like
- The generated code is production-usable, not just blueprint-looking.
- Module boundaries remain narrow and composable.
- Shared contracts remain stable so downstream modules do not need avoidable rewrites.
- The AI can pick up one doc and know what to keep, what to improve, and what to avoid.

## Highest-Leverage Modules
- `002_lib_db_ts.md` -> `lib/db.ts`: Preserve the shared connection contract, but keep the infrastructure portable, observable, and safe for real runtime environments rather than copying platform-specific workarounds blindly.
- `005_lib_api_auth_ts.md` -> `lib/api-auth.ts`: Treat this as the system trust gate: keep the authorization contract exact, but prefer clearer validation, typed return shapes, and explicit failure handling over loose legacy patterns.
- `023_app_api_admin_auth_login_route_ts.md` -> `app/api/admin/auth/login/route.ts`: Rebuild the admin login entrypoint so it preserves the documented session contract while isolating or replacing insecure mock-auth shortcuts with explicitly bounded development behavior.
- `014_lib_product_service_ts.md` -> `lib/product-service.ts`: Keep the deterministic normalization and insertion flow, but harden validation and payload shaping so product creation remains predictable under real user input.
- `017_components_adminauthprovider_tsx.md` -> `components/AdminAuthProvider.tsx`: Preserve the route-guard and session-context behavior, but simplify the implementation if possible so redirects, loading states, and role persistence remain understandable and stable.
- `020_components_themeinjector_tsx.md` -> `components/ThemeInjector.tsx`: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Practical Execution Lens
- Build the trust boundary first.
- Then build the adaptive business engine.
- Then lock in tenant data and commerce behavior.
- Then assemble the admin/public runtime around those contracts.
- Only after that should feature routes be treated as complete.

## Prompting Standard
Every per-file kalpGo doc should push the AI to answer three questions before coding:
1. What must remain true from the source blueprint?
2. What should be improved instead of copied?
3. What mistakes would recreate legacy debt or unsafe behavior?
