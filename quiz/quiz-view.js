import { en } from "../../i18n/en.js";
import {
	ensureQuizStyles,
	getQuizLessonBySlug,
} from "./quiz-data.js";
import { renderResultsView } from "./results-view.js";

function renderUnavailableQuiz(appView) {
	const wrapper = document.createElement("section");
	wrapper.className = "quiz-feature";

	const title = document.createElement("h1");
	title.textContent = en.quiz.quiz.unavailableTitle;

	const message = document.createElement("p");
	message.textContent = en.quiz.quiz.unavailableMessage;

	wrapper.append(title, message);
	appView.replaceChildren(wrapper);
}

export function renderQuizView(appView, params) {
	ensureQuizStyles();

	const lesson = getQuizLessonBySlug(params?.slug ?? "");

	if (!lesson) {
		renderUnavailableQuiz(appView);
		return;
	}

	let currentQuestionIndex = 0;
	let score = 0;

	function renderQuestion() {
		const totalQuestions = lesson.questions.length;
		const questionData = lesson.questions[currentQuestionIndex];

		const wrapper = document.createElement("section");
		wrapper.className = "quiz-feature";

		const title = document.createElement("h1");
		title.textContent = en.quiz.quiz.title(lesson.title);

		const progress = document.createElement("p");
		progress.className = "quiz-feature-progress";
		progress.textContent = en.quiz.quiz.questionProgress(
			currentQuestionIndex + 1,
			totalQuestions,
		);

		const form = document.createElement("form");
		form.className = "quiz-feature-form";

		const fieldset = document.createElement("fieldset");
		fieldset.className = "quiz-feature-fieldset";

		const legend = document.createElement("legend");
		legend.className = "quiz-feature-question";
		legend.textContent = questionData.question;

		const optionsList = document.createElement("ul");
		optionsList.className = "quiz-feature-options";

		questionData.options.forEach((option, optionIndex) => {
			const listItem = document.createElement("li");

			const label = document.createElement("label");
			label.className = "quiz-feature-option";

			const input = document.createElement("input");
			input.type = "radio";
			input.name = "quiz-answer";
			input.value = String(optionIndex);

			const optionText = document.createElement("span");
			optionText.textContent = option;

			label.append(input, optionText);
			listItem.append(label);
			optionsList.append(listItem);
		});

		fieldset.append(legend, optionsList);
		form.append(fieldset);

		const feedback = document.createElement("div");
		feedback.className = "quiz-feature-feedback";
		feedback.setAttribute("aria-live", "polite");

		const submitButton = document.createElement("button");
		submitButton.type = "submit";
		submitButton.className = "quiz-feature-button";
		submitButton.textContent = en.quiz.quiz.submitAnswer;

		form.append(submitButton);

		form.addEventListener("submit", (event) => {
			event.preventDefault();

			const selectedInput = form.querySelector('input[name="quiz-answer"]:checked');

			if (!selectedInput) {
				feedback.textContent = en.quiz.quiz.chooseAnswer;
				feedback.className = "quiz-feature-feedback quiz-feature-feedback-warning";
				return;
			}

			const selectedIndex = Number(selectedInput.value);
			const isCorrect = selectedIndex === questionData.correctIndex;

			feedback.replaceChildren();

			const feedbackMessage = document.createElement("p");
			feedbackMessage.className = isCorrect
				? "quiz-feature-feedback-correct"
				: "quiz-feature-feedback-incorrect";
			feedbackMessage.textContent = isCorrect
				? en.quiz.quiz.correct
				: en.quiz.quiz.incorrect;
			feedback.append(feedbackMessage);

			if (!isCorrect) {
				const correctAnswer = document.createElement("p");
				correctAnswer.textContent = en.quiz.quiz.correctAnswer(
					questionData.options[questionData.correctIndex],
				);
				feedback.append(correctAnswer);
			}

			if (isCorrect) {
				score += 1;
			}

			const inputs = form.querySelectorAll('input[name="quiz-answer"]');
			for (const input of inputs) {
				input.disabled = true;
			}

			submitButton.disabled = true;

			const nextButton = document.createElement("button");
			nextButton.type = "button";
			nextButton.className = "quiz-feature-button";
			nextButton.textContent =
				currentQuestionIndex < totalQuestions - 1
					? en.quiz.quiz.nextQuestion
					: en.quiz.quiz.viewResults;

			nextButton.addEventListener("click", () => {
				currentQuestionIndex += 1;

				if (currentQuestionIndex < totalQuestions) {
					renderQuestion();
				} else {
					renderResultsView(appView, lesson, score, totalQuestions);
				}
			});

			form.append(nextButton);
			nextButton.focus();
		});

		wrapper.append(title, progress, form, feedback);
		appView.replaceChildren(wrapper);
	}

	renderQuestion();
}
