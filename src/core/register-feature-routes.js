import { en } from "../i18n/en.js";
import { registerRoute } from "./router.js";
import { renderLessons } from "../features/lessons/lessons.js";
import { renderLesson } from "../features/lessons/lesson-view.js";

// Originally, I created this file as a place to register feature routes without putting everything directly into main.js. As the project grew,
// I moved the temporary lesson, quiz and progress routes here to keep the shared application setup a bit cleaner.
// For now, these routes still display simple placeholder pages. The idea is that each team member can develop their own feature
// separately, and we can connect the finished views here later without changing the router or interfering with the shared layout.
export function registerFeatureRoutes(appView) {
	function renderTemporaryView(titleText) {
		const title = document.createElement("h1");
		title.textContent = titleText;

		appView.replaceChildren(title);
	}

	registerRoute(
		"lessons", 
		() => renderLessons(appView), 
		en.navigation.lessons);

	registerRoute(
		"progress",
		() => renderTemporaryView(en.navigation.progress),
		en.navigation.progress,
	);

	registerRoute(
		"lesson/:slug",
		(params) => renderLesson(appView, params),
		en.navigation.lessons
	);

	registerRoute(
		"quiz/:slug",
		(params) => renderTemporaryView(`Quiz: ${params.slug}`),
		en.navigation.lessons,
	);
}
