import { en } from "./i18n/en.js";
import { renderHeader } from "./components/header.js";

renderHeader();

const skipLink = document.getElementById("skip-link");

if (skipLink) {
	// Give the skip link its label before making it available.
	skipLink.textContent = en.accessibility.skipLink;
	skipLink.hidden = false;
}

const appView = document.getElementById("app-view");

if (appView) {
	// The Home view is temporary until the router handles page changes.
	const title = document.createElement("h1");
	title.textContent = en.pages.home.title;

	const description = document.createElement("p");
	description.textContent = en.pages.home.description;

	appView.replaceChildren(title, description);
}
