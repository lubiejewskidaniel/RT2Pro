/*
  I keep the Home page text in a separate module so it can be
  updated without changing the page structure or behaviour.

  The Home page introduces 4Learn and helps users find the
  learning materials, accessibility information and progress.
*/

export const home = {
	hero: {
		tagline: "Learn · Practise · Grow",
		title: "Build essential digital skills with 4Learn",
		description:
			"Accessible lessons and interactive quizzes for everyday digital life.",
		startLearning: "Start learning",
		about: "About 4Learn",
	},

	features: {
		label: "4Learn features",
		lessons: {
			label: "Practical lessons",
			title: "Learn",
			description: "Easy, clear guidance",
		},

		accessibility: {
			label: "Accessible by design",
			title: "Access",
			description: "A simple layout and readable interface",
		},

		progress: {
			label: "Track your progress",
			title: "Progress",
			description: "See your scores and learning milestones",
		},
	},

	welcomeBack: {
		title: "Welcome back",
		description: "Continue where you left off.",
		continueLearning: "Continue learning",
	},
};
