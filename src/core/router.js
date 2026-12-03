/*
  Hash-based routing for the shared application layout.
  Keeps the displayed view, page title and navigation state in sync.
*/

const routes = new Map();

export function registerRoute(path, renderView, title) {
	routes.set(path, { renderView, title });
}

export function getCurrentRoute() {
	return window.location.hash.slice(1) || "home";
}

export function navigate(path) {
	window.location.hash = path;
}

function updateNavigation(path) {
	const links = document.querySelectorAll(".main-navigation a");

	for (const link of links) {
		if (link.getAttribute("href") === `#${path}`) {
			link.setAttribute("aria-current", "page");
		} else {
			link.removeAttribute("aria-current");
		}
	}
}

export function startRouter() {
	function renderCurrentRoute(moveFocus = false) {
		const path = getCurrentRoute();
		const route = routes.get(path);

		if (!route) {
			return;
		}

		route.renderView();
		updateNavigation(path);
		document.title = `${route.title} | 4Learn`;

		// Focus changes only after navigation, not on the first page load.
		if (moveFocus) {
			document.getElementById("main-content")?.focus();
		}
	}

	window.addEventListener("hashchange", () => {
		renderCurrentRoute(true);
	});

	renderCurrentRoute();
}
