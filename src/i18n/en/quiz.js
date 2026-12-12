// Added quiz localisation module for quiz UI text and template helpers.

export const quiz = {
	unavailable: {
		title: "Quiz not available",
		message: "This quiz is not available yet.",
	},

	title: (lessonTitle) => `${lessonTitle} Quiz`,
	questionCounter: (current, total) => `Question ${current} of ${total}`,
	
	progressAriaLabel: "Quiz questions answered",

	buttons: {
		submitAnswer: "Submit Answer",
		nextQuestion: "Next Question",
		viewResults: "View Results",
		returnToLessons: "Return to Lessons",
	},
	
	feedback: {
		chooseAnswer: "Please choose an answer before submitting.",
		correct: "Correct.",
		incorrect: "Incorrect.",
		correctAnswer: (answer) => `Correct answer: ${answer}`,
	},
	
	results: {
		title: (lessonTitle) => `${lessonTitle} Quiz Results`,
		score: (score, total) => `Score: ${score}/${total}`,
		percentage: (value) => `Percentage: ${value}%`,

		successHigh: "Great work. You have a strong understanding of this lesson.",
		successMedium: "Good effort. You are building a solid understanding of this lesson.",
		successLow: "Good try. Review the lesson and try again to improve your score.",
		storageSaved: "Your quiz result has been saved in this browser.",
		storageVisitOnly: "Your quiz result is available for this visit only because optional storage is turned off.",
		storageUnavailable: "Your quiz result is available for this visit only, but could not be saved because browser storage is unavailable.",
	},
};
