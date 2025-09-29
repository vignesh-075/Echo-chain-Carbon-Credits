# Security Policy

## Reporting a Vulnerability
If you discover a security vulnerability in EcoChain, please email the maintainers privately. Do not create a public GitHub issue.

- Preferred contact: security@ecochain.example (replace with real contact)
- Please include:
  - Steps to reproduce
  - Impact and severity
  - Any proof-of-concept code or screenshots

We will acknowledge receipt within 72 hours and provide an estimated timeline for fixes where possible.

## Best Practices for Contributors
- Never commit private keys, mnemonics, or API keys.
- Use environment variables for secrets (`.env`, not committed).
- Rotate any credentials used for testing after demos.
- Validate and sanitize all user inputs on the backend.
- Keep dependencies up to date and avoid known vulnerable versions.
