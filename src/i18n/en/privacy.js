/* Text for the Privacy & Storage page. */

export const privacy = {
	title: "Privacy & Storage",

	introduction: {
		heading: "Your privacy matters",
		text: "4Learn is an educational web application developed as a university student project. We aim to minimise the information needed to use the application and give you control over what is saved in your browser.",
	},

	accounts: {
		heading: "No account required",
		text: "You do not need to create an account or provide your name, email address or other personal details to use 4Learn.",
	},

	storage: {
		heading: "Local browser storage",
		text: "4Learn uses optional browser storage to remember your accessibility preferences and quiz results between visits. This information is stored locally in your browser rather than being sent by the application to a central database. Saving this information is not required to access the learning content.",
	},

	choice: {
		heading: "Your choice",
		text: "When you first open 4Learn, you can allow optional storage or continue without saving. Both options allow you to access lessons, complete quizzes, view your progress and adjust accessibility settings. Without optional storage, your preferences and learning progress are available during your current visit but are not retained by the application after reloading. Your storage choice is remembered where browser storage is available, including when you decline. You can change your decision later in Settings.",
	},

	data: {
		heading: "What information may be stored?",
		introduction:
			"4Learn uses local browser storage for the following information:",
		items: [
			"Your decision to allow or decline optional browser storage.",
			"Accessibility and display preferences, including text size, text spacing, high contrast and Simple View, when optional storage is allowed.",
			"Quiz scores and learning progress, when optional storage is allowed.",
		],
	},

	limitations: {
		heading: "Managing your data",
		text: "You can change your storage choice or remove saved application data through Settings. When you withdraw consent, 4Learn attempts to remove previously saved accessibility preferences and learning progress. If browser storage is unavailable, the application can still be used, but information may not be retained after reloading. Saved information is specific to your browser and device and may be lost if you clear your browser data.",
	},

	project: {
		heading: "About this project",
		text: "4Learn was developed for the Responsible Technology 2 module of the MSc Software Engineering programme at the University of Hertfordshire. The project aims to demonstrate responsible software development through data minimisation, informed user choice and accessible design.",
	},
};
