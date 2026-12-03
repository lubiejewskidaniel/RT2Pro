import { en } from "../i18n/en.js";

// Now is stage when I am creating a shared component for breadcrumb navigation.
// I want users to see where they are in the application and easily return to earlier pages.
// Keeping this in one component will also help me avoid repeating the same navigation code across different views.
// I am using nav and an ordered list to help users navigate back
// to previous pages. The current page is not clickable and uses
// aria-current="page" so screen readers can identify it.

export function renderBreadcrumbs(items) {
	const nav = document.createElement("nav");
	nav.setAttribute("aria-label", en.breadcrumbs.label);
	nav.className = "breadcrumbs";

	const list = document.createElement("ol");

	items.forEach((item, index) => {
		const listItem = document.createElement("li");
		const isCurrentPage = index === items.length - 1;

		if (isCurrentPage) {
			const currentPage = document.createElement("span");
			currentPage.textContent = item.label;
			currentPage.setAttribute("aria-current", "page");
			listItem.appendChild(currentPage);
		} else {
			const link = document.createElement("a");
			link.href = `#${item.path}`;
			link.textContent = item.label;
			listItem.appendChild(link);
		}

		list.appendChild(listItem);
	});

	nav.appendChild(list);

	return nav;
}
