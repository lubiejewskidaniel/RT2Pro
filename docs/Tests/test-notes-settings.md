# Settings – Test Notes

**Project:** 4Learn  
**Module:** Responsible Technology 2 (7WCM2028)  
**Test date:** 6 December 2026  
**Branch:** feat/privacy-testing  
**Environment:** Local development, Microsoft Edge on Windows

## Purpose

I am testing the Settings page to check whether accessibility
preferences can be changed, saved and reset correctly.

I will also check whether optional browser storage respects the
user's consent and whether saved preferences can be removed.

## Test summary

| ID    | Test                                      | Result     |
| ----- | ----------------------------------------- | ---------- |
| ST-01 | Settings page and controls                | PASS       |
| ST-02 | Accessibility preferences without consent | PASS       |
| ST-03 | Saving preferences with consent           | PASS       |
| ST-04 | Changing storage consent                  | PASS       |
| ST-05 | Deleting saved preferences                | PASS       |
| ST-06 | Resetting accessibility settings          | Not tested |
| ST-07 | Keyboard navigation and focus             | Not tested |
| ST-08 | Responsive layout and zoom                | Not tested |

## Detailed test results

| ID    | Test method                                                                                                     | Expected result                                                                                                                             | Actual result                                                                                                                                                                                                            | Status | Evidence                                                                                                                                                                                                                                                                                          |
| ----- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ST-01 | Open Settings after declining optional storage and inspect the available controls                               | Display accessibility, privacy and data management controls with the correct storage status                                                 | All expected sections and controls were displayed. Storage status showed `Optional storage declined`                                                                                                                     | PASS   | [Settings overview](screenshots/ST-01-settings-overview.png)                                                                                                                                                                                                                                      |
| ST-02 | Decline optional storage, select Extra Large text and reload Settings                                           | Apply the preference immediately without saving it; restore defaults after reload                                                           | Text size increased during the session. Consent remained `declined`, saved preferences were `null`, and text size returned to `normal` after reload                                                                      | PASS   | [Before refresh](screenshots/ST-02-text-size-without-consent.png), [After refresh](screenshots/ST-02-refresh-no-persistence.png)                                                                                                                                                                  |
| ST-03 | Allow optional storage, change text size, spacing and contrast, then reload Settings                            | Save the selected preferences and restore them after reload                                                                                 | Consent remained `allowed`. All selected preferences were saved in `localStorage` and correctly restored after reloading                                                                                                 | PASS   | [Consent](screenshots/ST-03-consent-allowed.png), [Saved](screenshots/ST-03-preferences-saved.png), [After refresh](screenshots/ST-03-preferences-after-refresh.png)                                                                                                                              |
| ST-04 | Revoke optional storage consent while custom accessibility preferences are active, then reload Settings         | Remove saved preferences, retain current visual settings until reload and restore defaults afterwards                                       | Consent changed to `declined` and saved preferences became `null`. Current settings remained active until reload, after which all tested preferences returned to their defaults                                          | PASS   | [Consent revoked](screenshots/ST-04-consent-revoked.png), [After refresh](screenshots/ST-04-consent-revoked-refresh.png)                                                                                                                                                                          |
| ST-05 | Save custom preferences, open the deletion confirmation, test Cancel, then confirm deletion and reload Settings | Cancel should preserve data; confirmation should remove saved preferences without revoking consent, and defaults should return after reload | Cancel preserved the saved preferences. Confirming deletion removed the preferences and displayed a success message. After reload, preferences remained `null`, default settings returned and consent remained `allowed` | PASS   | [Before](screenshots/ST-05-preferences-before-delete.png), [Confirmation](screenshots/ST-05-delete-confirmation.png), [Cancelled](screenshots/ST-05-delete-cancelled.png), [Deleted](screenshots/ST-05-preferences-deleted.png), [After refresh](screenshots/ST-05-preferences-after-refresh.png) |

## Observations and limitations

## Issues and improvements
