# Privacy & Storage Choice – Test Notes

**Project:** 4Learn  
**Module:** Responsible Technology 2 (7WCM2028)  
**Test date:** 6 December 2026  
**Branch:** feat/privacy-testing  
**Environment:** Local development, Microsoft Edge on Windows

## Purpose

I am testing the first-visit privacy choice to check that users can
decide whether to allow optional browser storage without losing access
to the application.

I also want to check that the routing works correctly, the user's
original destination is preserved and the application remains usable
when browser storage is unavailable.

## Test summary

| ID    | Test                            | Result | Evidence                                                                                                                                                                                             |
| ----- | ------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PC-01 | First-visit redirect            | PASS   | [Screenshot](screenshots/PC-01-first-visit-redirect.png)                                                                                                                                             |
| PC-02 | Declining optional storage      | PASS   | [Home](screenshots/PC-02-decline-home.png), [Storage](screenshots/PC-02-decline-storage.png), [Storage check](screenshots/PC-02-decline-storage2.png)                                                |
| PC-03 | Allowing optional storage       | PASS   | [Home](screenshots/PC-03-allow-home.png), [Storage](screenshots/PC-03-allow-storage.png), [Refresh](screenshots/PC-03-allow-refresh.png), [Persistence](screenshots/PC-03-allow-refresh-storage.png) |
| PC-04 | Returning to the original route | PASS   | [Before](screenshots/PC-04-original-route-before.png), [After](screenshots/PC-04-original-route-after.png)                                                                                           |
| PC-05 | Storage unavailable             | PASS   | [Setup](screenshots/PC-05-storage-blocked-setup.png), [Feedback](screenshots/PC-05-storage-unavailable-feedback.png), [Continue](screenshots/PC-05-storage-unavailable-continue.png)                 |
| PC-06 | Keyboard navigation and focus   | PASS   | [Focus](screenshots/PC-06-keyboard-focus.png), [Activation](screenshots/PC-06-keyboard-activation.png)                                                                                               |
| PC-07 | Responsive layout and zoom      | PASS   | [320px](screenshots/PC-07-responsive-320px.png), [Overflow](screenshots/PC-07-responsive-overflow.png), [400% Zoom](screenshots/PC-07-browser-zoom-400.png)                                          |

## Detailed test results

### PC-01 – First-visit redirect

| ID    | Test method                                                                                                      | Expected result                                                                                        | Actual result                                                                                                                                    | Status | Evidence                                                                                                                                                                                             |
| ----- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PC-01 | Open `#home` in a fresh Edge InPrivate session                                                                   | Redirect to Privacy Choice with both options visible                                                   | Redirected to `#privacy-choice?return=home`. Both options and the correct breadcrumb displayed                                                   | PASS   | [Screenshot](screenshots/PC-01-first-visit-redirect.png)                                                                                                                                             |
| PC-02 | Decline optional storage and inspect the browser storage state                                                   | Open Home, retain the declined choice and avoid saving optional preferences                            | Home opened. Consent: `declined`; `canSaveData()`: `false`; preferences: `null`                                                                  | PASS   | [Home](screenshots/PC-02-decline-home.png), [Console](screenshots/PC-02-decline-storage.png), [Storage](screenshots/PC-02-decline-storage2.png)                                                      |
| PC-03 | Allow storage, inspect consent and reload Home                                                                   | Save `allowed`, enable optional storage and retain consent after reload                                | Home displayed; consent `allowed`; `canSaveData()` returned `true`; consent persisted after reload without another prompt                        | PASS   | [Home](screenshots/PC-03-allow-home.png), [Storage](screenshots/PC-03-allow-storage.png), [Refresh](screenshots/PC-03-allow-refresh.png), [Persistence](screenshots/PC-03-allow-refresh-storage.png) |
| PC-04 | Open `#about` in a fresh InPrivate session and decline optional storage                                          | Preserve the requested route and open About after the decision                                         | Redirected to `#privacy-choice?return=about`, then returned to `#about` without opening Home                                                     | PASS   | [Before](screenshots/PC-04-original-route-before.png), [After](screenshots/PC-04-original-route-after.png)                                                                                           |
| PC-05 | Deliberately block `Storage.prototype.getItem()` and `setItem()` using DevTools, then allow storage and continue | Explain that storage is unavailable and allow access without saving                                    | Expected `SecurityError` occurred. A clear warning and Continue button appeared. Home opened despite blocked storage                             | PASS   | [Setup](screenshots/PC-05-storage-blocked-setup.png), [Feedback](screenshots/PC-05-storage-unavailable-feedback.png), [Continue](screenshots/PC-05-storage-unavailable-continue.png)                 |
| PC-06 | Navigate Privacy Choice using Tab and Shift+Tab, then activate Continue without saving using Enter               | Logical focus order, visible focus indicators and keyboard activation without a mouse                  | Skip link appeared, focus order was logical, reverse navigation worked and Enter opened Home                                                     | PASS   | [Focus](screenshots/PC-06-keyboard-focus.png), [Activation](screenshots/PC-06-keyboard-activation.png)                                                                                               |
| PC-07 | Test Privacy Choice at 320px viewport, check document overflow and inspect at 400% browser zoom                  | Content should reflow without clipping or horizontal scrolling, with both choices remaining accessible | At 320px, content reflowed and `horizontalOverflow` was `false`. At 400% zoom, the visible content and both buttons remained readable and usable | PASS   | [320px](screenshots/PC-07-responsive-320px.png), [Overflow](screenshots/PC-07-responsive-overflow.png), [400% Zoom](screenshots/PC-07-browser-zoom-400.png)                                          |

## Issues and improvements

Any issues found will be recorded before making changes, with
evidence of the problem and the outcome of regression testing.

## Limitations

These checks cover the Privacy Choice functionality in the stated
test environment. They do not establish full WCAG 2.2 AA compliance
or guarantee identical behaviour across all browsers.

- **PC-05:** Browser storage failures were deliberately simulated using DevTools. The `SecurityError` was an expected test condition, not an application defect. The test confirmed that users could continue to Home without persistent storage.
- **PC-06:** Manual keyboard testing confirmed logical focus movement, visible focus indicators and successful activation with Enter. This was a focused check of Privacy Choice, not a complete WCAG keyboard accessibility audit.
- **PC-07:** At 320px, the document reported no horizontal overflow. The 400% browser zoom check showed readable text and accessible controls in the inspected area. This was a manual visual check rather than a complete WCAG 1.4.10 conformance assessment.
