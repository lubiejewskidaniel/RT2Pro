# 4Learn – Router Testing

**Test date:** 3 December 2026  
**Environment:** Windows, Microsoft Edge, VS Code Live Server  
**Branch:** `feat/shared-foundation`

## 1. Purpose

These checks cover the initial implementation of the 4Learn hash-based router.
The tests examine navigation between registered views, active navigation indicators, keyboard focus management, skip link behaviour and browser history.
This is an initial functional and accessibility check. Parameterised routes, unknown route handling and breadcrumbs have not yet been implemented.

## 2. Test Results

| Test ID | Test                              | Expected Result                                                                                                                                                   | Status |
| ------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| RT-01   | Navigation state                  | Selecting Lessons displays the correct view, page title and active navigation link                                                                                | Pass   |
| RT-02   | Focus management                  | Changing routes moves keyboard focus to the main content                                                                                                          | Pass   |
| RT-03   | Skip link                         | Activating the skip link moves focus to the main content without changing the current route                                                                       | Pass   |
| RT-04   | Browser history                   | Back and Forward restore the correct views and navigation states                                                                                                  | Pass   |
| RT-05   | Initial page focus                | Opening the application does not automatically move focus to the main content                                                                                     | Pass   |
| RT-06   | Unknown route                     | An invalid URL displays the 404 page, explanation and Return to Home link while keeping the original URL                                                          | Pass   |
| RT-07   | Return to Home                    | The link returns to the Home view, updates the URL to #home and highlights Home in the navigation                                                                 | Pass   |
| RT-08   | Parameterised lesson route        | The lesson identifier is correctly passed to the view, with the expected URL and page title                                                                       | Pass   |
| RT-09   | Parameterised quiz route          | The quiz identifier is correctly passed to the view, with the expected URL and page title                                                                         | Pass   |
| RT-10   | Main page breadcrumbs             | Breadcrumbs display correctly on the main sections, identify the current page using aria-current, have an accessible navigation label and allow returning to Home | Pass   |
| RT-11   | Lesson breadcrumbs                | The lesson page displays Home / Lessons / online safety and allows navigation back to the Lessons library                                                         | Pass   |
| RT-12   | Quiz breadcrumbs                  | The quiz page displays Home / Lessons / phishing / Quiz and allows navigation back to the relevant lesson                                                         | Pass   |
| RT-13   | Unknown route breadcrumbs         | The 404 page displays Home / Page not found and allows returning to Home, where breadcrumbs are hidden                                                            | Pass   |
| RT-14   | Route integration regression test | All seven routes continue to display correctly after moved feature registration out of main.js. Breadcrumbs remain functional and no JavaScript errors.           | Pass   |

## 3. Evidence

| Evidence ID | File                                            | Description                                                                       |
| ----------- | ----------------------------------------------- | --------------------------------------------------------------------------------- |
| RT01        | `screenshots/RT01-navigation-state.png`         | Lessons view with the correct URL, page title and active navigation state         |
| RT02        | `screenshots/RT02-focus-management.png`         | My Progress view showing focus on `main-content`                                  |
| RT03        | `screenshots/RT03-skip-link.png`                | Skip link verification showing the correct focus and unchanged route              |
| RT06        | `screenshots/RT06-unknown-route.png`            | Invalid route showing the 404 page and Return to Home link                        |
| RT08        | `screenshots/RT08-parameterised-lesson.png`     | Lesson route showing the correct identifier and no JavaScript errors              |
| RT09        | `screenshots/RT09-parameterised-quiz.png`       | Quiz route showing the correct identifier and no JavaScript errors                |
| RT10        | `screenshots/RT10-breadcrumb-accessibility.png` | Settings page showing the breadcrumb navigation and its accessible HTML structure |
| RT11        | `screenshots/RT11-lesson-breadcrumbs.png`       | Lesson page showing Home / Lessons / online safety                                |
| RT12        | `screenshots/RT12-quiz-breadcrumbs.png`         | Quiz page showing Home / Lessons / phishing / Quiz                                |
| RT13        | `screenshots/RT13-404-breadcrumbs.png`          | Unknown route showing Home / Page not found and the return link                   |

## 4. Observations and Limitations

The initial tests confirmed that navigation state, page titles and keyboard focus were updated after route changes.
The initial page focus check also showed that the focus state could change following mouse interaction. No automatic focus movement was observed during the final check. Further testing is required for unknown routes, parameterised navigation, breadcrumbs and integration with the learning modules.

The breadcrumb component was tested across the main application sections, lesson and quiz routes, and the 404 page. The checks covered navigation behaviour, semantic HTML, accessible labelling and identification of the current page. Lesson names are currently derived from URL identifiers. These will need to be replaced with the actual lesson titles when the learning content is integrated.

Following the refactoring of route registration, I carried out a manual regression test to check whether the existing navigation still worked. All seven routes displayed the expected content, breadcrumbs updated correctly and no JavaScript errors were found. The feature views are still temporary placeholders. The actual lesson, quiz and progress modules will be connected during team development later.
