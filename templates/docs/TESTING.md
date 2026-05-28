# Testing Guide

## Defaults

- Prefer fast type/unit checks for normal implementation GATE.
- Run broader integration or release checks for shared behavior, schema, or high-risk changes.
- E2E tests run headless by default.

## Visual E2E Exception

If the user explicitly asks to watch or see the browser, temporarily run headed mode. Revert the toggle before committing.

## Reporting

Report commands run, pass/fail status, and any skipped checks with reasons.
