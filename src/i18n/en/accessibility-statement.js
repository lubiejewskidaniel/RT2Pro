/* Text for Accessibility Statement page. */

export const accessibilityStatement = {
	title: "Accessibility Statement",

	introduction: {
		heading: "Making 4Learn accessible",
		text: "We want 4Learn to be usable by people with different needs, abilities and levels of digital confidence. Accessibility has been considered throughout the design and development of the application, with the aim of reducing barriers to digital learning.",
	},

	features: {
		heading: "Accessibility features",
		introduction:
			"4Learn includes the following features to support navigation, reading and interaction:",
		items: [
			"Keyboard navigation with visible focus indicators.",
			"A skip link to move directly to the main content.",
			"Breadcrumbs to help users understand where they are in the application.",
			"Responsive layouts designed to support different screen sizes and browser zoom.",
			"Text and background colours selected with accessibility contrast requirements in mind.",
			"Adjustable text size and text spacing.",
			"A high contrast option to improve interface visibility.",
			"Simple View to reduce visual complexity and unnecessary movement.",
			"Clearly labelled quiz controls and feedback on submitted answers.",
			"Accessibility preferences that can be used without agreeing to optional browser storage.",
		],
	},

	standards: {
		heading: "Accessibility standards and testing",
		text: "4Learn has been developed with reference to the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA. Testing during development has included Lighthouse accessibility checks, keyboard navigation, focus management, colour contrast, text spacing, responsive layouts, browser zoom and basic screen reader checks using Windows Narrator. These checks provide evidence of accessibility within the tested areas but do not establish full WCAG 2.2 Level AA conformance.",
	},

	limitations: {
		heading: "Current limitations",
		text: "4Learn is an educational prototype developed within the scope of a university project. Testing has mainly been carried out using Microsoft Edge on Windows. Compatibility with every browser, device and assistive technology has not been established. The application is currently available in English only. Further evaluation with people who have different accessibility needs would help identify barriers that technical testing alone may not reveal.",
	},

	improvements: {
		heading: "Opportunities for improvement",
		text: "Further accessibility evaluation could include a wider range of browsers, devices and assistive technologies, as well as usability testing with people who have different accessibility needs. These findings could help guide future improvements to the application.",
	},
};
