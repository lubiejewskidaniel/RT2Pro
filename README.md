# RT2Pro -- 4Learn

Collaborative MSc project for Responsible Technology 2 at the University of Hertfordshire, focusing on accessible and responsible web development.

## Project Overview

**4Learn** is a small, accessible educational web application designed to help adults develop confidence with everyday digital skills.

The platform is designed around short, practical lessons including topics
such as:

-   Online safety
-   Privacy
-   Phishing
-   Artificial Intelligence (AI)

Users will be able to read lessons, complete interactive quizzes, view their results and track their progress.

The project focuses on creating a simple, accessible and responsible learning experience without requiring users to create an account or provide personal information.

## Target Users

4Learn is deisgned for with basic to intermediate digital skills who use computers or smartphones but may lack confidence in areas online safety, privacy, phishing and AI.

The platform is intended to support users with different accessibility and learning needs through short, self-paced lessons and interactive quizzes.

The MVP does not require users to create  an account or provide personal information.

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

## Technology

4Learn is developed using:

- HTML5         - page structure and content
- CSS3          - styling, responsive design and accessibility
- Vanilla JavaScript (ES Modules) – interactive functionality and application logic
- localStorage  – client-side storage for learning progress, quiz results and selected preferences
- GitHub        – version control and collaborative development
- Figma         – wireframes and interface design

The project intentionally avoids unnecessary frameworks and complex backend infrastructure for the MVP.

## Accessibility

Accessibility is a core consideration throughout the development of 4Learn. 
The interface is designed to support users with different accessibility and learning needs and to follow WCAG 2.2 AA principles where applicable.

Key considerations include:
- Clear and consistent navigation and page structure.
- Readable typography and appropriate text sizing.
- Sufficient colour contrast.
- Visible keyboard focus states.
- Responsive design for different screen sizes.
- Avoiding colour as the only way to communicate important information.
- Support for text resizing and browser zoom.
- Accessibility and personalisation options such as text size, high contrast and simplified view, where implemented.

Accessibility settings are intended to enhance the experience rather than being required to make the default interface usable.

## Responsible Technology and Privacy

4Learn follows responsible technology principles by prioritising user control, transparency and minimal data collection.
- No user account or registration is required for the MVP.
- The application does not require users to provide personal information.
- Learning progress, quiz results and selected preferences are stored locally on the user's device where applicable.
- Users should have control over their stored data and preferences.
- The application explains when information is stored locally and avoids unnecessary data collection.


## Project Modules

The 4Learn MVP is divided into three main functional modules:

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

- **Simplicity** – keeping navigation and interactions straightforward.
- **Consistency** – using a shared visual style, layout and reusable interface patterns.
- **Accessibility** – considering accessibility throughout the design and development process.
- **User Control** – allowing users to learn at their own pace and control relevant preferences.
- **Clear Feedback** – providing understandable feedback when users complete actions such as quizzes.
- **Responsive Design** – supporting both desktop and mobile screen sizes.
- **Responsible Technology** – minimising unnecessary data collection and giving users clear information and control.

## Team

The RT2Pro project team consists of:

-   Franz-Josef Ayestaran
-   Daniel Lubiejewski
-   Temitope Olowosale

Individual module ownership, development contributions and GitHub activity will be documented as the project progresses.

## Project Structure

The project uses a modular JavaScript structure to keep functionality organised and maintainable.

The project structure will be documented and updated as development progresses.

## Running the Project

Instructions for running 4Learn locally will be added once the project setup and shared foundation have been finalised.

The application is being developed as a client-side web application using HTML, CSS and vanilla JavaScript (ES Modules).

## Development and Collaboration

The project is developed collaboratively using GitHub for version control and team development.

### Commit Convention

The project follows the Conventional Commits standard to maintain a clear and professional Git history.

Common commit prefixes:

  Prefix        Usage
  ------------- ---------------------------------------------------
  `feat:`       New feature implementation
  `fix:`        Bug fixes
  `refactor:`   Code restructuring without changing functionality
  `chore:`      Configuration or organisational changes
  `docs:`       Documentation updates
  `test:`       Test-related changes

Examples:

``` bash
feat: add quiz results page
fix: correct progress calculation
docs: update README for MVP delivery
refactor: simplify lesson navigation
chore: update project configuration
test: add quiz validation tests
```

Commit messages should be clear, descriptive and focused on one logical change.

Each team member is expected to make identifiable contributions through their own GitHub commits and pull requests where appropriate.

## Project Documentation

Detailed project documentation is maintained separately from the README.

The documentation records the project's design decisions, user needs, accessibility considerations, responsible technology principles, technical approach, development process and project limitations.

The README provides a concise overview of the project, while the detailed documentation provides supporting information about how the project was designed and developed.

## Future Enhancements

The following features are outside the current MVP scope but could be considered for future development:

- Multilingual support and localisation
- Additional digital-skills lessons and quizzes
- More advanced progress and learning features
- Expanded personalisation and accessibility options
- Potential development of the platform as a SaaS solution for organisations and workplace training

These features are not required for the current MVP and would be considered based on future requirements, available time and user needs.