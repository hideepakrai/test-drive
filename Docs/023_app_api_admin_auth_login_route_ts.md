# kalpGo Build Doc: app/api/admin/auth/login/route.ts

## Purpose
This blueprint establishes the session cookie payload for simulated administrative logins.

## Placement
- **Source Blueprint File**: `023_app_api_admin_auth_login_route_ts.md`
- **Original Module Path**: `app/api/admin/auth/login/route.ts`
- **Original Absolute Path**: `d:\projects\kalpzero\ecommerce-standalone\src\app\api\admin\auth\login\route.ts`
- **Module Type**: `TypeScript Logic / API`
- **Architecture Layer**: `API Entry Layer`
- **Execution Phase**: `Phase 05 - Feature Entry APIs`

## Flow Fit
- **Phase Objective**: Expose the login and product APIs only after the underlying contracts, guards, and services are stable.
- **Why This File Exists**: This blueprint establishes the session cookie payload for simulated administrative logins.
- **Implementation Order In Phase**: 1

## Smart Build Intent
Rebuild the admin login entrypoint so it preserves the documented session contract while isolating or replacing insecure mock-auth shortcuts with explicitly bounded development behavior.

## Keep / Improve / Avoid
### Keep
- **Master Auth Loop**: Rejects DB isolation querying `getMasterDb().collection('users')` treating administration as a globally scoped ecosystem login.
- **Developer Mock Strategy**: Purposely short-circuits validation natively supporting local `password === 'admin'` configurations to enable rapid prototyping without seeding robust crypto stacks.
- **Payload Construction**: Dispatches an HTTP-only stateless `kalp_admin_session` cookie setting standard `req.headers` extraction expectations system-wide.

### Improve
- Request parsing, validation, auth checks, and persistence separated into readable stages.
- Safer HTTP response handling and clearer failure messages.
- Any mock or fallback credentials isolated behind explicit development-only behavior.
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
- 002_lib_db_ts.md -> lib/db.ts

### Raw Import Surface
- next/server
- @/lib/db
- next/headers

### Downstream Documents
- None inside the documented blueprint set.

## Master Logic Notes
- Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.

## AI Prompt Suite
### Implementation Prompt
```text
You are implementing `app/api/admin/auth/login/route.ts` for the KalpGo architecture.

Context:
- Phase: Phase 05 - Feature Entry APIs
- Layer: API Entry Layer
- Module Type: TypeScript Logic / API
- Purpose: This blueprint establishes the session cookie payload for simulated administrative logins.
- Smart Intent: Rebuild the admin login entrypoint so it preserves the documented session contract while isolating or replacing insecure mock-auth shortcuts with explicitly bounded development behavior.

Interpretation rule:
- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.
- Keep the contract, improve the engineering quality.

Non-negotiable behaviors:
- **Master Auth Loop**: Rejects DB isolation querying `getMasterDb().collection('users')` treating administration as a globally scoped ecosystem login.
- **Developer Mock Strategy**: Purposely short-circuits validation natively supporting local `password === 'admin'` configurations to enable rapid prototyping without seeding robust crypto stacks.
- **Payload Construction**: Dispatches an HTTP-only stateless `kalp_admin_session` cookie setting standard `req.headers` extraction expectations system-wide.

Improve deliberately:
- Request parsing, validation, auth checks, and persistence separated into readable stages.
- Safer HTTP response handling and clearer failure messages.
- Any mock or fallback credentials isolated behind explicit development-only behavior.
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
- 002_lib_db_ts.md (lib/db.ts)
- next/server (external or undocumented dependency)
- next/headers (external or undocumented dependency)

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
You have completed `app/api/admin/auth/login/route.ts`.

Now integrate it into the surrounding architecture with minimal surface area.
- Verify imports, exported names, and payload shapes match the blueprint.
- Confirm these likely downstream touchpoints remain compatible:
- No downstream touchpoints are documented in this set.
- If an assumption is required, choose the smallest assumption that preserves the documented behavior.
- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.
```

### Verification Prompt
```text
Review the implementation of `app/api/admin/auth/login/route.ts` against this checklist:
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
This blueprint establishes the session cookie payload for simulated administrative logins.

### Original Responsibilities
- **Master Auth Loop**: Rejects DB isolation querying `getMasterDb().collection('users')` treating administration as a globally scoped ecosystem login.
- **Developer Mock Strategy**: Purposely short-circuits validation natively supporting local `password === 'admin'` configurations to enable rapid prototyping without seeding robust crypto stacks.
- **Payload Construction**: Dispatches an HTTP-only stateless `kalp_admin_session` cookie setting standard `req.headers` extraction expectations system-wide.

### Exact Source Reference
```typescript
import { NextRequest, NextResponse } from "next/server";
import { getMasterDb } from "@/lib/db";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    const db = await getMasterDb();

    // Find user by email in masterDb (case-insensitive)
    const admin = await db.collection("users").findOne({
      email: { $regex: new RegExp(`^${email}$`, "i") },
    });

    console.log(
      `[AdminLogin] Attempt for ${email}. Found in DB:`,
      admin ? "Yes" : "No",
    );

    // Check password:
    // 1. Check against DB password if user exists
    // 2. Fallback to mock passwords if user not found OR if dev/mocking is prioritized
    const isDbMatch = admin && admin.password === password;
    const isMockMatch = password === "admin" || password === "11111111";

    if (!isDbMatch && !isMockMatch) {
      console.log(`[AdminLogin] Authentication FAILED for ${email}`);
      return NextResponse.json(
        { error: "Invalid admin credentials" },
        { status: 401 },
      );
    }

    console.log(`[AdminLogin] Authentication SUCCESS for ${email}`);

    // Set secure mock admin session cookie
    const cookieStore = await cookies();
    cookieStore.set("kalp_admin_session", email, { path: "/", httpOnly: true });

    return NextResponse.json({
      authenticated: true,
      user: {
        email,
        role: admin?.role || "tenant_admin",
        name: admin?.name || "Admin User",
      },
    });
  } catch (e) {
    return NextResponse.json(
      { error: "Authentication failed" },
      { status: 500 },
    );
  }
}
```
