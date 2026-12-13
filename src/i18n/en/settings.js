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
			"Choose whether 4Learn can save your learning progress and accessibility preferences between visits. If you withdraw consent, 4Learn will attempt to remove previously saved preferences and progress.",
		currentChoice: "Current storage choice",
		allowed: "Optional storage allowed",
		declined: "Optional storage declined",
		unavailable: "No choice saved",
		allow: "Allow optional storage",
		decline: "Continue without saving",
		storageUnavailable:
			"Your browser could not save this choice. It will only apply during your current visit.",
	},

	data: {
		title: "Your Data",
		description:
			"Delete saved accessibility preferences and learning progress, including quiz results from your current visit. Your current display settings and storage choice will remain unchanged.",
		clear: "Delete preferences and progress",
		confirm:
			"Delete your saved accessibility preferences and all learning progress, including quiz results from this visit? This cannot be undone.",
		cleared:
			"Saved accessibility preferences and all learning progress have been deleted.",
		clearUnavailable:
			"Some saved data could not be removed. Check your browser's storage settings.",
	},

	reset: "Reset accessibility settings",
	resetDone: "Accessibility settings have been reset.",
};
