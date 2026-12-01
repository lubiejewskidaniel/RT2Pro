import { en } from "../i18n/en.js";

export function renderHeader() {
	const header = document.getElementById("site-header");

	if (!header) {
		return;
	}

	const container = document.createElement("div");
	container.className = "site-container";

	const logo = document.createElement("a");
	logo.className = "site-logo";
	logo.href = "#home";
	logo.textContent = en.app.name;
	logo.setAttribute("aria-label", en.app.homeLabel);

	const nav = document.createElement("nav");
	nav.className = "main-navigation";
	nav.setAttribute("aria-label", en.accessibility.mainNavigation);

	const list = document.createElement("ul");

	// Keep navigation labels in en.js rather than hard-coding UI text.
	const links = [
		{ label: en.navigation.home, route: "#home" },
		{ label: en.navigation.lessons, route: "#lessons" },
		{ label: en.navigation.progress, route: "#progress" },
		{ label: en.navigation.settings, route: "#settings" },
	];

	for (const item of links) {
		const listItem = document.createElement("li");
		const link = document.createElement("a");

		link.href = item.route;
		link.textContent = item.label;

		// The router will take over the active link state later.
		if (item.route === "#home") {
			link.setAttribute("aria-current", "page");
		}

		listItem.append(link);
		list.append(listItem);
	}

	nav.append(list);
	container.append(logo, nav);
	header.replaceChildren(container);
}
