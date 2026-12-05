import { en } from "../i18n/en.js";

export function renderFooter() {
	const footer = document.getElementById("site-footer");

	if (!footer) {
		return;
	}

	const container = document.createElement("div");
	container.className = "site-container";

	// Keeps the branding and supporting text together.
	const brand = document.createElement("div");
	brand.className = "footer-brand";

	const name = document.createElement("p");
	name.className = "footer-title";
	name.textContent = en.app.name;

	const description = document.createElement("p");
	description.textContent = en.footer.description;

	const supportingText = document.createElement("p");
	supportingText.textContent = en.footer.supportingText;

	brand.append(name, description, supportingText);

	// Using separate navigation landmark for the footer links.
	const nav = document.createElement("nav");
	nav.className = "footer-navigation";
	nav.setAttribute("aria-label", en.accessibility.footerNavigation);

	const heading = document.createElement("p");
	heading.className = "footer-heading";
	heading.textContent = en.footer.informationHeading;

	const list = document.createElement("ul");

	const links = [
		{ label: en.navigation.about, route: "#about" },
		{ label: en.navigation.accessibility, route: "#accessibility" },
		{ label: en.navigation.privacy, route: "#privacy" },
	];

	for (const item of links) {
		const listItem = document.createElement("li");
		const link = document.createElement("a");

		link.href = item.route;
		link.textContent = item.label;

		listItem.append(link);
		list.append(listItem);
	}

	nav.append(heading, list);

	const attribution = document.createElement("p");
	attribution.className = "footer-attribution";
	attribution.textContent = `© ${new Date().getFullYear()} ${en.app.name} · ${en.footer.attribution}`;

	container.append(brand, nav, attribution);
	footer.replaceChildren(container);
}
