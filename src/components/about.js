import { en } from "../i18n/en.js";

export function renderAbout() {
	const content = en.pages.about;

	const container = document.createElement("div");
	container.className = "about-page";

	const title = document.createElement("h1");
	title.textContent = content.title;

	container.appendChild(title);

	// Keep each section consistent and easy to follow.
	const sections = [
		content.introduction,
		content.purpose,
		content.topics,
		content.approach,
		content.responsibility,
		content.project,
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
