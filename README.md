# RT2Pro – 4Learn

Collaborative MSc project for Responsible Technology 2 at the University of Hertfordshire, focusing on accessible and responsible web development.

## Project Overview

**4Learn** is a small, accessible educational web application designed to help adults develop confidence with everyday digital skills.

The platform is designed around short, practical lessons covering topics such as:

- Online Safety
- Privacy
- Phishing
- Artificial Intelligence (AI)

Users will be able to read lessons, complete interactive quizzes, view their results and track their progress.

The project focuses on creating a simple, accessible and responsible learning experience without requiring users to create an account or provide personal information.

## Target Users

4Learn is designed for adults with basic to intermediate digital skills who use computers or smartphones but may lack confidence in areas such as online safety, privacy, phishing and AI.

The platform is intended to support users with different accessibility and learning needs through short, self-paced lessons and interactive quizzes.

The MVP does not require users to create an account or provide personal information.

## MVP Scope

The 4Learn MVP will provide a simple, accessible learning experience covering four digital-skills topics:

- Online Safety
- Privacy
- Phishing
- Artificial Intelligence (AI)

Each lesson will include:

- A short educational lesson
- Five interactive quiz questions
- Immediate feedback and quiz results

Users will be able to:

- Browse and read lessons
- Complete quizzes
- View their results
- Track their learning progress
- Adjust selected accessibility and personalisation preferences

The MVP will be English-only and will not require user registration or collection of personal information.

## Main User Journey

The main user journey was designed and documented through wireframes created during the project's design process.

**Home → Lesson Library → Lesson View → Quiz → Results → Progress**

The wireframes were used to explore the structure, navigation and user experience before development.

They provide a visual representation of the planned user journey and interface.

The shared application structure is already being developed, so the final implementation may require some adjustments to the original wireframes.

## Technology

4Learn is developed using:

- **HTML5** – page structure and content
- **CSS3** – styling, responsive design and accessibility
- **Vanilla JavaScript (ES Modules)** – interactive functionality and application logic
- **localStorage** – planned client-side storage for learning progress, quiz results and selected preferences
- **GitHub** – version control and collaborative development
- **Figma** – wireframes and interface design

The project intentionally avoids unnecessary frameworks and complex backend infrastructure for the MVP.

There is no React, Next.js, backend or database in the current project.

## Accessibility

Accessibility is a core consideration throughout the development of 4Learn.

The interface is designed to support users with different accessibility and learning needs and to follow WCAG 2.2 AA principles where applicable.

Key considerations include:

- Clear and consistent navigation and page structure
- Readable typography and appropriate text sizing
- Sufficient colour contrast
- Visible keyboard focus states
- Responsive design for different screen sizes
- Avoiding colour as the only way to communicate important information
- Support for text resizing and browser zoom
- Accessibility and personalisation options such as text size, high contrast and simplified view, where implemented

Accessibility settings are intended to enhance the experience rather than being required to make the default interface usable.

The shared foundation already includes semantic page structure, a skip link, keyboard focus handling and accessible breadcrumb navigation.

Further accessibility features will be added and tested during module development.

## Responsible Technology and Privacy

4Learn follows responsible technology principles by prioritising user control, transparency and minimal data collection.

- No user account or registration is required for the MVP.
- The application does not require users to provide personal information.
- Learning progress, quiz results and selected preferences are intended to be stored locally on the user's device.
- Users should have control over their stored data and preferences.
- The application should explain when information is stored locally and avoid unnecessary data collection.

**Important for development:** Browser storage must follow the agreed privacy approach. Do not automatically save learning progress or preferences before the appropriate user choice has been implemented.

## Project Modules

The 4Learn MVP is divided into three main functional modules.

### Lessons

Provides the lesson library and individual lesson content covering the four digital-skills topics.

### Quizzes

Provides interactive quizzes linked to each lesson, including question answering, feedback and quiz results.

### Progress & Personalisation

Provides learning progress tracking and selected accessibility and personalisation features, including preferences such as text size, high contrast and simplified view where implemented.

Each module is designed to be developed as an identifiable area of contribution while sharing the common application foundation.

## Design Approach

4Learn follows a simple, accessible and user-focused design approach.

The design focuses on:

- **Simplicity** – keeping navigation and interactions straightforward
- **Consistency** – using a shared visual style, layout and reusable interface patterns
- **Accessibility** – considering accessibility throughout the design and development process
- **User Control** – allowing users to learn at their own pace and control relevant preferences
- **Clear Feedback** – providing understandable feedback when users complete actions such as quizzes
- **Responsive Design** – supporting both desktop and mobile screen sizes
- **Responsible Technology** – minimising unnecessary data collection and giving users clear information and control

## Team

The RT2Pro project team consists of:

- Franz-Josef Ayestaran
- Daniel Lubiejewski
- Temitope Olowosale

Individual module ownership, development contributions and GitHub activity will be documented as the project progresses.

The shared application foundation has been developed by Daniel, who will continue maintaining and improving it while the other modules are being built.

---

## Shared Foundation – Current Development Status

The shared foundation is now ready for the team to begin developing individual features.

It currently provides:

- The main HTML application structure
- Shared header and primary navigation
- Responsive layout and common CSS styling
- Design tokens for consistent colours and typography
- Hash-based routing
- Parameterised lesson and quiz routes
- Breadcrumb navigation
- Basic handling of unknown routes (404)
- Skip link and keyboard focus management
- Centralised English interface text
- A separate file for registering feature routes

The foundation has undergone initial functional, responsive and accessibility checks, including manual router tests RT-01 to RT-14.

**This does not mean the entire application is finished.**

The lesson, quiz and progress pages currently use temporary placeholder views.

Daniel will continue making improvements to the foundation alongside the team's module development.

There is no need for other team members to wait until every small foundation improvement is completed before starting their own work.

---

## Project Structure

The project uses a modular JavaScript structure to keep functionality organised and maintainable.

The shared foundation has been set up so the different parts of the application can be developed separately and connected later.

```text
RT2Pro/
│
├── index.html
├── README.md
│
├── src/
│   ├── main.js
│   │
│   ├── components/
│   │   ├── header.js
│   │   └── breadcrumbs.js
│   │
│   ├── core/
│   │   ├── router.js
│   │   └── register-feature-routes.js
│   │
│   ├── features/
│   │   ├── lessons/
│   │   ├── quiz/
│   │   └── progress/
│   │
│   ├── i18n/
│   │   └── en.js
│   │
│   └── styles/
│       ├── tokens.css
│       ├── base.css
│       └── layout.css
│
└── docs/
    └── Tests/
```

### What the main files do

| File or folder                        | Purpose                                                   |
| ------------------------------------- | --------------------------------------------------------- |
| `index.html`                          | Main HTML structure of the application                    |
| `src/main.js`                         | Starts the application and connects its shared components |
| `src/components/`                     | Reusable shared interface components                      |
| `src/core/router.js`                  | Handles navigation, URL matching and page changes         |
| `src/core/register-feature-routes.js` | Connects feature modules to the router                    |
| `src/features/lessons/`               | Lesson library and lesson content                         |
| `src/features/quiz/`                  | Questions, quizzes, feedback and results                  |
| `src/features/progress/`              | Learning progress and related features                    |
| `src/i18n/en.js`                      | Central location for English interface text               |
| `src/styles/`                         | Shared colours, layout and styling                        |
| `docs/Tests/`                         | Test notes, results and screenshots                       |

The folders under `src/features/` have been prepared for the team's individual modules.

They are currently empty apart from placeholder files.

---

## Running the Project Locally

The application uses vanilla JavaScript ES Modules, so it should be opened through a local development server rather than directly from the file system.

### 1. Clone the repository

```bash
git clone https://github.com/lubiejewskidaniel/RT2Pro.git
```

Open the `RT2Pro` folder in VS Code.

### 2. Install Live Server

In VS Code, open Extensions and install **Live Server** if you do not already have it.

No `npm install` is needed for the current application.

### 3. Start the application

Right-click `index.html` and select **Open with Live Server**.

The application should open in your browser.

For example:

```text
http://127.0.0.1:5000/
```

Your port may be different depending on your Live Server settings.

### 4. Check the navigation

You should be able to move between:

- Home
- Lessons
- My Progress
- Settings

The following routes are also available for development and integration:

```text
#home
#lessons
#lesson/online-safety
#quiz/online-safety
#progress
#settings
```

The lesson and quiz routes currently display temporary content. This is intentional.

An invalid address such as `#something` should display the Page Not Found view.

**Current limitation:** A route such as `#lesson/anything` will also display a temporary lesson view. The router currently checks the URL structure, not whether the requested lesson exists.

Content validation will be added when the actual lesson and quiz data are connected.

---

## Development and Collaboration

We are working on the same application, so keeping changes organised is important.

The goal is to let everyone develop their own features without accidentally breaking the shared application.

### 1. Shared Foundation Ownership

Daniel is responsible for maintaining the shared foundation.

The following files and folders should not be edited by other team members without discussing the proposed changes with Daniel first:

```text
index.html

src/main.js

src/components/

src/core/router.js

src/i18n/en.js

src/styles/
```

This includes changes to the header, navigation, router, breadcrumbs, shared CSS, design tokens and global application behaviour.

**The one exception is:**

```text
src/core/register-feature-routes.js
```

This file is intended for connecting completed feature modules to the application.

Team members may update it when connecting their own modules, but changes should be coordinated to avoid merge conflicts or accidentally replacing another person's route registration.

Please do not use this exception as a reason to change unrelated routes or shared application logic.

If you think something in the foundation needs changing, just raise it in the group. Daniel can review it and make the change where needed.

This is not intended to restrict anyone's contribution. It is simply to avoid several people changing the same core files at once.

### 2. Working on Your Own Module

Team members can start developing their assigned features immediately.

Please keep feature-specific code inside the relevant folder:

```text
src/features/lessons/
src/features/quiz/
src/features/progress/
```

For example, work on the quiz system should mainly remain inside `src/features/quiz/`.

There is no need to modify the shared router or rebuild the header and navigation for each feature.

Each feature should work with the existing layout rather than creating its own separate application structure.

If your module needs new shared text, CSS or another change outside your folder, discuss it with Daniel first.

### 3. Connecting Your Module to the Router

All feature routes are registered in:

```text
src/core/register-feature-routes.js
```

This file currently contains temporary views.

For example, the application already recognises:

```text
#lesson/online-safety
#quiz/phishing
```

The router passes the part after `lesson/` or `quiz/` to the relevant rendering function as `params.slug`.

Once your module is ready, its temporary view can be replaced with the real implementation.

A simple example of a feature rendering function would be:

```javascript
export function renderLesson(appView, params) {
	const title = document.createElement("h1");
	title.textContent = `Lesson: ${params.slug}`;

	appView.replaceChildren(title);
}
```

This is only an example of the expected integration approach, not the final lesson implementation.

When connecting the module, the feature registration file would import the rendering function and call it from the appropriate route:

```javascript
import { renderLesson } from "../features/lessons/lesson-view.js";

registerRoute(
	"lesson/:slug",
	(params) => renderLesson(appView, params),
	en.navigation.lessons,
);
```

The example assumes your module exports `renderLesson()` from `lesson-view.js`. You can organise files inside your own feature folder as needed, provided the integration is clear.

**Please remember:**

- Keep the shared router unchanged.
- Use the existing `appView` container.
- Use the route parameters passed to your rendering function.
- Do not recreate the whole page, header or footer inside your module.
- Avoid changing routes belonging to other modules.
- Coordinate edits to `register-feature-routes.js` with the team.

The same general approach applies to quiz and progress views.

### 4. Shared Styling

The common application styles are already available in:

```text
src/styles/tokens.css
src/styles/base.css
src/styles/layout.css
```

Please use the existing design as a starting point.

The application currently uses a dark background, gold accents, cream headings and clear body text.

Avoid introducing completely different colours, fonts or layouts for individual modules.

Feature-specific styling can be added within your own module folder where appropriate. Keep it scoped to your feature so it does not unexpectedly affect other parts of the application.

Changes to the shared CSS should be discussed with Daniel.

### 5. Interface Text

Common interface text is stored in:

```text
src/i18n/en.js
```

We are keeping text centralised to make the application easier to maintain and support possible localisation in the future.

The MVP is English-only.

If your module needs additional shared labels, buttons or messages in `en.js`, let Daniel know what needs adding.

You can keep lesson content and quiz questions in dedicated data files inside your own feature folder, rather than mixing educational content into the shared interface text file.

### 6. Git Branches and Pull Requests

Please work on your own branch rather than making changes directly to the shared foundation branch.

Start by updating your local copy of the shared foundation:

```bash
git switch feat/shared-foundation
git pull origin feat/shared-foundation
```

Then create a branch for your feature.

For example:

```bash
git switch -c feat/quiz-module
```

Work on your module, test it and make clear commits.

When ready, push your branch:

```bash
git push -u origin feat/quiz-module
```

Then open a pull request targeting `feat/shared-foundation` for review and integration.

The branch names above are examples. Choose a name that matches the feature you are working on.

Please do not merge changes into the shared foundation without review and agreement.

If another team member has updated the foundation while you were developing your module, bring those changes into your feature branch before integration and check that your work still functions correctly.

### 7. Commit Convention

The project follows the Conventional Commits standard to maintain a clear and professional Git history.

Common commit prefixes:

| Prefix      | Usage                                             |
| ----------- | ------------------------------------------------- |
| `feat:`     | New feature implementation                        |
| `fix:`      | Bug fixes                                         |
| `refactor:` | Code restructuring without changing functionality |
| `chore:`    | Configuration or organisational changes           |
| `docs:`     | Documentation updates                             |
| `test:`     | Test-related changes                              |

Examples:

```bash
feat: add quiz results page
fix: correct progress calculation
docs: update README for MVP delivery
refactor: simplify lesson navigation
chore: update project configuration
test: add quiz validation tests
```

Commit messages should be clear, descriptive and focused on one logical change.

Implementation changes, tests and documentation should be committed separately where practical.

Each team member is expected to make identifiable contributions through their own GitHub commits and pull requests where appropriate.

### 8. Testing Your Work

Please test your feature before asking for integration.

At a minimum, check that:

- The feature displays the expected content.
- Its navigation works correctly.
- No JavaScript errors appear in the browser Console.
- The feature works with the shared layout.
- It can be used with a keyboard.
- It remains usable on smaller screens.
- It does not break other parts of the application.

If your change affects existing functionality, repeat the relevant checks to make sure nothing has stopped working.

This is called **regression testing**.

Test notes and useful screenshots should be saved under `docs/Tests/`, following the existing documentation approach.

The shared foundation already has documented router tests RT-01 to RT-14. Feature-specific tests can be organised separately.

### 9. Communication

We are a small team, so there is no need to make the development process unnecessarily complicated.

However, communication is important when different features depend on each other.

Please use the group chat for quick updates, questions and decisions, with important agreements also recorded in the appropriate project documentation or agreed university communication channel.

In particular, let the team know when:

- You are ready to connect your module.
- You need a change to shared code.
- You have found a bug in the foundation.
- Your feature depends on another person's work.
- You are planning to modify the shared route registration file.

The aim is to keep everyone moving without creating unnecessary conflicts.

---

## Current Limitations and Planned Integration Work

The shared foundation is functional, but some areas will still need work as the project develops.

These include:

- Replacing temporary lesson, quiz and progress views with actual modules.
- Validating lesson and quiz identifiers against real content data.
- Replacing temporary breadcrumb labels with proper lesson titles.
- Connecting quiz results and progress tracking.
- Implementing the agreed browser storage and privacy controls.
- Completing the planned accessibility and personalisation features.
- Carrying out further integration and accessibility testing.

Daniel will continue maintaining the foundation while the other team members work on their assigned modules.

Where an issue depends on a particular feature, it can be addressed during integration rather than delaying everyone's work.

## Project Documentation

Detailed project documentation is maintained separately from the README.

The documentation records the project's design decisions, user needs, accessibility considerations, responsible technology principles, technical approach, development process and project limitations.

The README provides an overview of the project and practical guidance for the team, while the detailed documentation provides supporting information about how the project was designed and developed.

Current shared foundation test notes and screenshots can be found in:

```text
docs/Tests/
```

## Future Enhancements

The following features are outside the current MVP scope but could be considered for future development:

- Multilingual support and localisation
- Additional digital-skills lessons and quizzes
- More advanced progress and learning features
- Expanded personalisation and accessibility options
- Potential development of the platform as a SaaS solution for organisations and workplace training

These features are not required for the current MVP and would be considered based on future requirements, available time and user needs.
