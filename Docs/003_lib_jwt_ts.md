# kalpGo Build Doc: lib/jwt.ts

## Purpose
This blueprint handles the cryptographic signing of the core authentication objects.

## Placement
- **Source Blueprint File**: `003_lib_jwt_ts.md`
- **Original Module Path**: `lib/jwt.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\lib\jwt.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `Security Primitive Layer`
- **Execution Phase**: `Phase 01 - Platform Foundation and Security`

## Flow Fit
- **Phase Objective**: Establish database connectivity, token primitives, role boundaries, and tenant-safe API guards before any higher-level feature work begins.
- **Why This File Exists**: This blueprint handles the cryptographic signing of the core authentication objects.
- **Implementation Order In Phase**: 2

## Smart Build Intent
Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

## Keep / Improve / Avoid
### Keep
- **Jose Library**: Utilizes the modern `jose` library over standard `jsonwebtoken` to ensure strict compatibility with Next.js Edge Runtimes.
- **Payload Definition**: The `JwtPayload` forces standard attributes (`userId`, `role`, `tenantKey`, `subscriptionLevel`) preventing fragmentation of authentication tokens across the suite.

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
- jose

### Downstream Documents
- 005_lib_api_auth_ts.md -> lib/api-auth.ts

## Master Logic Notes
- Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `lib/jwt.ts` for the KalpGo architecture.

Context:
- Phase: Phase 01 - Platform Foundation and Security
- Layer: Security Primitive Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint handles the cryptographic signing of the core authentication objects.
- Smart Intent: Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Jose Library**: Utilizes the modern `jose` library over standard `jsonwebtoken` to ensure strict compatibility with Next.js Edge Runtimes.
- **Payload Definition**: The `JwtPayload` forces standard attributes (`userId`, `role`, `tenantKey`, `subscriptionLevel`) preventing fragmentation of authentication tokens across the suite.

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
- jose (external or undocumented dependency)

Downstream consumers to protect:
- 005_lib_api_auth_ts.md (lib/api-auth.ts)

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
You have completed `lib/jwt.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- 005_lib_api_auth_ts.md (lib/api-auth.ts)
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `lib/jwt.ts` against this checklist:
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
This blueprint handles the cryptographic signing of the core authentication objects.

### Original Responsibilities
- **Jose Library**: Utilizes the modern `jose` library over standard `jsonwebtoken` to ensure strict compatibility with Next.js Edge Runtimes.
- **Payload Definition**: The `JwtPayload` forces standard attributes (`userId`, `role`, `tenantKey`, `subscriptionLevel`) preventing fragmentation of authentication tokens across the suite.

### Exact Source Reference
```typescript
import { SignJWT, jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'kalp-zero-default-secret-change-in-production');

export interface JwtPayload {
    userId: string;
    email: string;
    role: string;
    tenantKey: string;
    subscriptionLevel: string;
    agencyId?: string;
}

export async function signToken(payload: JwtPayload): Promise<string> {
    return new SignJWT(payload as any)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(JWT_SECRET);
}

export async function verifyToken(token: string): Promise<JwtPayload | null> {
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        return payload as unknown as JwtPayload;
    } catch {
        return null;
    }
}
```
