import { en } from "./i18n/en.js";
import { renderHeader } from "./components/header.js";
import { registerRoute, startRouter } from "./core/router.js";
import { renderBreadcrumbs } from "./components/breadcrumbs.js";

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

// I decided to keep breadcrumbs outside the main page view.
// This way, switching pages won't interfere with the navigation trail.
const breadcrumbContainer = document.getElementById("breadcrumb-container");

function updateBreadcrumbs(items) {
	breadcrumbContainer.replaceChildren(
		...(items.length > 1 ? [renderBreadcrumbs(items)] : []),
	);
}

// Not every page needs a long navigation trail.
// For the main sections I only need a link back to Home an the name of the current page.
// Lesson and quiz pages will need a few extra levels which I will handle separately.
function getBreadcrumbItems(path) {
	const home = {
		label: en.navigation.home,
		path: "home",
	};

	const mainPages = {
		home: en.navigation.home,
		lessons: en.navigation.lessons,
		progress: en.navigation.progress,
		settings: en.navigation.settings,
	};

	if (path === "home") {
		return [home];
	}

	if (mainPages[path]) {
		return [home, { label: mainPages[path], path }];
	}

	// A lesson sits inside the Lessons section, so its breadcrumb should lead back through the library rather than straight to Home.
	// For now, I am using the URL identifier as a temporary label until the team connects the actual lesson titles.
	if (path.startsWith("lesson/")) {
		const slug = path.slice("lesson/".length);

		return [
			home,
			{ label: en.navigation.lessons, path: "lessons" },
			{ label: slug.replaceAll("-", " "), path },
		];
	}

	// Quizzes belong to individual lessons, so I want the breadcrumb trail to reflect that relationship.
	// Users should be able to return to the lesson or the library without relying on the browser's Back button.
	if (path.startsWith("quiz/")) {
		const slug = path.slice("quiz/".length);

		return [
			home,
			{ label: en.navigation.lessons, path: "lessons" },
			{ label: slug.replaceAll("-", " "), path: `lesson/${slug}` },
			{ label: en.breadcrumbs.quiz, path },
		];
	}

	// Invalid address should still give users a clear way back. I am adding Home to the breadcrumb trail so the 404 page
	// does not leave them without a useful navigation option.
	return [home, { label: en.pages.notFound.title, path }];
}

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

// Breadcrumbs now should follow the current route  rather than being managed separately by each page.
// This also means the rest of the team won't need to update them manually in their own views.
startRouter((path) => {
	updateBreadcrumbs(getBreadcrumbItems(path));
});
