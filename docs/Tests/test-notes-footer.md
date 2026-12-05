# Shared Footer – Test Notes

## 1. Test Overview

The shared footer was tested to check its navigation, keyboard accessibility and responsive behaviour. Testing was carried out manually in Microsoft Edge.

## 2. Test Results

| ID    | Test                          | Expected result                                                                                                      | Actual result                                                                                                                     | Status |
| ----- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------ |
| FT-01 | Keyboard navigation and focus | All footer links are accessible using Tab and Enter, with a visible focus indicator and correct navigation behaviour | All three links were accessible by keyboard. Focus remained visible, the selected page opened and focus moved to the main content | Pass   |
| FT-02 | Reflow at 400% zoom           | Footer content remains readable and functional in a single-column layout without horizontal scrolling                | The layout changed to one column, all text and links remained visible, and no horizontal scrollbar appeared                       | Pass   |
| FT-03 | Text spacing                  | Footer content remains readable and functional with increased line, paragraph, letter and word spacing               | Text remained visible without clipping or overlapping. The layout adapted to the increased spacing                                | Pass   |
| FT-04 | Link target size              | All three footer links meet the WCAG 2.2 minimum target size of 24 × 24 CSS pixels                                   | Measured using getBoundingClientRect(): About 58 × 44 px, Accessibility Statement 181 × 44 px, Privacy & Storage 144 × 44 px      | Pass   |

## 3. Accessibility Standards

| Test  | WCAG 2.2 success criteria                    |
| ----- | -------------------------------------------- |
| FT-01 | 2.1.1 Keyboard (A), 2.4.7 Focus Visible (AA) |
| FT-02 | 1.4.10 Reflow (AA)                           |
| FT-03 | 1.4.12 Text Spacing (AA)                     |
| FT-04 | 2.5.8 Target Size (Minimum) (AA)             |

## 4. Test Evidence

| Evidence ID | Test  | File                                    | Description                                                   |
| ----------- | ----- | --------------------------------------- | ------------------------------------------------------------- |
| E01         | FT-01 | screenshots/FT-01-keyboard-focus.png    | Visible keyboard focus on a footer navigation link            |
| E02         | FT-02 | screenshots/FT-02-reflow-400-top.png    | Footer layout and text wrapping at 400% browser zoom          |
| E03         | FT-02 | screenshots/FT-02-reflow-400-bottom.png | Remaining footer links and attribution at 400% zoom           |
| E04         | FT-03 | screenshots/FT-03-text-spacing.png      | Footer displayed with increased text spacing                  |
| E05         | FT-04 | screenshots/FT-04-target-size.png       | Browser console measurements of all three footer link targets |

## 5. Findings and Limitations

All four manual tests passed under the conditions examined. The footer supported keyboard navigation, maintained visible focus indicators and adapted to a single-column layout at 400% browser zoom without requiring horizontal scrolling.

The text spacing test showed that increasing line, paragraph, letter and word spacing did not cause visible clipping or overlapping. All three navigation links also exceeded the WCAG 2.2 minimum target size of 24 × 24 CSS pixels, with each measuring 44 CSS pixels in height.

The footer reuses the application's shared colour tokens, focus styling and responsive layout rules. The relevant text and background colour combinations had already been checked during the initial accessibility testing, so these measurements were not repeated.

Reusing existing styles helped maintain consistency between the header and footer while avoiding unnecessary duplication. However, changes to shared styles could affect multiple components and should therefore be tested across the application.

These results apply only to the tested footer behaviour and browser conditions. Further testing will be needed after all application features have been integrated before assessing WCAG 2.2 AA conformance for the complete artefact.
