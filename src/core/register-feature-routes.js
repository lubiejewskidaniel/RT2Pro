import { en } from "../i18n/en.js";
import { registerRoute } from "./router.js";

// I have kept feature routes in a separate file so the team can
// connect their modules without changing the main application setup.
// The lesson, quiz and progress views will be registered here as
// each part of the project becomes ready.

// I have moved the feature routes into their own file to keep main.js
// focused on the shared application setup. For now, these are only
// placeholders. The team can replace them with their actual modules
// without having to change how the router works.
export function registerFeatureRoutes(appView) {
	function renderTemporaryView(titleText) {
		const title = document.createElement("h1");
		title.textContent = titleText;

		appView.replaceChildren(title);
	}

	registerRoute(
		"lessons",
		() => renderTemporaryView(en.navigation.lessons),
		en.navigation.lessons,
	);

	registerRoute(
		"progress",
		() => renderTemporaryView(en.navigation.progress),
		en.navigation.progress,
	);

	registerRoute(
		"lesson/:slug",
		(params) => renderTemporaryView(`Lesson: ${params.slug}`),
		en.navigation.lessons,
	);

	registerRoute(
		"quiz/:slug",
		(params) => renderTemporaryView(`Quiz: ${params.slug}`),
		en.navigation.lessons,
	);
}
