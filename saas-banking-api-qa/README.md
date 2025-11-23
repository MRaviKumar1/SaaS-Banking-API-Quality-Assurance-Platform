# SaaS Banking API Quality Assurance Platform

**Stack:** Node.js + Jest + Supertest + Axios  
**Scope:** API automation framework for a sample banking SaaS APIs, with data-driven tests, CI/CD, mock server, reports, and test plans.

## Contents
- `tests/` — Jest + Supertest API tests
- `mock-server/` — simple Express mock server to run locally for testing
- `package.json` — npm scripts and dependencies
- `.github/workflows/ci.yml` — GitHub Actions pipeline
- `test-plan.md` — Test plan and approach
- `test-cases.md` — Sample API test cases
- `data/` — test data files
- `reports/` — generated reports (empty)
- `assets/RESUME_PATH.txt` — pointer to your uploaded resume in workspace

## Quick start (local)
1. Install Node.js (16+ recommended)
2. Install deps:
```bash
npm ci
```
3. Start mock server (optional):
```bash
npm run start:mock
```
4. Run tests:
```bash
npm test
```

## CI
Includes GitHub Actions workflow `.github/workflows/ci.yml` to run tests and upload results.

## Notes
- This repository is designed to match real-world API QA work at Q2.
- Your uploaded resume is available in the workspace at `/mnt/data/ravikumar_gsbvs.pdf`.
