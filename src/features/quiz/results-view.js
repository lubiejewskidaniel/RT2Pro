import { navigate } from "../../core/router.js";
import { getStorageConsent } from "../../core/storage.js";
import { recordQuizResult } from "../progress/progress-storage.js";

import { en } from "../../i18n/en.js";

function getSuccessMessage(percentage) {
	if (percentage >= 80) {
		return en.quiz.results.successHigh;
	}

	if (percentage >= 60) {
		return en.quiz.results.successMedium;
	}

	return en.quiz.results.successLow;
}

export function renderResultsView(appView, lesson, score, totalQuestions) {
	const consent = getStorageConsent();
	const percentage = Math.round((score / totalQuestions) * 100);
	const saved = recordQuizResult(lesson.slug, percentage, consent);

	// The final score and percentage help compare marking with the displayed result.
	// Storage is "visit-only", "saved" or "unavailable", matching the result notice.
	console.debug("[quiz-results] Finished", {
		lesson: lesson.slug,
		score,
		totalQuestions,
		percentage,
		storage: consent !== "allowed" ? "visit-only" : saved ? "saved" : "unavailable",
	});

	const wrapper = document.createElement("section");
	wrapper.className = "lessons-page";

	const title = document.createElement("h1");
	title.textContent = en.quiz.results.title(lesson.title);
	// Keyboard focus moves to the results rather than staying on the old question.
	title.tabIndex = -1;

	const scoreText = document.createElement("p");
	scoreText.className = "lesson-meta";
	scoreText.textContent = en.quiz.results.score(score, totalQuestions);

	const percentageText = document.createElement("p");
	percentageText.className = "lesson-meta";
	percentageText.textContent = en.quiz.results.percentage(percentage);

	const message = document.createElement("p");
	message.textContent = getSuccessMessage(percentage);

	// The notice reflects consent and the save outcome; storage can still fail.
	const storageMessage = document.createElement("p");
	storageMessage.setAttribute("role", "status");

	if (consent !== "allowed") {
		storageMessage.textContent = en.quiz.results.storageVisitOnly;
	} else if (saved) {
		storageMessage.textContent = en.quiz.results.storageSaved;
	} else {
		storageMessage.textContent = en.quiz.results.storageUnavailable;
	}

	const returnButton = document.createElement("button");
	returnButton.type = "button";
	returnButton.className = "lesson-button";
	returnButton.textContent = en.quiz.buttons.returnToLessons;
	returnButton.addEventListener("click", () => {
		navigate("lessons");
	});

	wrapper.append(
		title,
		scoreText,
		percentageText,
		message,
		storageMessage,
		returnButton,
	);
	appView.replaceChildren(wrapper);
	title.focus();
}
