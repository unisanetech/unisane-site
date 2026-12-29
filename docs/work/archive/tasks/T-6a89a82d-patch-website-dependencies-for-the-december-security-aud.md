---
title: "Task: Patch website dependencies for the December security audit"
status: complete
owner: "site-security"
id: T-6a89a82d
scope: "workspace"
role: task
lifecycle: historical
authority: canonical
provenance: accepted
view: exception
risk: high-impact
proofSubject: task-closure
proofBaseline: baseline-86448b2d4628f972
lastUpdated: 2026-12-29
---

# Task: Patch website dependencies for the December security audit

## Changelog

- `2026-12-29`: Synchronized Task state `complete` from Skopos.

## Goal

Patch website dependencies for the December security audit

## Acceptance

- Resolve all website critical and high records in the December audit, including development and optional chains
- Preserve the existing site routes, assets and metadata checks with a frozen install, production build and independent cold checkout

## Non-Goals

- No deployment, preview restart, product changes or security policy change

## Constraints

- None declared.

## Admission And Workflow

- Workflow: `strict`
- Selected risk/detail: `high-impact` / `detailed`
- Recommended risk/detail: `high-impact` / `detailed`
- Selection source: `automatic`
- Reason: The goal contains high-impact signal: security.

## Owned Paths

- `apps/web/next-env.d.ts`
- `apps/web/package.json`
- `docs/00-start-here.md`
- `docs/findings/F-20261230-site-dependency-updates.md`
- `docs/reference/generated/repository-public-history-safety-checkpoint-receipt.json`
- `docs/reference/generated/site-local-readiness-baseline.json`
- `package.json`
- `pnpm-lock.yaml`

## Ownership Expansions

- `2026-12-29T22:25:07.185Z` by `site-security`: `apps/web/next-env.d.ts` — Next 16.5.3 generated a new production declaration during the first build. Tracking its exact output keeps the cold checkout clean without changing the checks.
- `2026-12-29T22:28:47.660Z` by `site-security`: `docs/reference/generated/repository-public-history-safety-checkpoint-receipt.json` — Required history check found stale source binding after the inventory lifecycle and view labels changed in 67b2149. Refresh the existing 2e7c369 historical checkpoint with the unmodified checker and confirm only binding hashes change.

## Steps

- [x] **Record Task risk and detail before editing** (implementation, complete) — Confirm whether Task risk is light, standard, or high-impact. Keep the active Task current, use a Plan only for multi-Task direction, add a Decision for durable choices, and add or update a Finding for structural gaps.
- [x] **Review the current pattern in unisane-site** (implementation, complete) — Use the compact references to confirm the current scope, command surface, and docs entrypoints before editing code.
- [x] **Implement the smallest scoped change** (implementation, complete) — Carry out "Patch website dependencies for the December security audit" inside the resolved scope before widening impact to adjacent areas.
- [x] **Sync docs and instruction surfaces if touched** (docs, complete) — Keep docs, instruction mirrors, and generated project knowledge aligned with the implementation.
- [x] **Build the Site application** (action, complete) — Required by Guard quality.build.
- [x] **Lint Site source** (action, complete) — Required by Guard quality.lint.
- [x] **Test Site behavior** (action, complete) — Required by Guard quality.test.
- [x] **Typecheck Site source** (action, complete) — Required by Guard quality.typecheck.
- [x] **Verify standalone repository boundary and Git integrity** (action, complete) — Required by Guard repository.boundary.
- [x] **Verify cold checkout, frozen install, and CI command parity** (action, complete) — Required by Guard repository.cold-checkout.
- [x] **Scan complete reachable history safety** (action, complete) — Required by Guard repository.history-safety.
- [x] **Verify Site asset, font, and network inventory** (action, complete) — Required by Guard site.asset-inventory.
- [x] **Verify local Site routes, semantics, SEO, and baselines** (action, complete) — Required by Guard site.local-readiness.
- [x] **Verify Site source-safety behavior** (action, complete) — Required by Guard site.source-safety.

## Actions And Guards

- Action `quality.build`: Required by Guard quality.build.
- Action `quality.lint`: Required by Guard quality.lint.
- Action `quality.test`: Required by Guard quality.test.
- Action `quality.typecheck`: Required by Guard quality.typecheck.
- Action `repository.boundary`: Required by Guard repository.boundary.
- Action `repository.cold-checkout`: Required by Guard repository.cold-checkout.
- Action `repository.history-safety`: Required by Guard repository.history-safety.
- Action `site.asset-inventory`: Required by Guard site.asset-inventory.
- Action `site.local-readiness`: Required by Guard site.local-readiness.
- Action `site.source-safety`: Required by Guard site.source-safety.
- Guard `quality.build`
- Guard `quality.lint`
- Guard `quality.test`
- Guard `quality.typecheck`
- Guard `repository.boundary`
- Guard `repository.cold-checkout`
- Guard `repository.history-safety`
- Guard `site.asset-inventory`
- Guard `site.local-readiness`
- Guard `site.source-safety`

## Evidence And Readiness

- Resolve all website critical and high records in the December audit, including development and optional chains (closure, agent-observation)
- Preserve the existing site routes, assets and metadata checks with a frozen install, production build and independent cold checkout (closure, agent-observation)
- Guard quality.build: Site source and package changes require build Evidence (closure, source-bound-action)
- Guard quality.lint: Site source and package changes require lint Evidence (closure, source-bound-action)
- Guard quality.test: Site source and package changes require test Evidence (closure, source-bound-action)
- Guard quality.typecheck: Site source and package changes require typecheck Evidence (closure, source-bound-action)
- Guard repository.boundary: Repository-shape changes require boundary and integrity Evidence (closure, source-bound-action)
- Guard repository.cold-checkout: Repository and CI foundation changes require cold-checkout Evidence (closure, source-bound-action)
- Guard repository.history-safety: Provenance and extraction changes require complete-history Evidence (closure, source-bound-action)
- Guard site.asset-inventory: Site asset and reference changes require inventory Evidence (closure, source-bound-action)
- Guard site.local-readiness: Site route and readiness changes require local readiness Evidence (closure, source-bound-action)
- Guard site.source-safety: Behavioral Site changes require source-safety Evidence (closure, source-bound-action)

## Memory Obligations

- [complete] standard: High-impact work must review and synchronize the existing standard Memory for Scope workspace. (target: `docs/standards/01-standalone-repository-boundary.md`); resolution: reviewed-no-change

## Portable Task State

This machine-readable block is the durable source used to rebuild local Skopos state.

<!-- skopos:task-state:start -->
```json
{
  "schemaVersion": 1,
  "id": "T-6a89a82d",
  "type": "task",
  "status": "durable",
  "generatedAt": "2026-12-29T22:13:31.950Z",
  "updatedAt": "2026-12-29T22:38:05.183Z",
  "planIds": [],
  "childTasks": [],
  "state": "complete",
  "detail": "detailed",
  "title": "Patch website dependencies for the December security audit",
  "goal": "Patch website dependencies for the December security audit",
  "scope": {
    "query": "workspace",
    "matchedBy": "id",
    "scope": {
      "id": "workspace",
      "kind": "workspace",
      "title": "unisane-site",
      "path": ".",
      "aliases": [
        "root"
      ],
      "summary": "unisane-site (public-site).",
      "confidence": "high",
      "ancestorIds": [],
      "profile": "public-site",
      "memoryRoot": "docs",
      "codeRoots": [
        "."
      ],
      "dependsOn": [],
      "owners": [
        "site-maintainers"
      ]
    }
  },
  "contract": {
    "acceptanceCriteria": [
      "Resolve all website critical and high records in the December audit, including development and optional chains",
      "Preserve the existing site routes, assets and metadata checks with a frozen install, production build and independent cold checkout"
    ],
    "nonGoals": [
      "No deployment, preview restart, product changes or security policy change"
    ],
    "constraints": []
  },
  "risk": "high-impact",
  "admission": {
    "recommendedRisk": "high-impact",
    "recommendedDetail": "detailed",
    "selectedRisk": "high-impact",
    "selectedDetail": "detailed",
    "selectionSource": "automatic",
    "workflow": "strict",
    "reasons": [
      "The goal contains high-impact signal: security."
    ],
    "signals": {
      "goalSignals": [
        "security"
      ],
      "ownedPathCount": 6,
      "affectedScopeIds": [
        "workspace"
      ],
      "impactCategories": [
        "docs",
        "workspace-file"
      ],
      "proofSubjectKind": "task-closure"
    }
  },
  "proofSubject": {
    "kind": "task-closure",
    "baselineId": "baseline-86448b2d4628f972"
  },
  "priority": 0,
  "dependencyTaskIds": [],
  "steps": [
    {
      "id": "step-record-task-risk",
      "kind": "implementation",
      "title": "Record Task risk and detail before editing",
      "detail": "Confirm whether Task risk is light, standard, or high-impact. Keep the active Task current, use a Plan only for multi-Task direction, add a Decision for durable choices, and add or update a Finding for structural gaps.",
      "status": "complete"
    },
    {
      "id": "step-review-current-pattern",
      "kind": "implementation",
      "title": "Review the current pattern in unisane-site",
      "detail": "Use the compact references to confirm the current scope, command surface, and docs entrypoints before editing code.",
      "status": "complete"
    },
    {
      "id": "step-implement-scoped-change",
      "kind": "implementation",
      "title": "Implement the smallest scoped change",
      "detail": "Carry out \"Patch website dependencies for the December security audit\" inside the resolved scope before widening impact to adjacent areas.",
      "status": "complete"
    },
    {
      "id": "step-sync-knowledge",
      "kind": "docs",
      "title": "Sync docs and instruction surfaces if touched",
      "detail": "Keep docs, instruction mirrors, and generated project knowledge aligned with the implementation.",
      "status": "complete"
    },
    {
      "id": "action-quality.build",
      "kind": "action",
      "title": "Build the Site application",
      "detail": "Required by Guard quality.build.",
      "status": "complete"
    },
    {
      "id": "action-quality.lint",
      "kind": "action",
      "title": "Lint Site source",
      "detail": "Required by Guard quality.lint.",
      "status": "complete"
    },
    {
      "id": "action-quality.test",
      "kind": "action",
      "title": "Test Site behavior",
      "detail": "Required by Guard quality.test.",
      "status": "complete"
    },
    {
      "id": "action-quality.typecheck",
      "kind": "action",
      "title": "Typecheck Site source",
      "detail": "Required by Guard quality.typecheck.",
      "status": "complete"
    },
    {
      "id": "action-repository.boundary",
      "kind": "action",
      "title": "Verify standalone repository boundary and Git integrity",
      "detail": "Required by Guard repository.boundary.",
      "status": "complete"
    },
    {
      "id": "action-repository.cold-checkout",
      "kind": "action",
      "title": "Verify cold checkout, frozen install, and CI command parity",
      "detail": "Required by Guard repository.cold-checkout.",
      "status": "complete"
    },
    {
      "id": "action-repository.history-safety",
      "kind": "action",
      "title": "Scan complete reachable history safety",
      "detail": "Required by Guard repository.history-safety.",
      "status": "complete"
    },
    {
      "id": "action-site.asset-inventory",
      "kind": "action",
      "title": "Verify Site asset, font, and network inventory",
      "detail": "Required by Guard site.asset-inventory.",
      "status": "complete"
    },
    {
      "id": "action-site.local-readiness",
      "kind": "action",
      "title": "Verify local Site routes, semantics, SEO, and baselines",
      "detail": "Required by Guard site.local-readiness.",
      "status": "complete"
    },
    {
      "id": "action-site.source-safety",
      "kind": "action",
      "title": "Verify Site source-safety behavior",
      "detail": "Required by Guard site.source-safety.",
      "status": "complete"
    }
  ],
  "selectedActions": [
    {
      "id": "quality.build",
      "title": "Build the Site application",
      "category": "quality-check",
      "safety": "mutating",
      "sourcePath": "tools/skopos/actions/quality-build.yaml",
      "reason": "Required by Guard quality.build.",
      "matchedPaths": [
        "apps/web/next-env.d.ts",
        "apps/web/package.json",
        "package.json",
        "pnpm-lock.yaml"
      ],
      "outputPaths": [
        "apps/web/.next"
      ],
      "requiresApproval": true
    },
    {
      "id": "quality.lint",
      "title": "Lint Site source",
      "category": "quality-check",
      "safety": "read-only",
      "sourcePath": "tools/skopos/actions/quality-lint.yaml",
      "reason": "Required by Guard quality.lint.",
      "matchedPaths": [
        "apps/web/next-env.d.ts",
        "apps/web/package.json",
        "package.json",
        "pnpm-lock.yaml"
      ],
      "outputPaths": [],
      "requiresApproval": false
    },
    {
      "id": "quality.test",
      "title": "Test Site behavior",
      "category": "quality-check",
      "safety": "mutating",
      "sourcePath": "tools/skopos/actions/quality-test.yaml",
      "reason": "Required by Guard quality.test.",
      "matchedPaths": [
        "apps/web/next-env.d.ts",
        "apps/web/package.json",
        "package.json",
        "pnpm-lock.yaml"
      ],
      "outputPaths": [
        "apps/web/.next"
      ],
      "requiresApproval": true
    },
    {
      "id": "quality.typecheck",
      "title": "Typecheck Site source",
      "category": "quality-check",
      "safety": "read-only",
      "sourcePath": "tools/skopos/actions/quality-typecheck.yaml",
      "reason": "Required by Guard quality.typecheck.",
      "matchedPaths": [
        "apps/web/next-env.d.ts",
        "apps/web/package.json",
        "package.json",
        "pnpm-lock.yaml"
      ],
      "outputPaths": [],
      "requiresApproval": false
    },
    {
      "id": "repository.boundary",
      "title": "Verify standalone repository boundary and Git integrity",
      "category": "quality-check",
      "safety": "read-only",
      "sourcePath": "tools/skopos/actions/repository-boundary.yaml",
      "reason": "Required by Guard repository.boundary.",
      "matchedPaths": [
        "docs/reference/generated/repository-public-history-safety-checkpoint-receipt.json",
        "package.json",
        "pnpm-lock.yaml"
      ],
      "outputPaths": [],
      "requiresApproval": false
    },
    {
      "id": "repository.cold-checkout",
      "title": "Verify cold checkout, frozen install, and CI command parity",
      "category": "quality-check",
      "safety": "read-only",
      "sourcePath": "tools/skopos/actions/repository-cold-checkout.yaml",
      "reason": "Required by Guard repository.cold-checkout.",
      "matchedPaths": [
        "package.json",
        "pnpm-lock.yaml"
      ],
      "outputPaths": [],
      "requiresApproval": false
    },
    {
      "id": "repository.history-safety",
      "title": "Scan complete reachable history safety",
      "category": "quality-check",
      "safety": "read-only",
      "sourcePath": "tools/skopos/actions/repository-history-safety.yaml",
      "reason": "Required by Guard repository.history-safety.",
      "matchedPaths": [
        "docs/00-start-here.md",
        "docs/reference/generated/repository-public-history-safety-checkpoint-receipt.json",
        "package.json"
      ],
      "outputPaths": [],
      "requiresApproval": false
    },
    {
      "id": "site.asset-inventory",
      "title": "Verify Site asset, font, and network inventory",
      "category": "quality-check",
      "safety": "read-only",
      "sourcePath": "tools/skopos/actions/site-asset-inventory.yaml",
      "reason": "Required by Guard site.asset-inventory.",
      "matchedPaths": [
        "apps/web/next-env.d.ts",
        "apps/web/package.json",
        "docs/00-start-here.md",
        "package.json"
      ],
      "outputPaths": [],
      "requiresApproval": false
    },
    {
      "id": "site.local-readiness",
      "title": "Verify local Site routes, semantics, SEO, and baselines",
      "category": "quality-check",
      "safety": "mutating",
      "sourcePath": "tools/skopos/actions/site-local-readiness.yaml",
      "reason": "Required by Guard site.local-readiness.",
      "matchedPaths": [
        "apps/web/package.json",
        "docs/reference/generated/site-local-readiness-baseline.json",
        "package.json"
      ],
      "outputPaths": [
        "apps/web/.next"
      ],
      "requiresApproval": true
    },
    {
      "id": "site.source-safety",
      "title": "Verify Site source-safety behavior",
      "category": "quality-check",
      "safety": "read-only",
      "sourcePath": "tools/skopos/actions/site-source-safety.yaml",
      "reason": "Required by Guard site.source-safety.",
      "matchedPaths": [
        "apps/web/next-env.d.ts",
        "apps/web/package.json",
        "package.json",
        "pnpm-lock.yaml"
      ],
      "outputPaths": [],
      "requiresApproval": false
    }
  ],
  "selectedGuardIds": [
    "quality.build",
    "quality.lint",
    "quality.test",
    "quality.typecheck",
    "repository.boundary",
    "repository.cold-checkout",
    "repository.history-safety",
    "site.asset-inventory",
    "site.local-readiness",
    "site.source-safety"
  ],
  "evidenceRequirements": [
    {
      "id": "acceptance-1",
      "acceptanceCriterion": "Resolve all website critical and high records in the December audit, including development and optional chains",
      "phase": "closure",
      "actionIds": [],
      "guardIds": [],
      "evidence": "agent-observation"
    },
    {
      "id": "acceptance-2",
      "acceptanceCriterion": "Preserve the existing site routes, assets and metadata checks with a frozen install, production build and independent cold checkout",
      "phase": "closure",
      "actionIds": [],
      "guardIds": [],
      "evidence": "agent-observation"
    },
    {
      "id": "guard-quality.build",
      "acceptanceCriterion": "Guard quality.build: Site source and package changes require build Evidence",
      "phase": "closure",
      "actionIds": [
        "quality.build"
      ],
      "guardIds": [
        "quality.build"
      ],
      "evidence": "source-bound-action"
    },
    {
      "id": "guard-quality.lint",
      "acceptanceCriterion": "Guard quality.lint: Site source and package changes require lint Evidence",
      "phase": "closure",
      "actionIds": [
        "quality.lint"
      ],
      "guardIds": [
        "quality.lint"
      ],
      "evidence": "source-bound-action"
    },
    {
      "id": "guard-quality.test",
      "acceptanceCriterion": "Guard quality.test: Site source and package changes require test Evidence",
      "phase": "closure",
      "actionIds": [
        "quality.test"
      ],
      "guardIds": [
        "quality.test"
      ],
      "evidence": "source-bound-action"
    },
    {
      "id": "guard-quality.typecheck",
      "acceptanceCriterion": "Guard quality.typecheck: Site source and package changes require typecheck Evidence",
      "phase": "closure",
      "actionIds": [
        "quality.typecheck"
      ],
      "guardIds": [
        "quality.typecheck"
      ],
      "evidence": "source-bound-action"
    },
    {
      "id": "guard-repository.boundary",
      "acceptanceCriterion": "Guard repository.boundary: Repository-shape changes require boundary and integrity Evidence",
      "phase": "closure",
      "actionIds": [
        "repository.boundary"
      ],
      "guardIds": [
        "repository.boundary"
      ],
      "evidence": "source-bound-action"
    },
    {
      "id": "guard-repository.cold-checkout",
      "acceptanceCriterion": "Guard repository.cold-checkout: Repository and CI foundation changes require cold-checkout Evidence",
      "phase": "closure",
      "actionIds": [
        "repository.cold-checkout"
      ],
      "guardIds": [
        "repository.cold-checkout"
      ],
      "evidence": "source-bound-action"
    },
    {
      "id": "guard-repository.history-safety",
      "acceptanceCriterion": "Guard repository.history-safety: Provenance and extraction changes require complete-history Evidence",
      "phase": "closure",
      "actionIds": [
        "repository.history-safety"
      ],
      "guardIds": [
        "repository.history-safety"
      ],
      "evidence": "source-bound-action"
    },
    {
      "id": "guard-site.asset-inventory",
      "acceptanceCriterion": "Guard site.asset-inventory: Site asset and reference changes require inventory Evidence",
      "phase": "closure",
      "actionIds": [
        "site.asset-inventory"
      ],
      "guardIds": [
        "site.asset-inventory"
      ],
      "evidence": "source-bound-action"
    },
    {
      "id": "guard-site.local-readiness",
      "acceptanceCriterion": "Guard site.local-readiness: Site route and readiness changes require local readiness Evidence",
      "phase": "closure",
      "actionIds": [
        "site.local-readiness"
      ],
      "guardIds": [
        "site.local-readiness"
      ],
      "evidence": "source-bound-action"
    },
    {
      "id": "guard-site.source-safety",
      "acceptanceCriterion": "Guard site.source-safety: Behavioral Site changes require source-safety Evidence",
      "phase": "closure",
      "actionIds": [
        "site.source-safety"
      ],
      "guardIds": [
        "site.source-safety"
      ],
      "evidence": "source-bound-action"
    }
  ],
  "memoryObligations": [
    {
      "id": "memory-standard-256f48d512",
      "role": "standard",
      "reason": "High-impact work must review and synchronize the existing standard Memory for Scope workspace.",
      "status": "complete",
      "targetPath": "docs/standards/01-standalone-repository-boundary.md",
      "resolution": "reviewed-no-change",
      "resolutionReason": "The dependency update retains registry packages, one standalone application, immutable installs and the existing verification commands. The standalone boundary still applies unchanged.",
      "resolvedAt": "2026-12-29T22:14:10.561Z",
      "resolvedByActorId": "site-security"
    }
  ],
  "questions": [],
  "recommendations": [
    {
      "id": "run-quality.build",
      "title": "Build the Site application",
      "summary": "Required by Guard quality.build.",
      "priority": "medium",
      "actionKind": "run-action",
      "actionId": "quality.build",
      "blocking": false,
      "status": "complete"
    },
    {
      "id": "run-quality.lint",
      "title": "Lint Site source",
      "summary": "Required by Guard quality.lint.",
      "priority": "medium",
      "actionKind": "run-action",
      "actionId": "quality.lint",
      "blocking": false,
      "status": "complete"
    },
    {
      "id": "run-quality.test",
      "title": "Test Site behavior",
      "summary": "Required by Guard quality.test.",
      "priority": "medium",
      "actionKind": "run-action",
      "actionId": "quality.test",
      "blocking": false,
      "status": "complete"
    },
    {
      "id": "run-quality.typecheck",
      "title": "Typecheck Site source",
      "summary": "Required by Guard quality.typecheck.",
      "priority": "medium",
      "actionKind": "run-action",
      "actionId": "quality.typecheck",
      "blocking": false,
      "status": "complete"
    },
    {
      "id": "run-repository.boundary",
      "title": "Verify standalone repository boundary and Git integrity",
      "summary": "Required by Guard repository.boundary.",
      "priority": "medium",
      "actionKind": "run-action",
      "actionId": "repository.boundary",
      "blocking": false,
      "status": "complete"
    },
    {
      "id": "run-repository.cold-checkout",
      "title": "Verify cold checkout, frozen install, and CI command parity",
      "summary": "Required by Guard repository.cold-checkout.",
      "priority": "medium",
      "actionKind": "run-action",
      "actionId": "repository.cold-checkout",
      "blocking": false,
      "status": "complete"
    },
    {
      "id": "run-repository.history-safety",
      "title": "Scan complete reachable history safety",
      "summary": "Required by Guard repository.history-safety.",
      "priority": "medium",
      "actionKind": "run-action",
      "actionId": "repository.history-safety",
      "blocking": false,
      "status": "complete"
    },
    {
      "id": "run-site.asset-inventory",
      "title": "Verify Site asset, font, and network inventory",
      "summary": "Required by Guard site.asset-inventory.",
      "priority": "medium",
      "actionKind": "run-action",
      "actionId": "site.asset-inventory",
      "blocking": false,
      "status": "complete"
    },
    {
      "id": "run-site.local-readiness",
      "title": "Verify local Site routes, semantics, SEO, and baselines",
      "summary": "Required by Guard site.local-readiness.",
      "priority": "medium",
      "actionKind": "run-action",
      "actionId": "site.local-readiness",
      "blocking": false,
      "status": "complete"
    },
    {
      "id": "run-site.source-safety",
      "title": "Verify Site source-safety behavior",
      "summary": "Required by Guard site.source-safety.",
      "priority": "medium",
      "actionKind": "run-action",
      "actionId": "site.source-safety",
      "blocking": false,
      "status": "complete"
    }
  ],
  "ownershipExpansions": [
    {
      "paths": [
        "apps/web/next-env.d.ts"
      ],
      "reason": "Next 16.5.3 generated a new production declaration during the first build. Tracking its exact output keeps the cold checkout clean without changing the checks.",
      "actorId": "site-security",
      "recordedAt": "2026-12-29T22:25:07.185Z",
      "baselinePaths": [
        {
          "path": "apps/web/next-env.d.ts",
          "digest": "d7ead6e6b288b91d418502ffbf0024fcf8d992499b5e6b0bf37ac93f7812010f",
          "digestAlgorithm": "skopos-path-v2-code-unit-segment-dfs"
        }
      ],
      "classification": "within-scope",
      "priorScopeId": "workspace",
      "nextScopeId": "workspace",
      "affectedScopeIds": [
        "workspace"
      ]
    },
    {
      "paths": [
        "docs/reference/generated/repository-public-history-safety-checkpoint-receipt.json"
      ],
      "reason": "Required history check found stale source binding after the inventory lifecycle and view labels changed in 67b2149. Refresh the existing 2e7c369 historical checkpoint with the unmodified checker and confirm only binding hashes change.",
      "actorId": "site-security",
      "recordedAt": "2026-12-29T22:28:47.660Z",
      "baselinePaths": [
        {
          "path": "docs/reference/generated/repository-public-history-safety-checkpoint-receipt.json",
          "digest": "7956b4cfe9e3e7b91198e1d380569760e45fdadf2066a8690bb64f65e5749726",
          "digestAlgorithm": "skopos-path-v2-code-unit-segment-dfs"
        }
      ],
      "classification": "within-scope",
      "priorScopeId": "workspace",
      "nextScopeId": "workspace",
      "affectedScopeIds": [
        "workspace"
      ]
    }
  ],
  "declaredOwnedPaths": [
    "apps/web/next-env.d.ts",
    "apps/web/package.json",
    "docs/00-start-here.md",
    "docs/findings/F-20261230-site-dependency-updates.md",
    "docs/reference/generated/repository-public-history-safety-checkpoint-receipt.json",
    "docs/reference/generated/site-local-readiness-baseline.json",
    "package.json",
    "pnpm-lock.yaml"
  ]
}
```
<!-- skopos:task-state:end -->
