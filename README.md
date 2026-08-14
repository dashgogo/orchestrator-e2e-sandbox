# Orchestrator E2E Sandbox

Minimal TypeScript fixture for the AI Development Orchestrator Golden Path E2E.
Its purpose is to exercise real GitHub Issue, branch, Draft PR, Actions, Review,
and Rework flows without depending on a production codebase.

Production URL: [https://ai-development-orchestrator-pro.vercel.app](https://ai-development-orchestrator-pro.vercel.app)

## Quality gates

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
```

All gates are intentionally small, deterministic, and run in the `quality`
GitHub Actions job.

## Repository policy

- Every test Issue uses one dedicated `codex/issue-<number>-<slug>` branch and one PR.
- Changes reach `main` only through a PR with the required `quality` check.
- Direct pushes, force pushes, branch deletion, and automatic merge are prohibited.
- Secrets, production credentials, generated logs, and external service dependencies are prohibited.
- The fixture remains framework-free unless a future Issue explicitly changes that rule.

The repository was bootstrapped with GitHub's generated README commit. All
fixture changes after that bootstrap use protected-branch PRs.

## Golden Path issue fixture

A Golden Path Issue must request one small behavior change to `src/message.ts`
with explicit acceptance criteria and corresponding tests. It must be suitable
for both an initial Codex run and a later Review Finding / Rework cycle.

The canonical fixture Issue is created and retained for Phase 6.5 verification.
Test branches and PRs are deleted or closed after evidence is recorded; Issues
remain as the audit trail. Interrupted worktrees are managed by the Worker
outside this repository and are never deleted automatically.
