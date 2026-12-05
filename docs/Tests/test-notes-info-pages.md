# Informational Pages – Accessibility Test Notes

## Test Setup

- **Date:** 5 December 2026
- **Browser:** Microsoft Edge (Chromium 158)
- **Environment:** Local development server (`127.0.0.1:5000`)
- **Tools:** Lighthouse 13.5.0, browser DevTools, Windows Narrator and manual testing
- **Pages tested:** About, Accessibility Statement, Privacy & Storage
- **Scope:** Shared Foundation – informational pages and navigation

## Test Results

| ID    | Test                                 | Result         | Main finding                                                      |
| ----- | ------------------------------------ | -------------- | ----------------------------------------------------------------- |
| IF-01 | Lighthouse accessibility             | PASS           | All three pages scored 100/100                                    |
| IF-02 | Keyboard navigation                  | PASS           | Skip Link, Tab order and visible focus worked correctly           |
| IF-03 | Focus and scrolling after navigation | PASS after fix | The page initially stayed scrolled down after changing routes     |
| IF-04 | Reflow at 400% zoom                  | PASS           | No clipped content, overlapping or horizontal scrolling observed  |
| IF-05 | Text spacing                         | PASS           | All three pages remained readable with increased spacing          |
| IF-06 | Browser Back / Forward               | PASS           | Page content, breadcrumbs and navigation states updated correctly |
| IF-07 | Windows Narrator                     | PASS           | No issues noticed during a basic screen reader check              |

## IF-01 – Lighthouse

I ran Lighthouse Accessibility on all three informational pages using Desktop mode. Each page scored **100/100**, with 19 passed audits and 10 items recommended for manual checking.

No problems were reported by the automated checks.

**Evidence:**

- `IF-01-about-lighthouse.html`
- `IF-01-accessibility-lighthouse.html`
- `IF-01-privacy-lighthouse.html`

## IF-02 – Keyboard Navigation

I checked keyboard navigation using Tab, Shift + Tab and Enter.

The Skip Link appeared when focused and moved focus to `#main-content` when activated. I confirmed this in DevTools. Pressing Tab afterwards moved to the Home breadcrumb rather than returning to the header.

I also checked the full Tab order on all three pages. Focus remained visible on the links, and reverse navigation worked as expected.

**Evidence:**

- `screenshots/IF-02-skip-link-focus.png`
- `screenshots/IF-02-breadcrumb-focus.png`
- `screenshots/IF-02-main-content-focus.png`

## IF-03 – Focus and Scroll Management

**Problem found:** When I used the footer links to change pages, keyboard focus moved correctly to `#main-content`, but the page sometimes stayed scrolled partway down. This meant the heading and beginning of the new page were not visible.

**What I changed:** I updated the router to use `focus({ preventScroll: true })` and `window.scrollTo(0, 0)` after changing routes.

**Retest:** The new page opened at the top, and focus still moved to `#main-content`. The problem was no longer observed in the retested scenario.

**Evidence:**

- `screenshots/IF-03-route-focus-accessibility.png`
- `screenshots/IF-03-route-focus-privacy.png`
- `screenshots/IF-03-route-focus-about.png`
- `screenshots/IF-03-scroll-position-before-fix.png`
- `screenshots/IF-03-router-code-before-fix.png`
- `screenshots/IF-03-route-focus-scroll-after-fix.png`

## IF-04 – Reflow at 400% Zoom

I increased the browser zoom to 400% and checked all three pages.

The content remained readable, with no overlapping elements, clipped text or horizontal scrolling. The navigation and footer links were still accessible.

**Evidence:**

- `screenshots/IF-04-about-reflow-400.png`
- `screenshots/IF-04-accessibility-reflow-400.png`
- `screenshots/IF-04-privacy-reflow-400.png`

## IF-05 – Text Spacing

I used DevTools to increase line height (1.5), paragraph spacing (2em), letter spacing (0.12em) and word spacing (0.16em).

I checked all three pages after applying these changes. The text remained readable, and I did not notice any overlapping, clipped content or loss of functionality.

**Evidence:**

- `screenshots/IF-05-about-text-spacing.png`
- `screenshots/IF-05-accessibility-text-spacing.png`
- `screenshots/IF-05-privacy-text-spacing.png`

## IF-06 – Browser Back / Forward

After fixing the router, I checked whether browser history navigation still worked.

I moved between About, Accessibility Statement and Privacy & Storage, then used the browser's Back and Forward controls. The correct pages loaded, breadcrumbs and active footer links updated, and the beginning of each page remained visible.

**Evidence:** Manual observations recorded during the test. No additional screenshot was taken.

## IF-07 – Windows Narrator

I also carried out a basic check using Windows Narrator, the screen reader built into Windows.

I did not notice any problems with the page content or navigation during this check. The pages appeared to work as expected when using the screen reader.

**Evidence:** Manual testing with Windows Narrator. No screenshot was taken.

## Limitations

These tests were carried out in Microsoft Edge on a local development server, so the results may differ in other browsers or on other devices.

Although the pages scored 100/100 in Lighthouse, automated checks cannot identify every accessibility issue. I also did not measure the effective viewport width during the 400% zoom test, so I cannot confirm that it exactly matched the 320 CSS px condition in WCAG 2.2 SC 1.4.10.

The Windows Narrator check was a basic manual review rather than a full screen reader evaluation. Other screen readers, browsers and devices have not been tested.

These results therefore show how the informational pages performed under the conditions tested, rather than proving full WCAG 2.2 AA conformance.
