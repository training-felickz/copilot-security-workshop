## Lesson 1: Dependency scanning with GitHub MCP Server

In this lesson, you'll use dependency scanning via GitHub MCP Server to find a deliberately vulnerable package in the workshop app.

### Scenario

The app uses `lodash@4.17.20` for utility behavior while building the world status feature.
This version is intentionally vulnerable and should be detected by dependency scanning.

### What to do

1. Inspect `code/package.json` and find `lodash@4.17.20`.
2. Use dependency scanning with GitHub MCP Server to detect the advisory.
3. Review impacted versions and identify the patched version.
4. Plan a secure update path and validate app behavior after upgrade.

### Expected outcome

- You can locate vulnerable dependencies quickly.
- You understand how GitHub security tooling maps findings to package versions.
- You can create a remediation plan for production code.
