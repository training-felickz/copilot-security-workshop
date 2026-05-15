# Build a Copilot Security Workshop

_Learn how to build and secure a TypeScript app while using GitHub Copilot and GitHub Advanced Security features._

## Welcome

This workshop repository is designed for developers who are new to security-focused AI/IDE/CLI workflows in GitHub.

- **Who this is for**: Developers and security learners new to Copilot security workflows
- **What you'll learn**: How to detect vulnerable dependencies and hardcoded secrets using GitHub MCP security features
- **What you'll build**: A TypeScript world status page backed by NASA EONET event data and SQLite snapshots
- **Prerequisites**: Basic Git and JavaScript/TypeScript familiarity
- **Timing**: ~45 minutes

## Workshop project

The `code/` folder contains a small TypeScript app that:

1. Calls the EONET API (`https://eonet.gsfc.nasa.gov/?utm_source=openai`) for open natural events.
2. Builds a world status page view from event categories.
3. Saves event snapshots to a SQLite database for historical tracking.

## Lessons

1. [Dependency scanning with GitHub MCP Server](.github/steps/1-dependency-scanning-mcp.md)
2. [Secret scanning with GitHub MCP Server](.github/steps/2-secret-scanning-mcp.md)

