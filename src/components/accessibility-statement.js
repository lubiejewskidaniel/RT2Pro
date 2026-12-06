import { en } from "../i18n/en.js";

export function renderAccessibilityStatement() {
	const content = en.pages.accessibilityStatement;

	const container = document.createElement("div");
	container.className = "accessibility-statement";

	const title = document.createElement("h1");
	title.textContent = content.title;

	container.appendChild(title);

	// Each section follows the same structure to keep the page consistent.
	const sections = [
		content.introduction,
		content.features,
		content.standards,
		content.limitations,
		content.improvements,
	];

	for (const section of sections) {
		const sectionElement = document.createElement("section");

		const heading = document.createElement("h2");
		heading.textContent = section.heading;

		sectionElement.appendChild(heading);

		if (section.text) {
			const paragraph = document.createElement("p");
			paragraph.textContent = section.text;
			sectionElement.appendChild(paragraph);
		}

		if (section.introduction) {
			const paragraph = document.createElement("p");
			paragraph.textContent = section.introduction;
			sectionElement.appendChild(paragraph);
		}

		if (section.items) {
			const list = document.createElement("ul");

			for (const item of section.items) {
				const listItem = document.createElement("li");
				listItem.textContent = item;
				list.appendChild(listItem);
			}

			sectionElement.appendChild(list);
		}

		container.appendChild(sectionElement);
	}

	return container;
}
