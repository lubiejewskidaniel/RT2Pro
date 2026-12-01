# 4Learn – Initial Application Shell Testing

**Test date:** 1 December 2026  
**Environment:** Windows, Microsoft Edge, VS Code Live Server  
**Branch:** `feat/shared-foundation`

## 1. Purpose

These initial checks cover the first working version of the 4Learn application shell. At this stage, the application uses JavaScript ES Modules to display a shared header and a basic Home view.
The interface labels are stored in `src/i18n/en.js` rather than being hard-coded into the JavaScript components.
This is an early functional check, not a complete accessibility evaluation. The router, shared CSS and remaining application components have not yet been implemented.

## 2. Test Results

| Test ID | Test                   | Expected Result                                                                   | Status  |
| ------- | ---------------------- | --------------------------------------------------------------------------------- | ------- |
| AS-01   | Initial module loading | Header and Home content appear without JavaScript errors                          | Pass    |
| AS-02   | Centralised UI text    | Changing a label in `en.js` updates the displayed navigation text after reloading | Pass    |
| AS-03   | Keyboard navigation    | Navigation links can be reached using Tab                                         | Pass    |
| AS-04   | Current page indicator | Home link has `aria-current="page"`                                               | Pass    |
| AS-05   | Skip link focus        | Activating the skip link moves keyboard focus to main-content                     | Pass    |
| AS-06   | Skip link and routing  | Skip link does not interfere with hash-based navigation                           | Pending |

## 3. Evidence

| Evidence ID | File                                   | Description                                                                    |
| ----------- | -------------------------------------- | ------------------------------------------------------------------------------ |
| E01         | `screenshots/E01-initial-shell.png`    | Initial browser view showing the dynamically generated header and Home content |
| E02         | `screenshots/E02-centralised-text.png` | VS Code view showing the connection between `en.js` and `header.js`            |
| E03         | `screenshots/E03-shell-commit.png`     | GitHub commit confirming the initial implementation                            |
| E04         | `screenshots/E04-text-update-test.png` | Browser view showing a temporary navigation label change made through `en.js`  |
