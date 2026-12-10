# 4Learn – Project & Design Documentation

## 1. Project Overview

4Learn is a collaborative MSc project developed for the Responsible Technology 2 module at the University of Hertfordshire.

The project focuses on developing an accessible and responsible web application using a lightweight web development approach.

The purpose of 4Learn is to provide adults with a simple and practical way to develop confidence in everyday digital skills.

The application is designed around short lessons and interactive quizzes covering topics including:

- Online safety
- Privacy
- Phishing
- Artificial Intelligence (AI)

The project aims to demonstrate the application of responsible technology principles throughout the design and development process, with particular attention to accessibility, usability, privacy and user control.

## 2. Project Objectives

The main objectives of 4Learn are to:

- Provide short, practical digital-skills lessons.
- Allow users to test their understanding through interactive quizzes.
- Provide clear feedback on quiz performance.
- Allow users to track their learning progress.
- Provide accessibility and personalisation options.
- Avoid unnecessary collection of personal information.
- Create an interface that is simple to understand and use.
- Demonstrate responsible technology and accessible web-development practices.

The project is intentionally kept manageable so that the team can focus on the core learning experience and the requirements of the Responsible Technology 2 module.

## 3. Target Users

The primary target users are adults with basic to intermediate digital skills.

These users may regularly use computers or smartphones but may lack confidence or knowledge in areas such as:

- Online safety
- Privacy
- Recognising phishing attempts
- Understanding AI

The application is intended to support users with different accessibility and learning needs.

Users are not expected to have specialist IT knowledge.

The intended experience is self-paced, allowing users to access lessons, complete quizzes and review their progress without unnecessary pressure.

## 4. MVP Scope

The Minimum Viable Product focuses on the core learning experience.

The planned MVP includes:

- Home page
- Lesson library
- Individual lesson view
- Interactive quizzes
- Quiz results
- Progress tracking
- Selected accessibility and personalisation options
- Responsive use across desktop and mobile devices

The MVP is being developed in English.

Multilingual support has been considered as a possible future enhancement rather than part of the initial MVP.

The project does not currently require:

- User registration
- User accounts
- A complex backend
- An external database
- A business-account system
- Certificates
- Leaderboards
- Timed learning activities

The intention is to keep the MVP focused on accessible, practical learning.

## 5. User Journey

The agreed high-level user journey is:

**Home → Lesson Library → Lesson View → Quiz → Results → Progress**

The wireframes and mockups are supporting evidence of the design process and help communicate the intended user experience before implementation.

## 6. UX Principles

### 6.1 Keep Things Simple

The interface should be easy to understand and should avoid unnecessary complexity.

### 6.2 Consistent Design

The application should use a consistent design system across lessons, quizzes, results and progress.

Navigation, typography, buttons, spacing and interaction patterns should remain consistent.

### 6.3 Accessibility First

Accessibility should be considered during the design and development process rather than added at the end.

The normal interface should be usable without requiring users to activate accessibility settings.

### 6.4 User Control

Users should have control over their learning experience.

Users should be able to change preferences, retry quizzes and manage locally stored information.

### 6.5 Clear Feedback

The application should provide clear feedback following user actions.

Important information should not be communicated through colour alone or through icons without supporting text.

### 6.6 Comfortable Learning

Lessons should be short, practical and self-paced.

The team has intentionally avoided timers, leaderboards and unnecessarily complex scoring for the MVP.

### 6.7 Responsive Experience

The application should support both desktop and mobile users.

The same core functionality should remain available across different screen sizes.

## 7. Visual Design

The team has discussed a visual design direction based on a dark, premium interface with gold accents.

The proposed colour palette includes:

| Purpose | Colour |
|---|---|
| Main background | `#0D0E0F` |
| Secondary background | `#191A1C` |
| Accent / gold | `#E5BC65` |
| Headings | `#F4EBDC` |
| Body text | `#E5E5E5` |

The design aims to maintain sufficient contrast between text and backgrounds.

The team discussed targeting WCAG 2.2 AA contrast requirements, including:

- At least 4.5:1 for normal text.
- At least 3:1 for large text and relevant interface elements.

Colour should not be the only method used to communicate important information.

## 8. Typography

The proposed typography uses:

- **Newsreader** for headings and page titles.
- **Source Sans 3** for lesson content, navigation, buttons and general interface text.

The proposed sizing includes:

- Main lesson text: approximately 18px
- Main headings: approximately 32–36px
- Section headings: approximately 24px
- Navigation and buttons: approximately 16–18px
- Supporting information: approximately 16px

A line height of approximately 1.6 is intended for comfortable reading.

Content should use clear headings, short paragraphs and avoid unnecessarily wide lines of text.

## 9. Accessibility

Accessibility is a central consideration in the project.

The team aims to align the application with WCAG 2.2 AA principles.

Accessibility considerations include:

- Clear navigation
- Keyboard accessibility
- Visible keyboard focus
- Appropriate colour contrast
- Readable typography
- Appropriate text spacing
- Responsive layouts
- Support for browser zoom
- Text resizing and reflow
- Avoiding colour-only communication
- Clear labels and feedback
- Consistent interface patterns

### Personalisation

Selected personalisation options may include:

- Small text
- Default text
- Large text
- High Contrast mode
- Simplified View

These settings are intended to enhance the experience.

They should not be necessary for users to make the default interface accessible.

The design also considers text spacing, zoom and reflow rather than relying solely on the application's own text-size controls.

## 10. Simple View and High Contrast

The team has distinguished between different accessibility needs.

**High Contrast mode** is intended to improve visual contrast for users who need it.

**Simple View** is intended to reduce visual distractions and provide a more straightforward interface.

These are considered separate features rather than treating them as the same accessibility requirement.

## 11. Responsible Technology and Privacy

Responsible technology is an important part of the project.

The application is designed to minimise the amount of information collected from users.

The MVP does not require users to create an account or provide personal information.

Where the application needs to retain information such as:

- Quiz results
- Learning progress
- Accessibility preferences

the planned approach is to use browser `localStorage`.

This keeps the information stored locally in the user's browser and avoids the need for an external database or user account for the MVP.

The application should also make it clear to users when information is being stored locally and provide appropriate control over their preferences and saved information.

## 12. Technical Approach

The project uses a lightweight web-development approach.

The planned technologies are:

- HTML
- CSS
- Vanilla JavaScript
- JavaScript ES Modules
- Browser `localStorage`

The team has deliberately avoided frameworks such as React or Next.js for this project.

The intention is to keep the technical implementation manageable while demonstrating understanding of web development, accessibility and responsible technology.

## 13. Project Structure and Shared Foundation

The team agreed that a shared foundation should be established before individual module development progresses.

The shared foundation is intended to provide common elements such as:

- Page structure
- Navigation
- Design system
- Common styling
- Shared interface patterns
- Common JavaScript structure

This allows individual modules to be developed consistently rather than each team member creating separate versions of common functionality.

## 14. Module Responsibilities

The project is divided into three main functional areas.

### 14.1 Lessons

The Lessons module is responsible for:

- Lesson library
- Lesson content
- Individual lesson views
- Navigation between lessons

### 14.2 Quizzes

The Quizzes module is responsible for:

- Interactive questions
- Answer selection
- Answer feedback
- Quiz completion
- Results

### 14.3 Progress & Personalisation

The Progress & Personalisation module is responsible for:

- Tracking learning progress
- Displaying progress information
- Accessibility settings
- Text-size preferences
- High Contrast mode
- Simple View
- Relevant local storage functionality

Individual module ownership and final contributions will be confirmed and documented as development progresses.

## 15. Design Process

The team has used wireframes and mockups to explore and communicate the intended interface before implementation.

The design process has included consideration of:

- User journey
- Page structure
- Navigation
- Accessibility
- Typography
- Colour
- Responsive design
- User preferences
- Learning flow

The wireframes and mockups are intended to provide supporting evidence of the design process.

The final implementation may differ from the initial designs where technical, accessibility or MVP considerations require changes.

## 16. Figma and Design Limitations

The team identified a limitation with the free version of Figma.

The free plan has a limitation on the number of pages available within a design file.

The team discussed organising multiple screens within available pages where possible.

This limitation should be treated as a project/design-process constraint rather than a core limitation of the final application.

The design documentation and final report can record this limitation and explain how the team managed it.

## 17. Design Decisions and Team Communication

Some design decisions have been discussed and agreed through direct team communication, including WhatsApp.

Where a decision is important to the project, the final documentation should record:

- The decision made
- The reason for the decision
- Any alternatives considered
- Any limitations that influenced the decision

This provides evidence of the team's collaborative decision-making process.

The detailed report can refer to relevant team discussions where appropriate.

### 17.1 User-Facing Text and Quiz Data

The team agreed to centralise all user-facing interface text in src/i18n/en.js. The MVP will remain English-only, but centralising the text provides a clear structure for future localisation and multilingual support.

The team also agreed that the predefined quiz questions and answers will be stored in a JavaScript ES Module, such as src/features/quiz/quiz-data.js, rather than using separate JSON files or a database. This keeps the quiz content close to the quiz functionality and is appropriate for the lightweight MVP architecture.

These decisions were made to keep the implementation manageable while making future changes and extensions easier.

## 18. Project Limitations

Known limitations and constraints should be documented throughout development.

Current examples include:

- Limited development time for the MVP
- Figma free-plan limitations
- English-only MVP
- No user accounts or backend database
- Limited scope of lessons and quizzes
- Some accessibility features may be simplified for the MVP

Further limitations should be added as they are identified during development.

## 19. Future Development

Potential future enhancements include:

- Multilingual support
- Additional lessons
- Additional quizzes
- More advanced personalisation
- Further accessibility features
- Expanded progress and learning analytics
- Development into a wider educational or organisational platform

The team has discussed the possibility that the concept could eventually support a wider SaaS-style training platform for organisations or office workers.

This is outside the current MVP scope.

## 20. Team

The RT2Pro project team consists of:

- **Franz-Josef Ayestaran**
- **Daniel Lubiejewski**
- **Temitope Olowosale**

Individual responsibilities, development contributions and GitHub activity will be documented as the project progresses.

## 21. Documentation Approach

The project documentation is divided into two levels.

### README.md

The README provides a concise overview of:

- The project and purpose
- Target users
- MVP scope
- Technology
- Accessibility
- Modules
- Team
- Development approach

### PROJECT_DESIGN.md

This document provides more detailed information about:

- Project objectives
- UX principles
- Design decisions
- Accessibility considerations
- Responsible technology
- Privacy
- Technical approach
- Design process
- Wireframes and mockups
- Project limitations
- Future development
- Team decisions and rationale

This separation keeps the README useful as a quick project entry point while retaining the detailed evidence and rationale needed for the project documentation and final report.
