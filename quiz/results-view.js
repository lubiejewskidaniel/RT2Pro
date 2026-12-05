import { en } from "../../i18n/en.js";
import { navigate } from "../../core/router.js";
import { ensureQuizStyles } from "./quiz-data.js";

function getSuccessMessage(percentage) {
	if (percentage >= 80) {
		return en.quiz.results.messages.strongUnderstanding;
	}

	if (percentage >= 60) {
		return en.quiz.results.messages.buildingHabits;
	}

	return en.quiz.results.messages.reviewAndRetry;
}

export function renderResultsView(appView, lesson, score, totalQuestions) {
	ensureQuizStyles();

	const percentage = Math.round((score / totalQuestions) * 100);

	const wrapper = document.createElement("section");
	wrapper.className = "quiz-feature";

	const title = document.createElement("h1");
	title.textContent = en.quiz.results.title(lesson.title);

	const scoreText = document.createElement("p");
	scoreText.className = "quiz-feature-result";
	scoreText.textContent = en.quiz.results.score(score, totalQuestions);

	const percentageText = document.createElement("p");
	percentageText.className = "quiz-feature-result";
	percentageText.textContent = en.quiz.results.percentage(percentage);

	const message = document.createElement("p");
	message.textContent = getSuccessMessage(percentage);

	const returnButton = document.createElement("button");
	returnButton.type = "button";
	returnButton.className = "quiz-feature-button";
	returnButton.textContent = en.quiz.returnToLessons;
	returnButton.addEventListener("click", () => {
		navigate("lessons");
	});

	wrapper.append(title, scoreText, percentageText, message, returnButton);
	appView.replaceChildren(wrapper);
}
