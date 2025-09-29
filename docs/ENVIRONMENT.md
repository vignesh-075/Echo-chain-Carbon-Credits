# Environment Setup

EcoChain uses environment variables for secrets and configuration. Do NOT commit real secrets.

## Backend (`backend/`)
Create a `.env` file inside `backend/` with entries like:

```
# Server
PORT=5000
NODE_ENV=development

# Database (if using MongoDB)
MONGODB_URI=mongodb://localhost:27017/ecochain

# Algorand
ALGOD_SERVER=https://testnet-api.algonode.cloud
ALGOD_PORT=
ALGOD_TOKEN=

# IPFS (optional)
IPFS_PROJECT_ID=
IPFS_PROJECT_SECRET=
```

## Frontend (`frontend/`)
Create a `.env` in `frontend/` (Create React App) using `REACT_APP_` prefix:

```
REACT_APP_API_BASE=http://localhost:5000
REACT_APP_ALGOD_SERVER=https://testnet-api.algonode.cloud
REACT_APP_ALGOD_PORT=
REACT_APP_ALGOD_TOKEN=
```

Notes:
- In CRA, only variables starting with `REACT_APP_` are exposed to the browser.
- Never put private keys in the frontend environment.

## Tips
- Rotate credentials after demos.
- Use separate values for `development` vs `production`.
- Keep `.env` files out of version control (already ignored by `.gitignore`).
