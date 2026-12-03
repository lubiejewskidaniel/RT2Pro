# 4Learn – Initial CSS and Accessibility Checks

**Test date:** 1 December 2026  
**Environment:** Windows, Microsoft Edge, VS Code Live Server  
**Branch:** `feat/shared-foundation`

## 1. Purpose

These checks cover the first implementation of the shared CSS foundation, using `tokens.css` and `base.css`.
The aim was to confirm that the agreed colours and typography were applied correctly, keyboard focus remained visible, the skip link appeared when focused, and the page remained readable when enlarged. These are initial manual checks rather than a full WCAG 2.2 AA evaluation. Responsive layout, additional components and user-controlled accessibility settings will be tested separately as development progresses.

## 2. Test Results

| Test ID | Test                 | Expected Result                                                      | Status |
| ------- | -------------------- | -------------------------------------------------------------------- | ------ |
| CS-01   | CSS loading          | Dark background, light text and gold links are displayed correctly   | Pass   |
| CS-02   | Keyboard focus       | Navigation links show a visible focus outline when reached using Tab | Pass   |
| CS-03   | Skip link visibility | Skip link remains visually hidden until it receives keyboard focus   | Pass   |
| CS-04   | Browser zoom         | Text remains readable at 200% zoom without overlapping other content | Pass   |
| CS-05   | Colour contrast      | All six agreed text/background combinations meet WCAG AA 4.5:1       | Pass   |

## 3. Evidence

| Evidence ID | File                                    | Description                                                      |
| ----------- | --------------------------------------- | ---------------------------------------------------------------- |
| CSS01       | `screenshots/CSS01-base-styling.png`    | Initial application shell with the shared colour palette applied |
| CSS02       | `screenshots/CSS02-keyboard-focus.png`  | Visible focus indicator on a navigation link                     |
| CSS03       | `screenshots/CSS03-skip-link.png`       | Skip link displayed after receiving keyboard focus               |
| CSS04       | `screenshots/CSS04-browser-zoom.png`    | Application viewed at 200% browser zoom                          |
| CSS04       | `screenshots/CSS05-colour-contrast.png` | Contrast meet WCAG criteria                                      |

## 4. Observations and Limitations

The initial checks did not reveal any problems with the four behaviours tested.
However, the application still uses a basic layout without the planned responsive styling. Passing the 200% zoom check does not demonstrate full reflow compliance.
Further testing is needed for smaller viewports, 400% zoom, text spacing, colour contrast across complete interface components and reduced-motion preferences, etc.
