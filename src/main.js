import { en } from "./i18n/en.js";
import { renderHeader } from "./components/header.js";
import { registerRoute, startRouter } from "./core/router.js";
import { renderBreadcrumbs } from "./components/breadcrumbs.js";
import { registerFeatureRoutes } from "./core/register-feature-routes.js";
import { renderFooter } from "./components/footer.js";
import { renderAccessibilityStatement } from "./components/accessibility-statement.js";
import { renderAbout } from "./components/about.js";
import { renderPrivacy } from "./components/privacy.js";

renderHeader();
renderFooter();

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
// For the main sections, a link back to Home and the current page name is enough.
// Lessons and quizzes need extra levels because they sit within the learning section.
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
		about: en.navigation.about,
		accessibility: en.navigation.accessibility,
		privacy: en.navigation.privacy,
	};

	if (path === "home") {
		return [home];
	}

	if (mainPages[path]) {
		return [home, { label: mainPages[path], path }];
	}

	// A lesson belongs to the Lessons section, so users should be able
	// to return to the library. The URL identifier is only a temporary
	// label until the team adds the actual lesson titles.
	if (path.startsWith("lesson/")) {
		const slug = path.slice("lesson/".length);

		return [
			home,
			{ label: en.navigation.lessons, path: "lessons" },
			{ label: slug.replaceAll("-", " "), path },
		];
	}

	// The quiz trail includes its parent lesson. This gives users
	// another way back without relying on the browser's Back button.
	if (path.startsWith("quiz/")) {
		const slug = path.slice("quiz/".length);

		return [
			home,
			{ label: en.navigation.lessons, path: "lessons" },
			{ label: slug.replaceAll("-", " "), path: `lesson/${slug}` },
			{ label: en.breadcrumbs.quiz, path },
		];
	}

	// Even an invalid URL should give users a way back to Home.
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

// The 404 view explains the problem and provides a normal link back
// to Home, which also works with keyboard navigation.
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

// Shared pages remain registered in the main application setup.
registerRoute("home", renderHome, en.navigation.home);

registerRoute(
	"settings",
	() => {
		renderTemporaryView(en.navigation.settings);
	},
	en.navigation.settings,
);

registerRoute(
	"about",
	() => {
		appView.replaceChildren(renderAbout());
	},
	en.navigation.about,
);

registerRoute(
	"accessibility",
	() => {
		appView.replaceChildren(renderAccessibilityStatement());
	},
	en.navigation.accessibility,
);

registerRoute(
	"privacy",
	() => {
		appView.replaceChildren(renderPrivacy());
	},
	en.navigation.privacy,
);

registerRoute("404", renderNotFound, en.pages.notFound.title);

// I have moved the feature routes out of main.js so the team can
// connect their lesson, quiz and progress modules in one place.
// The shared pages and application startup can stay as they are.
registerFeatureRoutes(appView);

// Breadcrumbs follow route changes rather than being updated by each view.
startRouter((path) => {
	updateBreadcrumbs(getBreadcrumbItems(path));
});
