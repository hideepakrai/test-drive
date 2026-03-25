import fs from "node:fs";
import path from "node:path";

const SOURCE_DIR = path.resolve(
  "/Users/apple/Desktop/WORK/GIT/kalpzero/ecommerce_docs/core_architecture",
);
const OUTPUT_DIR = path.resolve(
  "/Users/apple/Desktop/WORK/GIT/kalpzero/ecommerce_docs/core_architecture/kalpGo",
);

const PHASES = [
  {
    title: "Phase 01 - Platform Foundation and Security",
    objective:
      "Establish database connectivity, token primitives, role boundaries, and tenant-safe API guards before any higher-level feature work begins.",
    files: [
      "103_lib_db_ts.md",
      "115_lib_jwt_ts.md",
      "134_lib_role_scope_ts.md",
      "083_lib_api_auth_ts.md",
    ],
  },
  {
    title: "Phase 02 - Business Registry and Ecosystem Contracts",
    objective:
      "Define the registry, ecosystem plans, business templates, and vocabulary adaptation rules that shape the product for each business type.",
    files: [
      "099_lib_contracts_registry_ts.md",
      "081_lib_agency_ecosystem_ts.md",
      "090_lib_business_templates_ts.md",
      "087_lib_business_context_ts.md",
    ],
  },
  {
    title: "Phase 03 - Tenant Data Models and Domain Services",
    objective:
      "Implement the tenant-aware persistence layer, business models, product mutation logic, cart behavior, and runtime theming engine.",
    files: [
      "119_lib_models_agency_ts.md",
      "120_lib_models_navigation_ts.md",
      "122_lib_models_siteheader_ts.md",
      "121_lib_models_sitefooter_ts.md",
      "126_lib_product_service_ts.md",
      "128_lib_public_cart_ts.md",
      "141_lib_theme_runtime_ts.md",
    ],
  },
  {
    title: "Phase 04 - UI Shells and Session Boundaries",
    objective:
      "Build the authenticated and public application wrappers, navigation shell, auth providers, and client-side theme injector.",
    files: [
      "036_components_adminauthprovider_tsx.md",
      "040_components_customerauthprovider_tsx.md",
      "037_components_adminlayout_tsx.md",
      "064_components_themeinjector_tsx.md",
      "009_app__dashboard__layout_tsx.md",
      "014_app__public__layout_tsx.md",
    ],
  },
  {
    title: "Phase 05 - Feature Entry APIs",
    objective:
      "Expose the login and product APIs only after the underlying contracts, guards, and services are stable.",
    files: [
      "018_app_api_admin_auth_login_route_ts.md",
      "035_app_api_ecommerce_products_route_ts.md",
    ],
  },
];

const SMART_STREAMS = [
  {
    title: "Stream A - Trust Boundary",
    outcome:
      "Secure connectivity, session primitives, role governance, and tenant-safe request guards that the rest of the product can trust.",
    files: [
      "103_lib_db_ts.md",
      "115_lib_jwt_ts.md",
      "134_lib_role_scope_ts.md",
      "083_lib_api_auth_ts.md",
      "018_app_api_admin_auth_login_route_ts.md",
    ],
  },
  {
    title: "Stream B - Adaptive Business Engine",
    outcome:
      "A data-driven business model where industry templates, ecosystem policy, and vocabulary overrides can reshape the product without rewriting the app.",
    files: [
      "099_lib_contracts_registry_ts.md",
      "081_lib_agency_ecosystem_ts.md",
      "090_lib_business_templates_ts.md",
      "087_lib_business_context_ts.md",
    ],
  },
  {
    title: "Stream C - Tenant Data and Commerce Core",
    outcome:
      "Tenant-scoped persistence for agencies, navigations, headers, footers, products, and client storefront state.",
    files: [
      "119_lib_models_agency_ts.md",
      "120_lib_models_navigation_ts.md",
      "122_lib_models_siteheader_ts.md",
      "121_lib_models_sitefooter_ts.md",
      "126_lib_product_service_ts.md",
      "128_lib_public_cart_ts.md",
      "035_app_api_ecommerce_products_route_ts.md",
    ],
  },
  {
    title: "Stream D - Experience Runtime",
    outcome:
      "Operator and customer-facing shells that assemble the secure flows, dynamic navigation, and white-label runtime behavior into a usable interface.",
    files: [
      "141_lib_theme_runtime_ts.md",
      "064_components_themeinjector_tsx.md",
      "036_components_adminauthprovider_tsx.md",
      "040_components_customerauthprovider_tsx.md",
      "037_components_adminlayout_tsx.md",
      "009_app__dashboard__layout_tsx.md",
      "014_app__public__layout_tsx.md",
    ],
  },
];

const PHASE_BY_FILE = new Map();
PHASES.forEach((phase, phaseIndex) => {
  phase.files.forEach((fileName, fileIndex) => {
    PHASE_BY_FILE.set(fileName, {
      ...phase,
      index: phaseIndex + 1,
      order: fileIndex + 1,
    });
  });
});

function cleanText(value) {
  return value.replace(/\r\n/g, "\n").trim();
}

function parseDoc(fileName, raw) {
  const text = cleanText(raw);
  const sourcePath =
    text.match(/^# Source Blueprint:\s*(.+)$/m)?.[1]?.trim() || "";
  const absolutePath =
    text.match(/- \*\*Absolute Path\*\*:\s*`([^`]+)`/)?.[1]?.trim() || "";
  const moduleType =
    text.match(/- \*\*Module Type\*\*:\s*`([^`]+)`/)?.[1]?.trim() || "";

  const overviewChunk =
    text
      .split("## Exact Source Code")[0]
      ?.split("## Implementation Overview & Coding Logic")[1]
      ?.trim() || "";
  const summary = overviewChunk
    .split("**Core Responsibilities & State Architecture:**")[0]
    .trim();

  const responsibilityChunk =
    overviewChunk.split("**Core Responsibilities & State Architecture:**")[1] ||
    "";
  const responsibilities = responsibilityChunk
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => /^\d+\.\s+/.test(line));

  const codeChunk = text.split("## Exact Source Code")[1] || "";
  const codeMatch = codeChunk.match(/```([^\n]*)\n([\s\S]*?)```/);
  const codeLang = codeMatch?.[1]?.trim() || "";
  const code = codeMatch?.[2]?.trimEnd() || "";
  const importSpecifiers = Array.from(
    code.matchAll(/from\s+["']([^"']+)["']/g),
    (match) => match[1],
  );

  return {
    fileName,
    sourcePath,
    absolutePath,
    moduleType,
    summary,
    responsibilities,
    codeLang,
    code,
    importSpecifiers,
  };
}

function sourceAlias(sourcePath) {
  const withoutExt = sourcePath.replace(/\.[^.]+$/, "");
  return sourcePath.startsWith("app/") ? `@/${withoutExt}` : `@/${withoutExt}`;
}

function layerFor(doc) {
  if (doc.sourcePath.startsWith("app/api/")) return "API Entry Layer";
  if (doc.sourcePath.startsWith("app/")) return "Application Shell Layer";
  if (doc.sourcePath.startsWith("components/")) return "Client Component Layer";
  if (doc.sourcePath.startsWith("lib/models/")) return "Tenant Data Model Layer";
  if (doc.sourcePath.startsWith("lib/contracts/")) return "Registry Contract Layer";
  if (doc.sourcePath === "lib/db.ts") return "Infrastructure Layer";
  if (doc.sourcePath === "lib/jwt.ts") return "Security Primitive Layer";
  if (doc.sourcePath === "lib/api-auth.ts") return "Access Control Layer";
  if (doc.sourcePath === "lib/business-templates.ts") return "Business Template Layer";
  if (doc.sourcePath === "lib/business-context.ts") return "Business Vocabulary Layer";
  if (doc.sourcePath === "lib/agency-ecosystem.ts") return "Ecosystem Policy Layer";
  if (doc.sourcePath === "lib/product-service.ts") return "Domain Service Layer";
  if (doc.sourcePath === "lib/public-cart.ts") return "Client State Layer";
  if (doc.sourcePath === "lib/role-scope.ts") return "Role Governance Layer";
  if (doc.sourcePath === "lib/theme-runtime.ts") return "Runtime Theme Layer";
  return "Core Logic Layer";
}

function formatList(items, emptyLabel = "None inside the documented blueprint set.") {
  if (!items.length) return `- ${emptyLabel}`;
  return items.map((item) => `- ${item}`).join("\n");
}

function dedupe(items) {
  return Array.from(new Set(items));
}

function buildSmartIntent(doc) {
  const defaultIntent =
    "Use the source blueprint as an intent anchor, not as a verbatim implementation target. Preserve the product behavior and improve the engineering quality where needed.";

  if (doc.sourcePath === "app/api/admin/auth/login/route.ts") {
    return "Rebuild the admin login entrypoint so it preserves the documented session contract while isolating or replacing insecure mock-auth shortcuts with explicitly bounded development behavior.";
  }
  if (doc.sourcePath === "lib/db.ts") {
    return "Preserve the shared connection contract, but keep the infrastructure portable, observable, and safe for real runtime environments rather than copying platform-specific workarounds blindly.";
  }
  if (doc.sourcePath === "lib/api-auth.ts") {
    return "Treat this as the system trust gate: keep the authorization contract exact, but prefer clearer validation, typed return shapes, and explicit failure handling over loose legacy patterns.";
  }
  if (doc.sourcePath.includes("AuthProvider")) {
    return "Preserve the route-guard and session-context behavior, but simplify the implementation if possible so redirects, loading states, and role persistence remain understandable and stable.";
  }
  if (doc.sourcePath === "lib/business-context.ts") {
    return "Keep the adaptive vocabulary behavior, but structure the rules so the business-domain intelligence is easy to extend and does not leak inconsistent labels across the product.";
  }
  if (doc.sourcePath === "lib/business-templates.ts") {
    return "Treat this registry as a product-configuration engine, not a static dump. Preserve breadth, but keep the data model normalized enough that future business types can be added without code churn.";
  }
  if (doc.sourcePath === "lib/product-service.ts") {
    return "Keep the deterministic normalization and insertion flow, but harden validation and payload shaping so product creation remains predictable under real user input.";
  }
  if (doc.sourcePath === "lib/public-cart.ts") {
    return "Preserve tenant-isolated client cart behavior, but keep the runtime deterministic and resilient to malformed browser storage.";
  }
  if (doc.sourcePath === "lib/theme-runtime.ts") {
    return "Preserve the runtime theming engine, but keep DOM mutation tightly bounded and idempotent so design updates do not create hidden global breakage.";
  }
  return defaultIntent;
}

function buildImproveList(doc) {
  const generic = [
    "Stronger typing and clearer function boundaries than the raw snapshot.",
    "Explicit handling for edge cases, null paths, and malformed input.",
    "Implementation structure that makes future extension easier without widening the public contract.",
  ];

  if (doc.sourcePath.startsWith("app/api/")) {
    return dedupe([
      "Request parsing, validation, auth checks, and persistence separated into readable stages.",
      "Safer HTTP response handling and clearer failure messages.",
      doc.sourcePath === "app/api/admin/auth/login/route.ts"
        ? "Any mock or fallback credentials isolated behind explicit development-only behavior."
        : "Mutation paths gated by the right tenant and role checks.",
      ...generic,
    ]);
  }

  if (doc.sourcePath.startsWith("components/")) {
    return dedupe([
      "Simpler state transitions so routing and hydration remain predictable.",
      "Client-only effects guarded cleanly to avoid render-time surprises.",
      "Context shape and lifecycle logic made easier to reason about.",
      ...generic,
    ]);
  }

  if (doc.sourcePath.startsWith("lib/models/")) {
    return dedupe([
      "Defensive tenant or master DB scoping on every data access helper.",
      "Safer serialization boundaries for values returned to the app layer.",
      "Cleaner CRUD helper structure without changing the storage contract.",
      ...generic,
    ]);
  }

  if (doc.sourcePath === "lib/db.ts" || doc.sourcePath === "lib/jwt.ts" || doc.sourcePath === "lib/api-auth.ts") {
    return dedupe([
      "Production-safe environment handling and log hygiene.",
      "Clear low-level contracts with minimal surprise side effects.",
      "Security-sensitive behavior made easier to audit.",
      ...generic,
    ]);
  }

  if (doc.sourcePath === "lib/business-templates.ts" || doc.sourcePath === "lib/business-context.ts" || doc.sourcePath === "lib/agency-ecosystem.ts") {
    return dedupe([
      "More maintainable data normalization and lookup patterns.",
      "Rules and template catalogs structured for future vertical expansion.",
      "Clear separation between static configuration and runtime decision logic.",
      ...generic,
    ]);
  }

  if (doc.sourcePath === "lib/public-cart.ts" || doc.sourcePath === "lib/theme-runtime.ts") {
    return dedupe([
      "Browser guards and event handling that fail safely outside the happy path.",
      "Idempotent runtime behavior across repeated calls or multiple tabs.",
      "Smaller helper functions for normalization and side effects.",
      ...generic,
    ]);
  }

  return generic;
}

function buildAvoidList(doc) {
  const common = [
    "Do not blindly copy the source snapshot if a cleaner implementation can preserve the same contract.",
    "Do not widen the module into adjacent concerns just because the source file is large.",
    "Do not change exported names or external behavior unless a compatible correction is clearly required.",
  ];

  if (doc.sourcePath.startsWith("app/api/")) {
    return dedupe([
      "Do not ship loose or undocumented auth shortcuts as if they were production defaults.",
      "Do not perform mutation work before access checks finish.",
      ...common,
    ]);
  }

  if (doc.sourcePath.startsWith("components/")) {
    return dedupe([
      "Do not let route guards create redirect loops or hydration mismatches.",
      "Do not hide critical auth state inside opaque side effects.",
      ...common,
    ]);
  }

  if (doc.sourcePath.startsWith("lib/models/")) {
    return dedupe([
      "Do not mix master and tenant data scopes.",
      "Do not skip ObjectId validation or serialization cleanup.",
      ...common,
    ]);
  }

  if (doc.sourcePath === "lib/business-context.ts" || doc.sourcePath === "lib/business-templates.ts") {
    return dedupe([
      "Do not overfit the architecture to one industry or vocabulary.",
      "Do not bury business rules in ad hoc string checks without a clear normalization path.",
      ...common,
    ]);
  }

  if (doc.sourcePath === "lib/theme-runtime.ts" || doc.sourcePath === "lib/public-cart.ts") {
    return dedupe([
      "Do not mutate global browser state without making the operation repeat-safe.",
      "Do not assume window, document, or localStorage always exist.",
      ...common,
    ]);
  }

  return common;
}

function classifyChecklist(doc) {
  const shared = [
    "Export names and payload shapes match the blueprint snapshot.",
    "Error paths fail safely and do not leak cross-tenant state.",
    "The implementation stays aligned with the module's direct dependencies and downstream consumers.",
  ];

  if (doc.sourcePath.startsWith("app/api/")) {
    return [
      "Returns explicit success and failure HTTP responses with typed JSON payloads.",
      "Runs the required auth or tenant guard before mutating data.",
      "Keeps request parsing, validation, and persistence clearly separated.",
      ...shared,
    ];
  }

  if (doc.sourcePath.startsWith("components/")) {
    return [
      "Client-only side effects are wrapped in the correct React lifecycle boundary.",
      "State, context, and redirects do not create hydration or navigation loops.",
      "The component composes cleanly with the surrounding shell and imported utilities.",
      ...shared,
    ];
  }

  if (doc.sourcePath.startsWith("lib/models/")) {
    return [
      "Every read and write is scoped to the correct tenant or master database.",
      "ObjectId validation and null-return behavior are defensive and explicit.",
      "Helper functions preserve serialization safety for Next.js boundaries.",
      ...shared,
    ];
  }

  if (doc.sourcePath === "lib/db.ts" || doc.sourcePath === "lib/jwt.ts") {
    return [
      "Low-level helpers remain stateless except for intended singleton caching.",
      "Environment fallback behavior is explicit and production-safe.",
      "Consumers can rely on the exported functions without hidden side effects.",
      ...shared,
    ];
  }

  if (doc.sourcePath === "lib/public-cart.ts" || doc.sourcePath === "lib/theme-runtime.ts") {
    return [
      "Browser-only APIs are guarded so server execution does not break.",
      "Cross-tab or runtime side effects are deterministic and event-driven.",
      "State normalization is consistent across read, write, and recompute flows.",
      ...shared,
    ];
  }

  return [
    "The file expresses one clear responsibility inside the architecture flow.",
    "Inputs are normalized before any downstream branching occurs.",
    "The module stays composable and does not absorb unrelated concerns.",
    ...shared,
  ];
}

function deriveNotes(doc) {
  const notes = [];
  if (doc.sourcePath.includes("api-auth")) {
    notes.push("This file is the central tenant-boundary guard. Weakness here leaks access system-wide.");
  }
  if (doc.sourcePath.includes("db.ts")) {
    notes.push("Treat this as the root infrastructure contract for every tenant and master data call.");
  }
  if (doc.sourcePath.includes("product-service")) {
    notes.push("This service owns the most mutation-heavy normalization path in the set and should stay deterministic.");
  }
  if (doc.sourcePath.includes("AuthProvider")) {
    notes.push("This provider must prevent redirect loops while keeping session context accurate across route changes.");
  }
  if (doc.sourcePath.includes("business-context")) {
    notes.push("Vocabulary rewrites affect UX labels and route affordances, so naming drift becomes a product bug.");
  }
  if (doc.sourcePath.includes("theme-runtime")) {
    notes.push("Runtime theming is a global side-effect surface; small mistakes cascade across the entire UI.");
  }
  if (!notes.length) {
    notes.push("Keep the implementation narrow and aligned to the blueprint; this document is meant to accelerate code generation, not broaden scope.");
  }
  return notes;
}

function buildPrompt(doc, phase, upstreamDocs, downstreamDocs) {
  const dependencyLines = [
    ...upstreamDocs.map((item) => `${item.fileName} (${item.sourcePath})`),
    ...doc.importSpecifiers
      .filter((item) => !item.startsWith("@/") || !upstreamDocs.some((entry) => sourceAlias(entry.sourcePath) === item))
      .map((item) => `${item} (external or undocumented dependency)`),
  ];

  return `You are implementing \`${doc.sourcePath}\` for the KalpGo architecture.\n\nContext:\n- Phase: ${phase.title}\n- Layer: ${layerFor(doc)}\n- Module Type: ${doc.moduleType}\n- Purpose: ${doc.summary || "Implement the documented behavior exactly."}\n- Smart Intent: ${buildSmartIntent(doc)}\n\nInterpretation rule:\n- Treat the source blueprint as the behavior spec, not as code you must copy verbatim.\n- Keep the contract, improve the engineering quality.\n\nNon-negotiable behaviors:\n${doc.responsibilities.map((item) => `- ${item.replace(/^\d+\.\s+/, "")}`).join("\n") || "- Preserve the exact responsibility boundary described in the blueprint."}\n\nImprove deliberately:\n${formatList(buildImproveList(doc), "No explicit improvement notes.")}\n\nAvoid deliberately:\n${formatList(buildAvoidList(doc), "No explicit avoid notes.")}\n\nDependencies to respect:\n${formatList(dependencyLines, "No direct dependencies were captured from the blueprint code block.")}\n\nDownstream consumers to protect:\n${formatList(downstreamDocs.map((item) => `${item.fileName} (${item.sourcePath})`), "No downstream consumer is documented in this set.")}\n\nTask:\n1. Rebuild or refine the module so it is production-usable, typed, and readable.\n2. Preserve the exported API and naming implied by the blueprint snapshot unless a compatible correction is required.\n3. Improve weak legacy patterns where necessary without broadening scope.\n4. Keep tenant isolation, role boundaries, and runtime safety intact.\n5. Return the final implementation plus any tightly-coupled companion edits needed for the module to work.\n\nDone means:\n- The file compiles in its expected runtime boundary.\n- The contract matches the source blueprint intent.\n- Edge cases mentioned in the responsibilities are covered.\n- Known weak legacy shortcuts have been either hardened, isolated, or clearly flagged.\n- You provide a short verification summary after coding.`;
}

function buildIntegrationPrompt(doc, downstreamDocs) {
  return `You have completed \`${doc.sourcePath}\`.\n\nNow integrate it into the surrounding architecture with minimal surface area.\n- Verify imports, exported names, and payload shapes match the blueprint.\n- Confirm these likely downstream touchpoints remain compatible:\n${formatList(downstreamDocs.map((item) => `${item.fileName} (${item.sourcePath})`), "No downstream touchpoints are documented in this set.")}\n- If an assumption is required, choose the smallest assumption that preserves the documented behavior.\n- Avoid unrelated refactors; solve only the coupling required for this file to participate in the KalpGo flow.`;
}

function buildVerificationPrompt(doc) {
  return `Review the implementation of \`${doc.sourcePath}\` against this checklist:\n- Does it preserve the original blueprint purpose and exported surface?\n- Are tenant boundaries, auth boundaries, or client/server runtime boundaries handled safely?\n- Are error paths explicit, typed, and non-destructive?\n- Are state normalization and persistence rules deterministic?\n- What would fail first in production, and how should that be hardened without rewriting the module?`;
}

function buildDoc(doc, docsByAlias, consumersByFile) {
  const phase = PHASE_BY_FILE.get(doc.fileName) || {
    title: "Unassigned Phase",
    objective: "Review manually.",
    index: 0,
    order: 0,
  };

  const upstreamDocs = doc.importSpecifiers
    .map((specifier) => docsByAlias.get(specifier))
    .filter(Boolean);
  const downstreamDocs = consumersByFile.get(doc.fileName) || [];

  const checklist = classifyChecklist(doc);
  const notes = deriveNotes(doc);
  const smartIntent = buildSmartIntent(doc);
  const improveList = buildImproveList(doc);
  const avoidList = buildAvoidList(doc);

  return `# kalpGo Build Doc: ${doc.sourcePath}

## Purpose
${doc.summary || "Implement the blueprint exactly and keep the module boundary tight."}

## Placement
- **Source Blueprint File**: \`${doc.fileName}\`
- **Original Module Path**: \`${doc.sourcePath}\`
- **Original Absolute Path**: \`${doc.absolutePath}\`
- **Module Type**: \`${doc.moduleType}\`
- **Architecture Layer**: \`${layerFor(doc)}\`
- **Execution Phase**: \`${phase.title}\`

## Flow Fit
- **Phase Objective**: ${phase.objective}
- **Why This File Exists**: ${doc.summary || "It contributes a focused module contract inside the wider KalpGo system."}
- **Implementation Order In Phase**: ${phase.order}

## Smart Build Intent
${smartIntent}

## Keep / Improve / Avoid
### Keep
${doc.responsibilities.length
    ? doc.responsibilities.map((item) => `- ${item.replace(/^\d+\.\s+/, "")}`).join("\n")
    : "- Preserve the behavior implied by the overview and source snapshot."}

### Improve
${improveList.map((item) => `- ${item}`).join("\n")}

### Avoid
${avoidList.map((item) => `- ${item}`).join("\n")}

## Dependency Map
### Upstream Documents
${formatList(upstreamDocs.map((item) => `${item.fileName} -> ${item.sourcePath}`))}

### Raw Import Surface
${formatList(doc.importSpecifiers, "No explicit imports were captured from the blueprint code block.")}

### Downstream Documents
${formatList(downstreamDocs.map((item) => `${item.fileName} -> ${item.sourcePath}`))}

## Master Logic Notes
${notes.map((note) => `- ${note}`).join("\n")}

## AI Prompt Suite
### Implementation Prompt
\`\`\`text
${buildPrompt(doc, phase, upstreamDocs, downstreamDocs)}
\`\`\`

### Integration Prompt
\`\`\`text
${buildIntegrationPrompt(doc, downstreamDocs)}
\`\`\`

### Verification Prompt
\`\`\`text
${buildVerificationPrompt(doc)}
\`\`\`

## Acceptance Checklist
${checklist.map((item) => `- ${item}`).join("\n")}

## Blueprint Snapshot
### Original Overview
${doc.summary || "No overview text was parsed from the source blueprint."}

### Original Responsibilities
${doc.responsibilities.length
    ? doc.responsibilities.map((item) => `- ${item.replace(/^\d+\.\s+/, "")}`).join("\n")
    : "- No explicit responsibility list was parsed from the source blueprint."}

### Exact Source Reference
\`\`\`${doc.codeLang}
${doc.code}
\`\`\`
`;
}

function buildMasterDoc(docs) {
  const phaseSections = PHASES.map((phase) => {
    const lines = phase.files.map((fileName) => {
      const doc = docs.find((entry) => entry.fileName === fileName);
      if (!doc) return `- ${fileName}`;
      return `- \`${fileName}\` -> \`${doc.sourcePath}\`: ${doc.summary || "Implement according to the blueprint."}`;
    });
    return `## ${phase.title}
${phase.objective}

${lines.join("\n")}
`;
  }).join("\n");

  const manifest = docs
    .map(
      (doc) =>
        `- \`${doc.fileName}\` | \`${doc.sourcePath}\` | ${layerFor(doc)} | ${doc.summary || "Implement according to the source blueprint."}`,
    )
    .join("\n");

  const streamSections = SMART_STREAMS.map((stream) => {
    const streamLines = stream.files.map((fileName) => {
      const doc = docs.find((entry) => entry.fileName === fileName);
      if (!doc) return `- \`${fileName}\``;
      return `- \`${fileName}\` -> \`${doc.sourcePath}\`: ${doc.summary || "Implement according to the blueprint."}`;
    });
    return `## ${stream.title}
${stream.outcome}

${streamLines.join("\n")}
`;
  }).join("\n");

  const oneShotPrompt = `You are the implementation agent for KalpGo.\n\nRead the documentation set in \`ecommerce_docs/core_architecture/kalpGo\` and build the system in phase order.\n\nExecution rules:\n1. Start with \`000_kalpGo_master_logic.md\`, then read \`001_kalpGo_smart_plan.md\`.\n2. Implement the files in the documented phase sequence, but think in terms of capability streams, not blind file cloning.\n3. For each file, read its matching kalpGo doc and follow the Implementation Prompt, then the Integration Prompt, then the Verification Prompt.\n4. Treat the source blueprint as an intent spec, not a verbatim code target.\n5. Preserve tenant isolation, master-vs-tenant database boundaries, role scope rules, and runtime safety boundaries.\n6. Keep exported names, payload shapes, and route contracts aligned with the blueprint intent unless a compatible correction is clearly better.\n7. Harden or isolate weak legacy shortcuts instead of copying them straight into production code.\n8. Prefer narrow, production-usable code over speculative abstractions.\n9. After each phase, verify that downstream files can consume the completed contracts without rework.\n\nDelivery expectation:\n- Produce working code, minimal companion edits, and a short verification summary.\n- Flag only real blockers; otherwise continue until the documented phase is complete.`;

  return `# kalpGo Master Logic

## Purpose
kalpGo is the AI-operable documentation layer for the core architecture blueprints in this folder. Its job is to convert descriptive source snapshots into a build-ready execution system so an AI coding agent can start development with minimal extra interpretation.

## Intended Outcome
- One master orchestration document that explains the build order and the non-negotiable architectural logic.
- One enhanced build document for every source blueprint in \`core_architecture\`.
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
${phaseSections}

## Capability Streams
${streamSections}

## One-Text-Set Launch Prompt
Paste the block below into an AI coding workflow when you want it to begin implementation from this doc set.

\`\`\`text
${oneShotPrompt}
\`\`\`

## Usage Pattern
1. Read this master doc first.
2. Read \`001_kalpGo_smart_plan.md\` to understand the product intent and upgrade rules.
3. Open the per-file kalpGo doc that matches the module you want to build.
4. Use the Implementation Prompt to generate the file.
5. Use the Integration Prompt after wiring related imports or callers.
6. Use the Verification Prompt to harden the result before moving to the next phase.

## Document Manifest
${manifest}
`;
}

function buildSmartPlanDoc(docs) {
  const criticalModules = [
    "103_lib_db_ts.md",
    "083_lib_api_auth_ts.md",
    "018_app_api_admin_auth_login_route_ts.md",
    "126_lib_product_service_ts.md",
    "036_components_adminauthprovider_tsx.md",
    "064_components_themeinjector_tsx.md",
  ]
    .map((fileName) => docs.find((entry) => entry.fileName === fileName))
    .filter(Boolean)
    .map(
      (doc) =>
        `- \`${doc.fileName}\` -> \`${doc.sourcePath}\`: ${buildSmartIntent(doc)}`,
    )
    .join("\n");

  return `# kalpGo Smart Plan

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
${criticalModules}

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
`;
}

function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const fileNames = fs
    .readdirSync(SOURCE_DIR)
    .filter((name) => name.endsWith(".md"))
    .filter((name) => name !== "README.md")
    .filter((name) => !name.startsWith("000_"))
    .filter((name) => name !== "kalpGo")
    .filter((name) => !fs.statSync(path.join(SOURCE_DIR, name)).isDirectory())
    .sort();

  const docs = fileNames.map((fileName) =>
    parseDoc(fileName, fs.readFileSync(path.join(SOURCE_DIR, fileName), "utf8")),
  );

  const docsByAlias = new Map();
  docs.forEach((doc) => {
    docsByAlias.set(sourceAlias(doc.sourcePath), doc);
  });

  const consumersByFile = new Map();
  docs.forEach((doc) => {
    doc.importSpecifiers.forEach((specifier) => {
      const upstream = docsByAlias.get(specifier);
      if (!upstream) return;
      const consumers = consumersByFile.get(upstream.fileName) || [];
      consumers.push(doc);
      consumersByFile.set(upstream.fileName, consumers);
    });
  });

  const masterDoc = buildMasterDoc(docs);
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "000_kalpGo_master_logic.md"),
    `${masterDoc.trim()}\n`,
  );
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "001_kalpGo_smart_plan.md"),
    `${buildSmartPlanDoc(docs).trim()}\n`,
  );

  docs.forEach((doc) => {
    const rendered = buildDoc(doc, docsByAlias, consumersByFile);
    fs.writeFileSync(path.join(OUTPUT_DIR, doc.fileName), `${rendered.trim()}\n`);
  });
}

main();
