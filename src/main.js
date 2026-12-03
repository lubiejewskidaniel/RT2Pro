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

// Now I am adding a simple page for invalid routes. I want users to understand what went wrong and have an easy
// way to return to the Home page instead of getting stuck. Used <a> element so it will be also accessible from the
// keyboard.
function renderNotFound() {
	const title = document.createElement("h1");
	title.textContent = en.pages.notFound.title;

	const description = document.createElement("p");
	description.textContent = en.pages.notFound.description;

	const homeLink = document.createElement("a");
	homeLink.href = "#home";
	homeLink.textContent = en.pages.notFound.backHome;

	appView.replaceChildren(title, description, homeLink);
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

// I am adding 404 view separately so the router can
// display it whenever someone enters an address that does not exist.
registerRoute("404", renderNotFound, en.pages.notFound.title);

// For testing puproses I am registering here a temporary lesson route to check
// whether the router correctly passes the lesson identifier to the view.
// The actual lesson content will be added later by the team.
registerRoute(
	"lesson/:slug",
	(params) => {
		renderTemporaryView(`Lesson: ${params.slug}`);
	},
	en.navigation.lessons,
);

// I am adding a separate route for quizzes so each lesson can have
// its own quiz without needing a different page for every topic.
// For now, I am using a temporary view until the quiz module is ready.
registerRoute(
	"quiz/:slug",
	(params) => {
		renderTemporaryView(`Quiz: ${params.slug}`);
	},
	en.navigation.lessons,
);

startRouter();
