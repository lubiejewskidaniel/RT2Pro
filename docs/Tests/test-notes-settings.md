# Settings – Test Notes

**Project:** 4Learn  
**Module:** Responsible Technology 2 (7WCM2028)  
**Test date:** 6 and 9 December 2026  
**Branch:** feat/privacy-testing  
**Environment:** Local development, Microsoft Edge on Windows

## Purpose

I am testing the Settings page to check whether accessibility
preferences can be changed, saved and reset correctly.

I will also check whether optional browser storage respects the
user's consent and whether saved preferences can be removed.

## Test summary

| ID    | Test                                      | Result |
| ----- | ----------------------------------------- | ------ |
| ST-01 | Settings page and controls                | PASS   |
| ST-02 | Accessibility preferences without consent | PASS   |
| ST-03 | Saving preferences with consent           | PASS   |
| ST-04 | Changing storage consent                  | PASS   |
| ST-05 | Deleting saved preferences                | PASS   |
| ST-06 | Resetting accessibility settings          | PASS   |
| ST-07 | Keyboard navigation and focus             | PASS   |
| ST-08 | Responsive layout and zoom                | PASS   |

## Detailed test results

| ID    | Test method                                                                                                                                              | Expected result                                                                                                                             | Actual result                                                                                                                                                                                                                                                                                            | Status | Evidence                                                                                                                                                                                                                                                                                                                                           |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ST-01 | Open Settings after declining optional storage and inspect the available controls                                                                        | Display accessibility, privacy and data management controls with the correct storage status                                                 | All expected sections and controls were displayed. Storage status showed `Optional storage declined`                                                                                                                                                                                                     | PASS   | [Settings overview](screenshots/ST-01-settings-overview.png)                                                                                                                                                                                                                                                                                       |
| ST-02 | Decline optional storage, select Extra Large text and reload Settings                                                                                    | Apply the preference immediately without saving it; restore defaults after reload                                                           | Text size increased during the session. Consent remained `declined`, saved preferences were `null`, and text size returned to `normal` after reload                                                                                                                                                      | PASS   | [Before refresh](screenshots/ST-02-text-size-without-consent.png), [After refresh](screenshots/ST-02-refresh-no-persistence.png)                                                                                                                                                                                                                   |
| ST-03 | Allow optional storage, change text size, spacing and contrast, then reload Settings                                                                     | Save the selected preferences and restore them after reload                                                                                 | Consent remained `allowed`. All selected preferences were saved in `localStorage` and correctly restored after reloading                                                                                                                                                                                 | PASS   | [Consent](screenshots/ST-03-consent-allowed.png), [Saved](screenshots/ST-03-preferences-saved.png), [After refresh](screenshots/ST-03-preferences-after-refresh.png)                                                                                                                                                                               |
| ST-04 | Revoke optional storage consent while custom accessibility preferences are active, then reload Settings                                                  | Remove saved preferences, retain current visual settings until reload and restore defaults afterwards                                       | Consent changed to `declined` and saved preferences became `null`. Current settings remained active until reload, after which all tested preferences returned to their defaults                                                                                                                          | PASS   | [Consent revoked](screenshots/ST-04-consent-revoked.png), [After refresh](screenshots/ST-04-consent-revoked-refresh.png)                                                                                                                                                                                                                           |
| ST-05 | Save custom preferences, open the deletion confirmation, test Cancel, then confirm deletion and reload Settings                                          | Cancel should preserve data; confirmation should remove saved preferences without revoking consent, and defaults should return after reload | Cancel preserved the saved preferences. Confirming deletion removed the preferences and displayed a success message. After reload, preferences remained `null`, default settings returned and consent remained `allowed`                                                                                 | PASS   | [Before](screenshots/ST-05-preferences-before-delete.png), [Confirmation](screenshots/ST-05-delete-confirmation.png), [Cancelled](screenshots/ST-05-delete-cancelled.png), [Deleted](screenshots/ST-05-preferences-deleted.png), [After refresh](screenshots/ST-05-preferences-after-refresh.png)                                                  |
| ST-06 | Change all accessibility preferences, reset them with optional storage allowed, reload Settings, then repeat the reset with storage declined             | Restore default accessibility preferences without changing storage consent. Save default preferences only when optional storage is allowed  | All four preferences returned to their default values in both scenarios. With consent allowed, defaults were saved and retained after reload. With consent declined, saved preferences remained `null`. Storage consent remained unchanged in both scenarios. A reset confirmation message was displayed | PASS   | [Before reset](screenshots/ST-06-preferences-before-reset.png), [After reset](screenshots/ST-06-preferences-after-reset.png), [After refresh](screenshots/ST-06-reset-after-refresh.png), [Before reset without consent](screenshots/ST-06-before-reset-without-consent.png), [Reset without consent](screenshots/ST-06-reset-without-consent.png) |
| ST-07 | Navigate through Settings using Tab and Shift+Tab, operate the dropdown using arrow keys, toggle checkboxes using Space and activate buttons using Enter | All controls should be reachable and operable using the keyboard, with a logical focus order and visible focus indicators                   | Keyboard navigation and interaction worked as expected. Focus indicators were visible on the tested controls, and the deletion and reset buttons could be activated using the keyboard. No keyboard traps were observed                                                                                  | PASS   | [Text size](screenshots/ST-07-keyboard-text-size.png), [Checkbox](screenshots/ST-07-keyboard-checkbox.png), [Focus after cancellation](screenshots/ST-07-keyboard-focus-after-cancel.png), [Deletion confirmed](screenshots/ST-07-keyboard-delete-confirmed.png), [Reset](screenshots/ST-07-keyboard-reset.png)                                    |
| ST-08 | Test Settings at viewport widths of 375px and 320px using browser device emulation, followed by browser zoom at 200% and 400%                            | Content and controls should remain readable and functional without horizontal scrolling or loss of content                                  | No horizontal overflow was detected at 375px or 320px. Text wrapped correctly and storage buttons adapted to the available width. The page remained readable and functional at 200% and 400% browser zoom                                                                                                | PASS   | [375px viewport](screenshots/ST-08-mobile-375px.png), [320px reflow](screenshots/ST-08-reflow-320px.png), [200% zoom](screenshots/ST-08-zoom-200.png), [400% zoom](screenshots/ST-08-zoom-400.png)                                                                                                                                                 |

## Observations and limitations

- The Settings controls remained accessible through keyboard
  navigation, with visible focus indicators during testing.

- No horizontal overflow was detected at viewport widths of
  375px and 320px. The layout also adapted to increased
  browser zoom.

- Responsive testing was carried out using browser device
  emulation rather than physical mobile devices.

- Testing was limited to Microsoft Edge on Windows and
  does not establish full WCAG 2.2 AA conformance.

## Issues and improvements

No issues requiring corrective changes were identified
during the Settings tests. Further cross-browser and
assistive technology testing would provide broader
accessibility coverage.
