# Ansible Playbooks for Coffee Project

## GitHub Actions Integration

Ansible playbooks are executed automatically via GitHub Actions on the self-hosted runner.

When you push to `dev`:

1. `build-and-push.yml` builds and pushes the Docker image to Docker Hub
2. On success, `deploy-to-testing.yml` automatically triggers
3. Ansible runs on the self-hosted runner and deploys the container

## Files

- **inventory.ini** — Host configuration (localhost for self-hosted runner)
- **deploy-app.yml** — Generic deployment playbook (pull image, run container, health checks)
- **deploy-bluegreen.yml** — Blue-green deployment for production (coming soon)
- **rollback.yml** — Automatic rollback on failure (coming soon)
- **group_vars/all.yml** — Vault file placeholder for sensitive data

## Requirements

- Ansible 2.9+
- Docker installed on self-hosted runner
- jq installed (for JSON parsing in playbooks)
