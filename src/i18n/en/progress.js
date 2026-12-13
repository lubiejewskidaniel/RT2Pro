// Added progress localisation module for progress UI text and templates.

export const progress = {
	title: "My Progress",
	intro:
		"Track your learning and see your achievements. A lesson is completed when you finish its quiz.",
	notice: {
		readError:
			"Saved progress could not be read. Showing progress from this visit only.",
		savedWhenAvailable:
			"Progress is saved when you complete a quiz, if browser storage is available.",
		visitOnly:
			"Progress is kept for this visit only. Allow optional storage in Settings to save future quiz results.",
	},
	summary: {
		title: "Your Learning Progress",
		lessonCompletion: (completed, total, percentage) =>
			`${completed} of ${total} lessons completed (${percentage}%)`,
		ariaLabel: "Lessons completed",
	},
	list: {
		title: "Lesson Progress",
		completed: "Completed",
		notStarted: "Not started",
		quizScore: (score) => `Quiz: ${score}%`,
		quizNotCompleted: "Quiz not completed yet",
		buttons: {
			review: "Review",
			start: "Start",
		},
		lessonAriaLabel: (actionText, lessonTitle) => `${actionText} ${lessonTitle}`,
	},
};
