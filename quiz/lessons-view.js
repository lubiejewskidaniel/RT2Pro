import { en } from "../../i18n/en.js";
import { navigate } from "../../core/router.js";
import {
	ensureQuizStyles,
	getQuizLessonBySlug,
} from "./quiz-data.js";

function createStartQuizButton(slug) {
	const button = document.createElement("button");
	button.type = "button";
	button.className = "quiz-feature-button";
	button.textContent = en.quiz.lessons.startQuiz;
	button.addEventListener("click", () => {
		navigate(`quiz/${slug}`);
	});

	return button;
}

function renderLessonCard(lesson) {
	const lessonSection = document.createElement("article");
	lessonSection.className = "quiz-feature-card";

	const title = document.createElement("h2");
	title.textContent = lesson.title;

	const description = document.createElement("p");
	description.textContent = lesson.description;

	lessonSection.append(title, description, createStartQuizButton(lesson.slug));

	return lessonSection;
}

export function renderLessonsView(appView) {
	ensureQuizStyles();

	const lesson = getQuizLessonBySlug("staying-safe-online");

	const wrapper = document.createElement("section");
	wrapper.className = "quiz-feature";

	const title = document.createElement("h1");
	title.textContent = en.quiz.lessons.title;

	wrapper.append(title);

	if (lesson) {
		wrapper.append(renderLessonCard(lesson));
	}

	appView.replaceChildren(wrapper);
}

export function renderLessonView(appView, params) {
	ensureQuizStyles();

	const lesson = getQuizLessonBySlug(params?.slug ?? "");

	const wrapper = document.createElement("section");
	wrapper.className = "quiz-feature";

	const title = document.createElement("h1");
	title.textContent = en.quiz.lesson.title;
	wrapper.append(title);

	if (!lesson) {
		const message = document.createElement("p");
		message.textContent = en.quiz.lesson.unavailable;

		const returnButton = document.createElement("button");
		returnButton.type = "button";
		returnButton.className = "quiz-feature-button";
		returnButton.textContent = en.quiz.returnToLessons;
		returnButton.addEventListener("click", () => {
			navigate("lessons");
		});

		wrapper.append(message, returnButton);
		appView.replaceChildren(wrapper);
		return;
	}

	wrapper.replaceChildren(title, renderLessonCard(lesson));
	appView.replaceChildren(wrapper);
}
