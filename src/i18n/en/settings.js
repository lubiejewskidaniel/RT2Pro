/*
  I keep the Settings text separate from the component so the
  interface can be updated without changing its behaviour.
*/

export const settings = {
	title: "Settings",
	introduction:
		"Adjust how 4Learn looks and manage what is saved in this browser.",

	reading: {
		title: "Text & Reading",
		textSize: "Text size",
		normal: "Normal",
		large: "Large",
		extraLarge: "Extra large",
		textSpacing: "Increase text spacing",
	},

	display: {
		title: "Display",
		highContrast: "High contrast",
		simpleView: "Simple View",
	},

	privacy: {
		title: "Privacy & Storage",
		description:
			"Choose whether 4Learn can save your progress and preferences in this browser.",
		currentChoice: "Current storage choice",
		allowed: "Optional storage allowed",
		declined: "Optional storage declined",
		unavailable: "No choice saved",
		allow: "Allow optional storage",
		decline: "Continue without saving",
		storageUnavailable:
			"Your browser could not save this choice. It will only apply while this page stays open.",
	},

	data: {
		title: "Your Data",
		description:
			"Remove accessibility preferences saved by 4Learn in this browser.",
		clear: "Delete saved preferences",
		confirm: "Delete your saved 4Learn accessibility preferences?",
		cleared: "Saved accessibility preferences have been deleted.",
		clearUnavailable:
			"The saved preferences could not be removed. Check your browser's storage settings.",
	},

	reset: "Reset accessibility settings",
	resetDone: "Accessibility settings have been reset.",
};
