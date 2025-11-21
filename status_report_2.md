## Status Report 2

### Team and Ownership

- Archit Gupta — primary author

---

### Per-person accomplishments

#### Archit Gupta

- Dockerized the application: added `coffee-project/Dockerfile`, updated `coffee-project/app.js` to respect `process.env.PORT`, and added a `/health` endpoint so the container can be health-checked.
- Implemented a GitHub Actions workflow to build and push the container image: added `/.github/workflows/build-and-push.yml` which checks out the repo, logs into the enterprise container registry using the `GHCR_PAT` secret, extracts image metadata, builds the image, and writes an image metadata artifact for downstream promotion.

[Dockerfile and Github Action](https://github.ncsu.edu/agupta85/CSC-519-Final-Project/commit/fa728b8e9b65881779754cccdaef276faf82d384)

---

### Next steps (goals for next sprint)

1. Verify a successful push to the enterprise GitHub Container Registry for the single-platform image produced by CI.
2. Add Ansible playbooks that consume the produced image metadata for blue/green deploys and rollback testing.
3. Harden the pipeline with image scanning and signing before promoting to staging/production.

---

### Sprint retrospective (what worked, what didn't, what we'll change)

What worked

- Building a deterministic Docker image and creating a CI step to produce an immutable image artifact.

What didn't work

- I could not figure out how to successfully push the image to the enterprise GHCR. The CI attempts to push the image but the enterprise registry rejected the manifest in our runs, preventing us from recording the image in the registry for promotion.

What to do differently next sprint

- Coordinate with registry administrators to determine accepted manifest formats and any required tagging or registry configuration.
- Add a local fallback (artifact upload via `docker save` + `actions/upload-artifact`) to unblock cross-job consumption until the registry push is resolved.
