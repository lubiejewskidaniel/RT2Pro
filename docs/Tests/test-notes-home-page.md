# Home Page – Test Notes

**Project:** 4Learn  
**Module:** Responsible Technology 2 (7WCM2028)  
**Test date:** 9 December 2026  
**Branch:** feat/home-testing  
**Baseline commit:** 9080249  
**Environment:** Local development, Microsoft Edge on Windows (InPrivate)

## Purpose

I am testing the Home page to check whether its content,
navigation actions and responsive layout work as expected.

I will also check how the page responds to accessibility
preferences and evaluate its semantic structure using manual
inspection and Lighthouse.

## Test summary

| ID    | Test                                            | Result |
| ----- | ----------------------------------------------- | ------ |
| HP-01 | Content rendering and navigation actions        | PASS   |
| HP-02 | Keyboard navigation and focus                   | PASS   |
| HP-03 | Responsive layout, zoom and reflow              | PASS   |
| HP-04 | Accessibility preferences compatibility         | PASS   |
| HP-05 | Accessibility evaluation and semantic structure | PASS   |

## Detailed test results

| ID    | Test method                                                                                                                                                        | Expected result                                                                                                                                          | Actual result                                                                                                                                                                                                                                                                                                                                 | Status | Evidence                                                                                                                                                                                                                                                                                                         |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HP-01 | Open Home, inspect the page content and browser console, then activate Start learning and About 4Learn                                                             | All expected content should be displayed and both navigation actions should open the correct routes without JavaScript errors                            | The hero content, illustration, feature cards and shared navigation were displayed correctly. Start learning opened the Lessons placeholder and About 4Learn opened the About page. No application-related console errors were observed                                                                                                       | PASS   | [Home rendering](screenshots/HP-01-home-rendering.png), [Start learning](screenshots/HP-01-start-learning.png), [About navigation](screenshots/HP-01-about-navigation.png)                                                                                                                                       |
| HP-02 | Navigate through Home using Tab and Shift+Tab, activate both hero links using Enter and continue to the footer                                                     | Both links should be reachable and operable using the keyboard, with visible focus indicators and a logical focus order                                  | Both links displayed visible focus indicators and could be activated using Enter. Forward and reverse keyboard navigation worked as expected, with no keyboard traps observed                                                                                                                                                                 | PASS   | [Start learning focus](screenshots/HP-02-keyboard-start-learning.png), [About focus](screenshots/HP-02-keyboard-about.png)                                                                                                                                                                                       |
| HP-03 | Inspect Home at viewport widths of 375px and 320px using browser device emulation, followed by browser zoom at 200% and 400%                                       | Content and navigation actions should adapt to the available space without horizontal scrolling or loss of content and functionality                     | No horizontal overflow was detected at 375px or 320px. The hero layout, navigation actions and feature cards adapted to narrower widths. The page remained readable at 200% and 400% browser zoom                                                                                                                                             | PASS   | [375px viewport](screenshots/HP-03-mobile-375px.png), [320px reflow](screenshots/HP-03-reflow-320px.png), [200% zoom](screenshots/HP-03-zoom-200.png), [400% zoom](screenshots/HP-03-zoom-400.png)                                                                                                               |
| HP-04 | Apply Extra Large text, increased text spacing, High Contrast and Simple View individually, then enable all four preferences together                              | Home should respond to each preference without losing essential content or navigation functionality                                                      | All four preferences produced the expected visual changes. The hero content, navigation actions and feature cards adapted to the individual and combined settings without visible overlap                                                                                                                                                     | PASS   | [Extra large text](screenshots/HP-04-extra-large-text.png), [Text spacing](screenshots/HP-04-text-spacing.png), [High contrast](screenshots/HP-04-high-contrast.png), [Simple View](screenshots/HP-04-simple-view.png), [Combined preferences](screenshots/HP-04-combined-preferences.png)                       |
| HP-05 | Run Lighthouse Accessibility and inspect the document title, language, heading hierarchy, semantic elements and decorative image attributes using browser DevTools | The page should have a meaningful title, declared language, logical heading hierarchy, semantic landmarks and appropriate treatment of decorative images | Lighthouse returned an accessibility score of 100/100 with 21 passed audits. The page title was Home \| 4Learn and the document language was en-GB. One H1 and three H2 headings were identified, alongside semantic header, navigation, main and footer elements. The decorative hero image loaded correctly and used an empty alt attribute | PASS   | [Lighthouse](screenshots/HP-05-lighthouse-desktop.png), [Combined preferences](screenshots/HP-04-combined-preferences.png), [Semantic structure](screenshots/HP-05-semantic-structure.png), [Image accessibility](screenshots/HP-05-image-accessibility.png), [Lighthouse report](HP-05-lighthouse-desktop.html) |

## Observations and limitations

- The Home page adapted to narrow viewport widths by
  rearranging the hero content, navigation actions and
  feature cards.

- All four accessibility preferences were evaluated
  individually and in combination.

- The hero illustration is decorative and uses an empty
  alt attribute because it does not provide information
  required to understand or use the page.

- Lighthouse returned an accessibility score of 100/100.
  However, the report identified ten additional items
  requiring manual evaluation. The automated score does
  not establish full WCAG 2.2 AA conformance.

- The application-provided text spacing preference was
  tested, but this alone does not establish conformance
  with WCAG 2.2 SC 1.4.12.

- Responsive testing was carried out using browser device
  emulation rather than physical mobile devices.

- Testing was limited to Microsoft Edge on Windows.

- The Lessons route remained a placeholder in the tested
  version. Navigation was verified, but lesson functionality
  and progress-dependent Home content were outside the
  scope of these tests.

## Issues and improvements

No issues requiring corrective changes were identified
within the completed Home page checks.

Further cross-browser, assistive technology and integrated
application testing would provide broader accessibility
coverage.
