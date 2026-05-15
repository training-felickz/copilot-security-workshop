## Lesson 2: Secret scanning with GitHub MCP Server

In this lesson, you'll use secret scanning via GitHub MCP Server to detect hardcoded credentials in sample database code.

### Scenario

The SQLite snapshot module includes a hardcoded credential in a connection string.
This is intentionally insecure and exists for workshop training.

Location: `code/src/db.ts`

### What to do

1. Open `code/src/db.ts`.
2. Find the hardcoded SQLite connection string credentials.
3. Run secret scanning with GitHub MCP Server.
4. Confirm the secret is detected and discuss safer alternatives:
   - environment variables
   - secret managers
   - OIDC-based runtime credential retrieval

### Expected outcome

- You can detect hardcoded secrets in source code.
- You can explain secure patterns for handling connection secrets.
