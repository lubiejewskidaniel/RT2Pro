/* Text for Accessibility Statement page. */

export const accessibilityStatement = {
	title: "Accessibility Statement",

	introduction: {
		heading: "Making 4Learn accessible",
		text: "We want 4Learn to be easy to use for people with different needs, abilities and levels of digital confidence. Accessibility has been part of our approach from the beginning, rather than something added at the end.",
	},

	features: {
		heading: "What we've done so far",
		introduction:
			"The current version includes several features intended to make navigation and reading easier:",
		items: [
			"Navigation designed to work with a keyboard, with visible focus indicators.",
			"A skip link that allows keyboard users to move directly to the main content.",
			"Breadcrumbs that show where you are in the application.",
			"Responsive layouts designed to adapt to smaller screens and increased browser zoom.",
			"Text and background colours selected with WCAG contrast requirements in mind.",
			"Settings for adjusting text size and text spacing.",
			"A high contrast option to improve text and interface visibility.",
			"Simple View, which reduces visual complexity and unnecessary movement.",
			"Accessibility preferences that can be used without agreeing to optional browser storage.",
		],
	},

	standards: {
		heading: "Accessibility standards and testing",
		text: "We are working towards WCAG 2.2 Level AA. Initial testing has included Lighthouse accessibility checks, keyboard navigation, visible focus, text spacing, responsive layouts, browser zoom and basic checks using Windows Narrator. These tests have helped us identify and fix issues, including a problem with page scrolling after navigation. However, the results do not mean the whole application has been fully tested or meets every WCAG requirement.",
	},

	limitations: {
		heading: "What still needs work",
		text: "4Learn is still being developed, and some learning features are not yet fully integrated. Although accessibility settings are available, we still need to test how consistently they work across the complete application. Further checks are also needed with assistive technologies, different screen sizes and user preferences. Any issues identified during testing will be reviewed and addressed where possible.",
	},

	improvements: {
		heading: "Keeping accessibility in mind",
		text: "We will continue testing 4Learn as it develops and reviewing any issues we find. Our aim is to make the application as usable and inclusive as we reasonably can within the scope of this student project.",
	},
};
