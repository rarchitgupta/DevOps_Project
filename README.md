# CSC 519 Project: High-Availability Coffee Service Pipeline

### Team Members

- Archit Gupta (Unity ID: agupta85)

## Proposal

### Problem Statement

Never miss a morning – automated, tested and recoverable deployments for your coffee delivery service

Small businesses and large businesses alike can face significant revenue loss as well as customer frustration if their system fails, especially during peak order windows. A coffee shop, for example, would need to be able to handle significant traffic during the morning rush hours or on weekends. A simple pipeline would require manual intervention to deal with all kinds of issues, be it restarting services or rolling back the system to a previous, stable version which could induce unwanted downtime, resulting in loss of customer trust as well as important sales. Without a proper pipeline in place, manual recovery would mean an increase in operational overhead, slowing down the development lifecycle and possibly introducing human error into deployments. A production grade DevOps pipeline would minimize human intervention, reduce the mean time to recovery and would provide repeatable, auditable deployments

This project will build an end-to-end, automated CI/CD pipeline that runs static checks and tests, builds and publishes container images, and deploys the “coffee-project” application to three environments – testing, staging and production without human intervention. Deployment will be driven by GitHub Actions and executed via Ansible on the supplied hosts. Production deployments will use a blue – green strategy with health checks and automated rollback. Security checks such as ESLint, npm audit, Dependabot and Snyk will be integrated into CI. Monitoring will be implemented via health probes to enable automated failover and measurable uptime.

### Use Case

#### Preconditions

- The `coffee-project` repo exists on github.ncsu.edu with GitHub Actions enabled.
- The developer has a feature branch and opens a PR to `main`.
- An Ubuntu host is provisioned and reachable for deployments; SSH keys and credentials stored as GitHub Secrets.
- Ansible inventory contains host entries for testing, staging, and production.
- Branch protection rules exist for `release/*` (require PR, at least one approver, and passing checks).
- Docker registry credentials (GitHub Packages) are configured as secrets for pushing images.
- The repository uses a `dev` branch for early integration/deployment to testing and `hotfix/*` branches for emergency production fixes (merged into `release/*`).

#### Main Flow

1. Developer pushes commits to a feature branch and opens a Pull Request to `main`.
2. GitHub Actions triggers CI for the PR:

   - Run ESLint and static analysis.
   - Run unit tests (Chai).
   - Run npm audit / dependency scan.
   - Report results on the PR.

3. If CI passes and reviewers approve, the PR is merged into `main`.
4. Merge to `main` triggers the CD pipeline:

   - Build Docker image and tag with commit SHA.
   - Push image to GitHub Packages registry.
   - Invoke Ansible playbook to deploy the image to the testing host.

5. After Testing deployment, integration & smoke tests run against testing and results are recorded.
6. If testing checks pass, the artifact is promoted to staging (automated or manual promotion):

   - CI re-tags artifact for staging.
   - Ansible deploys to staging host, runs smoke tests and optional load tests.

7. Release: A `release/vX` branch is created and a PR is opened/merged to `release/vX` (or the release branch is created from `main`).
8. Merge to `release/*` triggers production deployment:

   - CI builds and pushes production image.
   - Ansible runs a blue-green deployment on production host:
     - Deploys new container to the idle color (green) on a different port.
     - Runs automated health checks until N consecutive successes.
     - Templates Nginx to point at the green port and reloads it.
     - Marks green as active and records deployment metadata (commit SHA, timestamp, color).

9. Monitoring continuously probes the production service; if production is healthy, the deployment is considered successful and the release is closed.

#### Subflows / Extensions

- [S1] Developer fixes CI failures:
  - Developer pushes new commits to PR -> CI re-runs automatically. The PR cannot be merged until checks pass.
- [S2] Testing integration failure:
  - Integration or smoke tests fail on testing. The artifact promotion is blocked. Developer creates a fix PR -> after merge, testing redeploys and re-tests.
- [S3] Staging load test anomaly:
  - Staging load test reveals performance regression. Team reverts the change or optimizes code; no promotion to production occurs until resolved.
- [S4] Manual override:
  - Release Engineer can manually trigger a production deployment for an urgent hotfix by creating a `release/*` branch and approving checks (branch protection applies).

#### Alternative / Error Flows

- [E1] Lint or unit tests fail in CI:
  - CI marks PR as failed, comments results, and blocks merge. Developer corrects code and re-submits.
- [E2] Docker push to registry fails:
  - CI aborts deployment and notifies.
- [E3] Ansible cannot reach host or deploy fails:
  - Ansible playbook fails; deployment stops; an incident is raised and pipeline marks deployment as failed.
- [E4] Production health checks fail after switching to green:
  - Automatic rollback playbook runs: Nginx is templated back to previous (blue) port, green container stopped, and rollback is recorded.

## Pipeline Design

### Components

- **Developer**: Writes code, runs local checks, and opens PRs to `dev` or `main`, triggering CI/CD workflows.
- **GitHub (github.ncsu.edu)**: Central code repository with branching (`feature/*`, `dev`, `main`, `release/*`) and protection rules enforcing PR reviews and CI checks.
- **GitHub Actions (CI/CD)**: Automates build, lint, unit tests, dependency scans, and deployment triggers; coordinates with Ansible and the container registry.
- **Testing Host (Ansible)**: Receives automatic deployments from the `dev` branch; runs integration and smoke tests to validate early-stage builds.
- **Container Registry (ghcr.io)**: Stores Docker images tagged by commit SHA and version.
- **Staging Host (Ansible)**: Mirrors production setup; runs smoke and load tests after merges to `main`, validating performance before promotion.
- **Release Branch (`release/*`)**: Acts as the production trigger; merges here initiate blue-green deployments via CI/CD workflows.
- **Production (Blue-Green via Ansible)**: Maintains two live versions (blue/green); deploys to the idle one, health-checks it, then swaps Nginx routing with automated rollback on failure.
- **Reverse Proxy (Nginx)**: Routes user traffic to the active (blue or green) container; reloads configuration seamlessly during deployments.
- **Monitoring & Alerts**: Continuously probes `/health` endpoints; integrates optional Prometheus/Grafana; triggers rollback or notifications on failures.
- **Logs & Metadata**: Captures commit SHA, deployer, timestamp, and environment for every deployment; ensures auditability and traceability.
- **Users / Customers**: Access the production endpoint through Nginx; benefit from zero-downtime, high-availability service.

### Constraints & guidelines

- **Immutable artifacts**: The same Docker image is used across Testing, Staging, and Production to ensure consistency and eliminate environment drift.
- **Branch protection**: All merges to `main` and `release/*` require passing CI checks, at least one review approval, and linear commit history.
- **Infrastructure as Code**: Ansible playbooks define all deployment logic and environment configurations; playbooks should be idempotent and version-controlled.
- **Security & secrets**: Credentials and SSH keys are stored in GitHub Secrets or Ansible Vault; dependency scanning via `npm audit` or Snyk is enforced.
- **Observability** — Deployment logs, CI artifacts, and test reports are preserved for visibility, troubleshooting, and audit purposes.
- **Reliability & rollback**: Blue-green deployment ensures zero downtime; automatic rollback occurs if health checks fail post-deploy.
- **Performance validation**: Staging environment runs smoke and load tests to verify performance before production release.
- **Auditing & traceability**: Each deployment logs commit SHA, deployer, timestamp, and environment for accountability.
- **Fail-fast principle**: Linting, unit tests, and dependency scans are executed early in CI to catch issues before later pipeline stages.
