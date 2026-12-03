import { en } from "./i18n/en.js";
import { renderHeader } from "./components/header.js";
import { registerRoute, startRouter } from "./core/router.js";

renderHeader();

const skipLink = document.getElementById("skip-link");

if (skipLink) {
	skipLink.textContent = en.accessibility.skipLink;
	skipLink.hidden = false;

	// Keep the skip link separate from application hash routes.
	skipLink.addEventListener("click", (event) => {
		event.preventDefault();

		const main = document.getElementById("main-content");
		main?.focus();
		main?.scrollIntoView();
	});
}

const appView = document.getElementById("app-view");

function renderHome() {
	const title = document.createElement("h1");
	title.textContent = en.pages.home.title;

	const description = document.createElement("p");
	description.textContent = en.pages.home.description;

	appView.replaceChildren(title, description);
}

function renderTemporaryView(titleText) {
	const title = document.createElement("h1");
	title.textContent = titleText;

	appView.replaceChildren(title);
}

// Temporary views used to check routing before feature integration.
registerRoute("home", renderHome, en.navigation.home);

registerRoute(
	"lessons",
	() => {
		renderTemporaryView(en.navigation.lessons);
	},
	en.navigation.lessons,
);

registerRoute(
	"progress",
	() => {
		renderTemporaryView(en.navigation.progress);
	},
	en.navigation.progress,
);

registerRoute(
	"settings",
	() => {
		renderTemporaryView(en.navigation.settings);
	},
	en.navigation.settings,
);

startRouter();
