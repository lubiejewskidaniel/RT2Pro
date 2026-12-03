# 4Learn – Technical Architecture

## 1. How We Are Building 4Learn

The project requirements and design choices are covered in [PROJECT_DESIGN.md](PROJECT_DESIGN.md). This file deals with the code structure and the parts of the application that we need to share.

We are using HTML, CSS and vanilla JavaScript with ES Modules. The application will run entirely in the browser, without a backend or database.

I'll start by building the common layout, navigation and services. The other parts of the application can then be developed separately and connected to the same structure.
The intention is to keep things straightforward. We only need a small amount of shared code, but we do need to agree on how it is used.

## 2. Folder Structure

We'll prepare the folders at the beginning so that everyone can see where their work belongs.

```text
RT2Pro/
├── index.html
├── README.md
├── src/
│   ├── main.js
│   │
│   ├── core/
│   │   ├── router.js
│   │   ├── storage.js
│   │   └── preferences.js
│   │
│   ├── components/
│   │   ├── header.js
│   │   ├── breadcrumbs.js
│   │   └── footer.js
│   │
│   ├── i18n/
│   │   └── en.js
│   │
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   └── components.css
│   │
│   └── features/
│       ├── lessons/
│       ├── quiz/
│       └── progress/
│
├── tests/
│
└── docs/
    ├── PROJECT_DESIGN.md
    └── ARCHITECTURE.md
```

The files shown under `core`, `components`, `i18n` and `styles` belong to the initial shared foundation.

The feature folders will be left empty until their development begins. Each developer can organise their own files inside the appropriate folder without affecting the shared parts of the application.

Git does not track empty folders, so we'll use a `.gitkeep` placeholder in each one until it contains actual files.

We can adjust the structure if a genuine need comes up during development, but there's no reason to create extra layers of folders now.

## 3. Navigation and Breadcrumbs

We'll use hash-based routing. It is enough for the number of views we have and works without any server-side routing configuration.

For example:

```text
#home
#lessons
#lesson/online-safety
#quiz/online-safety
#results/online-safety
#progress
#settings
#privacy
#about
#accessibility
```

The router in `src/core/router.js` will handle these routes, browser history, page titles and focus when moving between views.
Other parts of the application will navigate through the router rather than changing the URL themselves.

### Breadcrumbs

I want breadcrumbs to be part of the shared layout from the start, rather than adding them separately to individual pages.
For example:

**Home > Lessons > Online Safety**

They should help users see where they are and return to earlier parts of the learning journey.
The component will use a labelled `nav` element and an ordered list. Previous pages will be links, while the current page will use `aria-current="page"`.

The separators are only visual, so screen readers should not have to announce them.
Breadcrumbs won't replace the main navigation. On the Home page, where they add little value, we won't show them.

### Keyboard and Focus

When the router changes the displayed view, it must also update the document title and place keyboard focus somewhere sensible in the new content.
A user should not have to navigate through the whole header again after opening a lesson or quiz.
We'll check the actual behaviour using the keyboard and a screen reader. Browser Back and Forward actions also need to work properly.

## 4. Layout, Styles and Accessibility

The visual design is already described in [PROJECT_DESIGN.md](PROJECT_DESIGN.md), including the charcoal and gold palette, Newsreader headings and Source Sans 3 body text.
Those values will be kept in CSS variables rather than copied into individual pages.
The styles will be divided into four files:

| File             | What belongs there                                   |
| ---------------- | ---------------------------------------------------- |
| `tokens.css`     | Colours, fonts, spacing and other shared values      |
| `base.css`       | Global styles, typography and focus indicators       |
| `layout.css`     | Header, content area, footer and responsive layout   |
| `components.css` | Shared controls, buttons and other repeated elements |

Text sizes will mainly use `rem`, and layouts will need to cope with enlarged text and browser zoom.

We'll start with the agreed typography sizes, including approximately 18px for lesson text, but adjust them if testing shows a problem.

### Accessibility in the Foundation

We're working towards WCAG 2.2 AA, so the shared layout needs to get the basics right before we add the learning content.
This includes:

- Proper HTML landmarks and headings.
- A Skip to Main Content link.
- Keyboard navigation without traps.
- Clear, visible focus indicators.
- Sufficient contrast for text and controls.
- Labels that make sense without relying on icons.
- Layouts that still work when text is enlarged.
- Reduced motion where appropriate.
- Accessible feedback and error messages.

The normal interface must be usable without switching on additional accessibility settings.
We'll check the actual contrast of text, links, buttons, borders and focus indicators. Using the agreed colours does not automatically mean every combination meets WCAG.

### Display Preferences

The shared code will handle three settings:

- **Text Size:** Small, Default and Large.
- **High Contrast:** Alternative colours and clearer visual boundaries.
- **Simple View:** Less decoration and unnecessary movement.

These will be applied through CSS variables and attributes on the main document element.
The settings should work together. Simple View must not remove important instructions or learning content.

## 5. Shared JavaScript Services

### Starting the Application

`src/main.js` will load the common layout, start the router and connect the shared services.

Each displayed view will have its own content area inside the main application.
The foundation will provide a simple way to load a view and clean it up when the user navigates somewhere else. This should help us avoid leaving old event listeners attached to elements that are no longer displayed.

### Interface Text

The shared interface text will live in:

`src/i18n/en.js`

This covers navigation labels, common buttons and application messages.
We've agreed to keep the MVP English-only. Lesson content and quiz questions will remain in their own feature areas.

### Storage

`src/core/storage.js` will deal with learning data. Other modules will use this service instead of reading and writing directly to `localStorage`.

On the first visit, users will choose between saving their progress and continuing without saving.
If saving is declined, progress will only remain in application memory. It can be used while the application is open, but won't be deliberately saved for later visits.
If saving is enabled, the service can store progress and completed quiz results in the browser.
It will also handle deleting saved progress, unexpected stored values and situations where browser storage is unavailable.
Turning off saving will remove previously persisted learning data while allowing the user to carry on with temporary progress.
We'll use a versioned storage key so that changes to the stored data format can be handled more safely.

### Preferences

`src/core/preferences.js` will apply the text size, contrast and Simple View settings.

These options will work even when the user decides not to save progress.
Whether preferences are remembered after closing the application will follow the user's storage choice.
This avoids adding a separate, unexplained storage mechanism.

## 6. Testing and Evidence

Testing will be shared across the whole team. Everyone should take part in checking the application, including features they didn't personally build.
We'll start testing the shared foundation as soon as it runs, then repeat the checks after the other modules are connected.
Our initial checks will cover:

| Area         | What we'll check                                     |
| ------------ | ---------------------------------------------------- |
| Navigation   | Routes, links, browser Back and Forward              |
| Breadcrumbs  | Correct links, current page and screen reader output |
| Keyboard     | Skip link, Tab order and visible focus               |
| Page changes | Document titles and focus after navigation           |
| Layout       | Mobile widths, zoom and enlarged text                |
| Colours      | Contrast of text and interactive elements            |
| Preferences  | Text Size, High Contrast and Simple View             |
| Storage      | Saving, declining, clearing and storage failures     |
| Integration  | Loading views and removing unused listeners          |

We'll use WAVE and Lighthouse, but also carry out manual keyboard and screen reader checks. Automated results alone won't tell us whether the application is fully accessible.
If we find something wrong, we'll keep a short record of the problem, how it affected the user, what we changed and whether the next test improved it.
GitHub commits, Pull Requests and screenshots will help us show how the application developed.
These records will also be useful when writing our individual reports, particularly when explaining technical choices, accessibility improvements and limitations.
The foundation will be ready for integration once the shared layout, navigation, breadcrumbs, storage and preferences are working and the first accessibility checks have been completed.

---

**Related documents:** [Project Design](PROJECT_DESIGN.md) | [README](../README.md)

**Accessibility reference:** [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
