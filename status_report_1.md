## Status Report 1

### Team and Ownership

- Archit Gupta — primary author

---

### Per-person accomplishments

#### Archit Gupta

- Implemented CI checks and split them into two focused GitHub Actions workflows: `lint-security.yml` (ESLint + npm audit + Prettier formatting) and `tests.yml` (Mocha unit tests). Added caching with `actions/cache` to reduce repeated `npm install` time. -> [CI Checks](https://github.ncsu.edu/agupta85/CSC-519-Final-Project/commit/c72e2244f24ec146bee9b98915dae30d51ddf046)
- Provisioned and tuned ESLint configuration compatible with ESLint v9 (added `eslint.config.mjs`), added Prettier formatting, and wired the CI to run `npm run format` before linting. -> [ESLint + Prettier](https://github.ncsu.edu/agupta85/CSC-519-Final-Project/commit/0ea45aa0f751e25344b377b82611242ada95fbec)
- Validated CI behavior by intentionally introducing a failing change and confirming the workflows fail on push — proving that the quality gates prevent broken code from merging. -> [Actions Break](https://github.ncsu.edu/agupta85/CSC-519-Final-Project/commit/8c90c10ecd7d8d1d13d0b5b582fec3dcf6a12cd6)
- Added helpful npm scripts (`lint`, `format`) to `coffee-project/package.json` for consistent local and CI runs.

These additions create an automated, reproducible gate that prevents low-quality or insecure code from advancing through the pipeline while keeping developer feedback fast and actionable (caching + focused workflows).

---

### Next steps (goals for next sprint)

1. Dockerize the application and add a health endpoint (`docker build` + `docker run` succeeds; `GET /health` returns 200).

   - Tasks: add `coffee-project/Dockerfile`, modify `app.js` to respect `process.env.PORT` and add `/health` route.

2. CI: build / tag / push Docker image to ghcr.io and optionally run tests inside the built image.

   - Tasks: add `.github/workflows/build-and-push.yml`, configure repository secret for registry auth (GHCR_PAT or use GITHUB_TOKEN where permitted), add image tagging by SHA and semver (on releases).

3. Add Ansible playbooks for deploy / blue-green swap / rollback and an inventory for the Ubuntu host.

   - Tasks: scaffold `ansible/deploy-app.yml`, `ansible/deploy-bluegreen.yml`, `ansible/rollback.yml` and document the runbook for blue/green swaps using container tags.

---

### Sprint retrospective (what worked, what didn't, what we'll change)

What worked

- Documentation-first (roadmap + proposal) clarified scope and sequencing and prevented scope creep.
- Splitting lint/security and tests into separate workflows produced fast, focused feedback and made debugging CI failures easier.
- Caching dependencies (`actions/cache`) significantly reduced CI runtime and made repeated validation practical.

What didn't work

- Runner confusion: initial misconfiguration between `self-hosted` vs `ubuntu-latest` queued jobs and delayed progress until repo/org Actions permissions were validated.
- ESLint migration friction: moving to ESLint v9 and the new config format required iterations and temporarily generated warnings; `.eslintignore` had to be migrated into `ignores` in the config.
- Local test setup: running tests locally initially failed because devDependencies were not installed; I will document `npm install` as a prerequisite.

What to do differently next sprint

- Confirm runner behavior and Actions permissions before landing workflows that run on push.
- Standardize tooling at project start: add minimal `eslint` + `prettier` devDependencies and clear `npm install` instructions to avoid local setup friction.
- Consider a reusable workflow/composite action for shared install/cache steps to reduce duplication and drift across workflows.
