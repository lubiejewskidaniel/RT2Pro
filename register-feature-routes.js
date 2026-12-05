import { en } from "../i18n/en.js";
import {
	renderLessonView,
	renderLessonsView,
} from "../features/quiz/lessons-view.js";
import { renderQuizView } from "../features/quiz/quiz-view.js";
import { registerRoute } from "./router.js";

export function registerFeatureRoutes(appView) {
	function renderTemporaryView(titleText) {
		const title = document.createElement("h1");
		title.textContent = titleText;

		appView.replaceChildren(title);
	}

	registerRoute(
		"lessons",
		() => renderLessonsView(appView),
		en.navigation.lessons,
	);

	registerRoute(
		"progress",
		() => renderTemporaryView(en.navigation.progress),
		en.navigation.progress,
	);

	registerRoute(
		"lesson/:slug",
		(params) => renderLessonView(appView, params),
		en.navigation.lessons,
	);

	registerRoute(
		"quiz/:slug",
		(params) => renderQuizView(appView, params),
		en.navigation.lessons,
	);
}
