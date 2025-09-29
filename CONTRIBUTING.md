# Contributing to EcoChain

Thank you for considering contributing to EcoChain! We welcome contributions of all kinds: bug fixes, features, documentation, tests, and ideas.

## Getting Started
- Fork the repository and clone your fork
- Create a feature branch: `git checkout -b feat/short-description`
- Install dependencies:
  - Backend: `cd backend && npm install`
  - Frontend: `cd ../frontend && npm install`
  - Contracts (Python): see `contracts/README.md` if present
- Start development: from project root `npm run dev`

## Project Structure
- `backend/` — Node.js/Express API
- `frontend/` — React app (Create React App)
- `contracts/` — Smart contracts (PyTeal/Beaker) and tooling
- `docs/` — Product docs and design notes

## Coding Guidelines
- Write clear, well-documented code
- Prefer small, focused PRs
- UI: keep components accessible; mobile-first responsive design
- Commit messages: conventional style where possible
  - `feat: add dark mode`
  - `fix: handle null user stats in dashboard`

## Running Tests
- Backend: `cd backend && npm test`
- Contracts (pytest): `cd contracts && python -m pytest`

## Submitting a PR
- Ensure `npm run build` for `frontend/` passes locally
- Link related issues in the PR description
- Describe the changes and screenshots for UI changes
- Request review from maintainers

## Security
Please do not disclose security issues publicly. Follow `SECURITY.md` to report.
