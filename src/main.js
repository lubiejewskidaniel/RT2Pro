import { en } from "./i18n/en.js";
import { renderHeader } from "./components/header.js";
import { registerRoute, startRouter } from "./core/router.js";
import { renderBreadcrumbs } from "./components/breadcrumbs.js";
import { registerFeatureRoutes } from "./core/register-feature-routes.js";
import { renderFooter } from "./components/footer.js";
import { renderAccessibilityStatement } from "./components/accessibility-statement.js";
import { renderAbout } from "./components/about.js";
import { renderPrivacy } from "./components/privacy.js";
import { renderPrivacyChoice } from "./components/privacy-choice.js";
import {
	getStorageConsent,
	setStorageConsent,
	canSaveData,
} from "./core/storage.js";
import { initialisePreferences } from "./core/preferences.js";
import { renderSettings } from "./components/settings.js";

// Apply saved accessibility preferences when the application starts.
// Without storage consent, the default preferences are used.
initialisePreferences();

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

		// The first-visit choice has its own route and page title.
		"privacy-choice": en.pages.privacyChoice.title,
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

// Settings uses the shared preferences module so accessibility
// options can be changed without requiring storage consent.
registerRoute(
	"settings",
	() => {
		appView.replaceChildren(renderSettings());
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

/*
  I keep the originally requested page in the URL rather than
  browser storage. This allows users to refresh the privacy choice
  page without losing the page they wanted to visit.

  I only accept internal application routes to avoid redirecting
  users to an external website.
*/
function getPrivacyReturnPath() {
	const hash = window.location.hash.slice(1);
	const [path, query = ""] = hash.split("?");

	if (path !== "privacy-choice") {
		return "home";
	}

	const requestedPath = new URLSearchParams(query).get("return");

	if (
		!requestedPath ||
		requestedPath === "privacy-choice" ||
		requestedPath.length > 200 ||
		!/^[a-z0-9/-]+$/.test(requestedPath)
	) {
		return "home";
	}

	return requestedPath;
}

function continueAfterPrivacyChoice() {
	window.location.hash = getPrivacyReturnPath();
}

/*
  Privacy choice is handled here rather than inside its component,
  so the component only needs to display the options and report the
  user's decision. I want users to continue using 4Learn even when their browser
  prevents local storage. If the decision cannot be saved, we explain
  the limitation before allowing them to continue.
  Choosing to allow storage does not guarantee that it is available,
  so I check this separately before confirming that data can be saved.
*/
registerRoute(
	"privacy-choice",
	() => {
		const page = renderPrivacyChoice((choice) => {
			const choiceSaved = setStorageConsent(choice);

			// A saved refusal does not require optional storage.
			const canContinue =
				choiceSaved && (choice === "declined" || canSaveData());

			if (canContinue) {
				continueAfterPrivacyChoice();
				return;
			}

			// Show feedback when the choice or optional data cannot be saved.
			const feedback = document.createElement("div");
			feedback.className = "privacy-choice-feedback";

			const message = document.createElement("p");
			message.setAttribute("role", "status");
			message.tabIndex = -1;

			message.textContent = !choiceSaved
				? en.pages.privacyChoice.storageUnavailable
				: en.pages.privacyChoice.saveUnavailable;

			const continueButton = document.createElement("button");
			continueButton.type = "button";
			continueButton.textContent = en.pages.privacyChoice.continue;

			continueButton.addEventListener("click", () => {
				continueAfterPrivacyChoice();
			});

			feedback.append(message, continueButton);

			// Replace previous feedback if the user makes another choice.
			page.querySelector(".privacy-choice-feedback")?.remove();
			page.append(feedback);

			// Make the explanation immediately available to keyboard users.
			message.focus();
		});

		appView.replaceChildren(page);
	},
	en.pages.privacyChoice.title,
);

registerRoute("404", renderNotFound, en.pages.notFound.title);

// I have moved the feature routes out of main.js so the team can
// connect their lesson, quiz and progress modules in one place.
// The shared pages and application startup can stay as they are.
registerFeatureRoutes(appView);

/*
  I check whether users have made a storage choice before the router
  displays the requested page. When someone opens a direct link for
  the first time, I include their requested route in the privacy
  choice URL so they can return to it afterwards.

  The application decides when a redirect is needed, while the router
  remains responsible for navigation.
*/
startRouter(
	(path) => {
		updateBreadcrumbs(getBreadcrumbItems(path));
	},
	(fullPath) => {
		const path = fullPath.split("?")[0];

		if (getStorageConsent() === null && path !== "privacy-choice") {
			return `privacy-choice?return=${encodeURIComponent(fullPath)}`;
		}

		return null;
	},
);
