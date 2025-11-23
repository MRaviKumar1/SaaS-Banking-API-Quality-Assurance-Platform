# Test Plan - SaaS Banking API QA Platform

## Scope
Functional and negative API tests for Accounts, Transactions, Transfer endpoints.

## Objectives
- Validate API contracts
- Verify business rules (insufficient funds, invalid payloads)
- Provide automated regression coverage

## Environment
Set BASE_URL to the target under test. Default is mock server at http://localhost:4000

## CI
Run tests in GitHub Actions and publish HTML report.
