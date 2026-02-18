# Agent Guidelines

Instructions for AI agents working in this repository.

## Project

E2E tests with TestCafe: page objects, async/await, parallel runs, headless and BrowserStack.

## Code and Documentation

- **Comments**: Add comments only when the code or intent is not self-explanatory. All comments must be in English.
- **Documentation**: All project documentation (README, AGENT.md, inline docs) must be in English.
- **Magic numbers**: Do not use literal numbers or strings whose meaning is unclear. Extract them into named constants or variables with clear, descriptive names.

## Tests

- When working on tests, **edit only test files**. Do not change application/source code.
- If you conclude that application code must be fixed, **stop and notify the user** instead of changing it yourself.
- Prefer fixing tests to match current service/product behavior rather than changing the service code.
- Use existing test structure and patterns; rely on seeds and shared test data where possible.
- Minimize hardcoded values in assertions; reuse existing test data.

## Commands

- `npm test` — watch mode in browser
- `npm run ci` — parallel, headless, retry on Chrome
- `npm run browserstack` — run in BrowserStack (requires env keys)
