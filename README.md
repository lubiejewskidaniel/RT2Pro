# 4Learn – Accessible Digital Learning

A collaborative MSc Software Engineering project developed for the Responsible Technology 2 (7WCM2028) module at the University of Hertfordshire.

## Live Application

**[Launch 4Learn](https://lubiejewskidaniel.github.io/RT2Pro/)**

The application is hosted on GitHub Pages and can be accessed directly through a web browser. No installation or registration is required.

## Project Overview

4Learn is an educational web application designed to help adults build confidence in using everyday digital technology.

The application combines short lessons, interactive quizzes and learning progress tracking with accessibility and privacy controls. Our aim was to create a simple learning experience that considers different levels of digital confidence and accessibility needs.

The project covers four topics:

- Online Safety
- Privacy
- Phishing
- Artificial Intelligence (AI)

## Target Users

4Learn is intended for adults with basic to intermediate digital skills who want to improve their understanding of everyday digital technology.

Users can learn at their own pace, check their understanding through quizzes and adjust the interface according to their reading and display preferences.

## Implemented Features

- Lesson library covering four digital-skills topics.
- Individual lesson pages with structured educational content.
- Four interactive quizzes containing 20 questions in total.
- Immediate answer feedback and quiz results.
- Learning progress tracking.
- Adjustable text size and text spacing.
- High contrast mode and Simple View.
- Keyboard navigation and focus management.
- Optional browser storage with user-controlled consent.
- Controls for removing saved preferences and learning progress.
- Dedicated About, Accessibility Statement and Privacy & Storage pages.

## Main User Journey

```text
Privacy & Storage Choice
          |
         Home
          |
    Lesson Library
          |
     Lesson Reader
          |
         Quiz
          |
     Quiz Results
          |
      My Progress
```

Settings and informational pages remain accessible through the shared navigation and footer.

## Technology Stack

| Technology         | Purpose                                       |
| ------------------ | --------------------------------------------- |
| HTML5              | Semantic structure and content                |
| CSS3               | Styling, responsive layouts and accessibility |
| Vanilla JavaScript | Application logic and interaction             |
| ES Modules         | Modular application structure                 |
| localStorage       | Optional browser storage                      |
| Figma              | Wireframes and interface design               |
| GitHub             | Version control and collaboration             |
| GitHub Pages       | Application hosting                           |

We chose a lightweight front-end architecture without frameworks, a backend or a database. This kept the project manageable within the assignment scope and allowed the application to be deployed using static hosting.

## Application Architecture

The application is organised around a Shared Application Foundation and three learning feature modules: Lessons, Quiz and Progress.

The shared foundation provides common navigation, styling, routing, accessibility preferences and storage services. This allowed team members to develop their assigned features separately while working within the same application structure.

Hash-based routing supports navigation and direct links without requiring server-side routing configuration.

Interface text is kept in separate English language modules to improve maintainability and support possible future localisation.

## Project Structure

```text
RT2Pro/
|
|-- index.html
|-- README.md
|
|-- src/
|   |-- main.js
|   |
|   |-- assets/
|   |   `-- images/
|   |       `-- home-hero.webp
|   |
|   |-- components/
|   |   |-- about.js
|   |   |-- accessibility-statement.js
|   |   |-- breadcrumbs.js
|   |   |-- footer.js
|   |   |-- header.js
|   |   |-- home.js
|   |   |-- privacy-choice.js
|   |   |-- privacy.js
|   |   `-- settings.js
|   |
|   |-- core/
|   |   |-- preferences.js
|   |   |-- register-feature-routes.js
|   |   |-- router.js
|   |   `-- storage.js
|   |
|   |-- features/
|   |   |-- lessons/
|   |   |   |-- lesson-view.js
|   |   |   |-- lessons-data.js
|   |   |   `-- lessons.js
|   |   |
|   |   |-- progress/
|   |   |   |-- progress-storage.js
|   |   |   `-- progress-view.js
|   |   |
|   |   `-- quiz/
|   |       |-- quiz-data.js
|   |       |-- quiz-view.js
|   |       `-- results-view.js
|   |
|   |-- i18n/
|   |   |-- en.js
|   |   `-- en/
|   |       |-- about.js
|   |       |-- accessibility-statement.js
|   |       |-- common.js
|   |       |-- footer.js
|   |       |-- home.js
|   |       |-- navigation.js
|   |       |-- pages.js
|   |       |-- privacy-choice.js
|   |       |-- privacy.js
|   |       |-- progress.js
|   |       |-- quiz.js
|   |       `-- settings.js
|   |
|   `-- styles/
|       |-- base.css
|       |-- home.css
|       |-- layout.css
|       |-- privacy-choice.css
|       |-- settings.css
|       `-- tokens.css
|
|-- docs/
|   `-- Tests/
|       `-- screenshots/
|
`-- tests/
```

The structure shows the application source files and main supporting directories. Individual documentation files, test screenshots and `.gitkeep` files have been omitted for readability.

### Main Files and Directories

| File or directory                     | Purpose                                          |
| ------------------------------------- | ------------------------------------------------ |
| `index.html`                          | Main application structure                       |
| `src/main.js`                         | Application initialisation                       |
| `src/components/`                     | Shared interface and informational pages         |
| `src/core/router.js`                  | Routing, navigation and focus management         |
| `src/core/register-feature-routes.js` | Registration of learning feature routes          |
| `src/core/preferences.js`             | Accessibility preference management              |
| `src/core/storage.js`                 | Storage consent and browser storage management   |
| `src/features/lessons/`               | Lesson library and educational content           |
| `src/features/quiz/`                  | Quiz questions, interaction, scoring and results |
| `src/features/progress/`              | Learning progress and progress storage           |
| `src/i18n/`                           | Centralised English interface text               |
| `src/styles/`                         | Shared and page-specific styling                 |
| `docs/`                               | Project documentation                            |
| `docs/Tests/`                         | Development test records and supporting evidence |

## Accessibility

Accessibility was considered throughout the development of 4Learn. The application was developed with reference to the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA.

Key accessibility considerations include:

- Semantic HTML and meaningful headings.
- Clear and consistent navigation.
- Visible keyboard focus indicators.
- Skip link and breadcrumb navigation.
- Responsive layouts.
- Readable typography and colour contrast.
- Adjustable text size and text spacing.
- High contrast and Simple View.
- Labelled native form controls.
- Text-based quiz feedback.

Accessibility preferences can be used without agreeing to optional browser storage.

Both manual testing and automated accessibility tools were used during development. However, passing individual accessibility tests does not demonstrate full WCAG conformance.

Full WCAG 2.2 Level AA conformance has not been established.

## Responsible Technology and Privacy

Our approach to responsible technology focused on user control, transparency and avoiding unnecessary data collection.

4Learn does not require users to create an account or provide their name or email address.

Browser storage is used to remember:

- The user's storage choice.
- Accessibility and display preferences, when optional storage is allowed.
- Quiz scores and learning progress, when optional storage is allowed.

Users who decline optional storage can still access lessons, complete quizzes, view their progress during the current visit and adjust accessibility preferences.

Users can change their storage choice through Settings. When consent is withdrawn, the application attempts to remove previously saved preferences and learning progress.

Optional data is stored locally in the browser rather than being sent by the application to a central database.

Further information is available on the Privacy & Storage page within the application.

## Team and Individual Contributions

The project was developed by three MSc Software Engineering students.

### Daniel Lubiejewski – Team Leader

- Project coordination and technical planning.
- Shared Application Foundation and modular architecture.
- Application routing, navigation and breadcrumbs.
- Shared header, footer and responsive styling.
- Home page and informational pages.
- Accessibility preferences and Settings.
- Privacy & Storage Choice and shared storage services.
- Functional and accessibility testing of the Shared Foundation.
- Coordination of module integration and final content refinement.

### Temitope Olowosale

- Initial project documentation.
- Contribution to shared design decisions.
- Review of the Shared Application Foundation.
- Lesson Library and individual lesson views.
- Educational content for all four learning topics.
- Lesson filtering and module integration.

### Franz-Josef Ayestaran

- Wireframes and high-fidelity prototype.
- Contribution to shared design decisions.
- Interactive quizzes and quiz data.
- Answer validation, scoring and feedback.
- Quiz Results.
- My Progress.
- Progress storage and integration with shared storage and routing services.

All three team members contributed to discussions about project scope, accessibility, privacy and interface design.

Individual contributions are supported by the repository's source files, commit history, pull requests and project documentation.

## Development and Collaboration

Development was managed through GitHub using separate feature branches and pull requests.

The Shared Application Foundation was developed first to provide a common structure for the remaining modules. Team members then developed their assigned features before integrating them into the main application.

Our development process included:

- Defined individual responsibilities.
- Modular feature development.
- Descriptive commit messages.
- Pull requests and coordinated integration.
- Functional and accessibility testing.
- Regression checks following changes.
- Team communication through Canvas, WhatsApp and meetings.

We used Conventional Commits-style prefixes to keep the development history clear, including `feat:`, `fix:`, `docs:`, `refactor:`, `chore:` and `test:`.

The planned development phase concluded with the integration of all learning modules and the final refinement of the shared informational pages.

## Running the Application Locally

The application uses JavaScript ES Modules and should be opened through a local web server.

### 1. Clone the repository

```bash
git clone https://github.com/lubiejewskidaniel/RT2Pro.git
cd RT2Pro
```

### 2. Start a local server

Using Python:

```bash
python -m http.server 8080
```

Open the following address in your browser:

http://localhost:8080/

Alternatively, open the project in Visual Studio Code and use the Live Server extension to serve `index.html`.

No npm installation, external project dependencies or build process is required.

## Application Routes

| Route             | View                     |
| ----------------- | ------------------------ |
| `#home`           | Home                     |
| `#lessons`        | Lesson Library           |
| `#lesson/:slug`   | Individual lesson        |
| `#quiz/:slug`     | Interactive quiz         |
| `#progress`       | My Progress              |
| `#settings`       | Settings                 |
| `#about`          | About 4Learn             |
| `#accessibility`  | Accessibility Statement  |
| `#privacy`        | Privacy & Storage        |
| `#privacy-choice` | Privacy & Storage Choice |

Quiz Results are displayed after completing a quiz.

Available lesson identifiers:

- `online-safety`
- `privacy`
- `phishing`
- `ai`

For example:

https://lubiejewskidaniel.github.io/RT2Pro/#lesson/online-safety

## Testing and Evaluation

Testing was carried out throughout development to identify issues before and during integration.

The testing approach included:

- Functional and navigation testing.
- Responsive layout and browser zoom checks.
- Keyboard navigation and focus management.
- Colour contrast verification.
- Accessibility preference testing.
- Privacy and storage testing.
- Basic screen reader testing.
- Lighthouse accessibility evaluation.
- Regression testing.

A total of 61 test cases were documented for the Shared Application Foundation before full application integration.

The Home page and three informational pages achieved Lighthouse accessibility scores of 100/100 during pre-integration testing.

These results relate to the tested pages and conditions and should not be interpreted as evidence of full WCAG conformance.

Development test notes and screenshots are available in:

[docs/Tests/](./docs/Tests/)

The final integrated evaluation focuses on how well the independently developed modules work together, including functionality, accessibility and privacy.

Final evaluation results are to be documented in the individual assessment report and supporting submission materials.

## Deployment

4Learn is deployed through GitHub Pages from the `main` branch.

| Deployment information          | Details                |
| ------------------------------- | ---------------------- |
| Hosting                         | GitHub Pages           |
| Application type                | Static web application |
| Deployment branch               | `main`                 |
| Integrated application baseline | `0b6e1cd`              |
| Deployment date                 | 13 December 2026       |

The application does not require a dedicated application server or database.

**Live application:** https://lubiejewskidaniel.github.io/RT2Pro/

## Current Limitations

4Learn is a university educational prototype rather than a production-ready platform.

Current limitations include:

- English-only interface and educational content.
- Four available learning topics.
- Progress stored locally without synchronisation between devices.
- A single storage choice covering preferences and learning progress.
- Dependence on browser storage availability.
- Limited testing across different browsers and assistive technologies.
- No established full WCAG 2.2 Level AA conformance.
- Limited evaluation involving representative users.

Further testing may identify additional areas for improvement.

## Future Improvements

Possible future improvements include:

- Multilingual support.
- Additional learning topics and quizzes.
- More detailed learning progress and feedback.
- Separate storage choices for preferences and progress.
- Improved handling of browser storage failures.
- Automated regression testing.
- Wider accessibility and assistive technology testing.
- Usability evaluation involving the intended users.

These improvements are outside the current assignment scope.

## Project Documentation

Supporting documentation is available in the [docs](./docs/) directory.

The documentation and GitHub development history provide evidence of architectural decisions, project planning, individual contributions and testing.

Further critical analysis and reflection are provided through the individual assessment reports.

## Academic Context

- **University:** University of Hertfordshire
- **Programme:** MSc Software Engineering
- **Module:** Responsible Technology 2 (7WCM2028)
- **Assignment:** Production of an Accessible Artefact
- **Academic Year:** 2026/27

---

**4Learn – Learn. Practise. Grow.**

Developed as a collaborative university project, 2026.
