import { getQuizLessonBySlug } from "./quiz-data.js";
import { renderResultsView } from "./results-view.js";

import { en } from "../../i18n/en.js";

// A missing quiz gets a useful message instead of a blank page.
function renderUnavailableQuiz(appView) {
	const wrapper = document.createElement("section");
	wrapper.className = "lessons-page";

	const title = document.createElement("h1");
	title.textContent = en.quiz.unavailable.title;
	// The heading accepts focus so keyboard users can find the message.
	title.tabIndex = -1;

	const message = document.createElement("p");
	message.textContent = en.quiz.unavailable.message;

	wrapper.append(title, message);
	appView.replaceChildren(wrapper);
	title.focus();
}

export function renderQuizView(appView, params) {
	const lesson = getQuizLessonBySlug(params?.slug ?? "");

	if (!lesson) {
		// This marks the missing-quiz path so it isn't mistaken for a rendering failure.
		console.debug("[quiz] No quiz available for this route");
		renderUnavailableQuiz(appView);
		return;
	}

	let currentQuestionIndex = 0;
	let score = 0;

	// The slug and question count help trace which quiz started after navigation.
	console.debug("[quiz] Started", {
		lesson: lesson.slug,
		questions: lesson.questions.length,
	});

	function renderQuestion() {
		const totalQuestions = lesson.questions.length;
		const questionData = lesson.questions[currentQuestionIndex];

		// The one-based question number and score help spot skipped questions or resets.
		console.debug("[quiz] Showing question", {
			question: currentQuestionIndex + 1,
			totalQuestions,
			score,
		});

		const wrapper = document.createElement("section");
		wrapper.className = "lessons-page";

		const title = document.createElement("h1");
		title.textContent = en.quiz.title(lesson.title);
		// Focus moves to the heading so the next question isn't missed.
		title.tabIndex = -1;

		const progress = document.createElement("p");
		progress.className = "lesson-meta";
		progress.textContent = en.quiz.questionCounter(
			currentQuestionIndex + 1,
			totalQuestions,
		);

		const form = document.createElement("form");

		const progressBar = document.createElement("progress");
		progressBar.max = totalQuestions;
		// The bar counts answered questions, not the question currently on screen.
		progressBar.value = currentQuestionIndex;
		progressBar.setAttribute("aria-label", en.quiz.progressAriaLabel);
		progressBar.style.width = "100%";
		progressBar.style.marginBottom = "1rem";

		// Native radio buttons keep the choices usable with a keyboard.
		const fieldset = document.createElement("fieldset");
		fieldset.className = "lesson-card";

		const legend = document.createElement("legend");
		legend.textContent = questionData.question;

		const optionsList = document.createElement("ul");

		questionData.options.forEach((option, optionIndex) => {
			const listItem = document.createElement("li");

			const label = document.createElement("label");
			label.style.display = "flex";
			label.style.alignItems = "flex-start";
			label.style.gap = "0.5rem";
			label.style.minHeight = "2.75rem";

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

		// The live region lets screen readers announce the feedback.
		const feedback = document.createElement("div");
		feedback.className = "lesson-card";
		feedback.setAttribute("aria-live", "polite");
		feedback.hidden = true;

		const submitButton = document.createElement("button");
		submitButton.type = "submit";
		submitButton.className = "lesson-button";
		submitButton.textContent = en.quiz.buttons.submitAnswer;

		const nextButton = document.createElement("button");
		nextButton.type = "button";
		nextButton.className = "lesson-button";
		nextButton.textContent =
			currentQuestionIndex < totalQuestions - 1
				? en.quiz.buttons.nextQuestion
				: en.quiz.buttons.viewResults;
		nextButton.hidden = true;

		nextButton.addEventListener("click", () => {
			currentQuestionIndex += 1;

			if (currentQuestionIndex < totalQuestions) {
				renderQuestion();
			} else {
				renderResultsView(appView, lesson, score, totalQuestions);
			}
		});

		form.append(submitButton, nextButton);

		form.addEventListener("submit", (event) => {
			event.preventDefault();

			const selectedInput = form.querySelector(
				'input[name="quiz-answer"]:checked',
			);

			if (!selectedInput) {
				// The question number helps trace validation without a score update.
				console.debug("[quiz] Answer not selected", {
					question: currentQuestionIndex + 1,
				});
				feedback.textContent = en.quiz.feedback.chooseAnswer;
				feedback.hidden = false;
				return;
			}

			const selectedIndex = Number(selectedInput.value);
			const isCorrect = selectedIndex === questionData.correctIndex;

			feedback.replaceChildren();

			const feedbackMessage = document.createElement("p");
			feedbackMessage.className = "lesson-meta";
			feedbackMessage.textContent = isCorrect
				? en.quiz.feedback.correct
				: en.quiz.feedback.incorrect;
			feedback.append(feedbackMessage);

			if (!isCorrect) {
				const correctAnswer = document.createElement("p");
				correctAnswer.textContent = en.quiz.feedback.correctAnswer(
					questionData.options[questionData.correctIndex],
				);
				feedback.append(correctAnswer);
			}

			if (isCorrect) {
				score += 1;
			}

			// Correctness and the updated score help trace unexpected scoring changes.
			// The selected answer itself isn't included.
			console.debug("[quiz] Answer checked", {
				question: currentQuestionIndex + 1,
				isCorrect,
				score,
			});

			feedback.hidden = false;

			// Marked answers stay locked until the user moves to the next question.
			const inputs = form.querySelectorAll('input[name="quiz-answer"]');
			for (const input of inputs) {
				input.disabled = true;
			}

			submitButton.disabled = true;
			progressBar.value = currentQuestionIndex + 1;

			nextButton.hidden = false;
			nextButton.focus();
		});

		wrapper.append(title, progress, form, progressBar, feedback);
		appView.replaceChildren(wrapper);
		title.focus();
	}

	renderQuestion();
}
