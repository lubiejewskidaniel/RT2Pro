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

		// At this stage, I am adding basic handling for routes that do not exist.
		// Previously, the router would simply stop and leave the previous page visible.
		// I have changed this so the application can display a 404 page instead,
		// update the page title and manage focus when navigating to an invalid URL.
		// I am keeping the original URL so the user can see which route was requested.
		if (!route) {
			const notFoundRoute = routes.get("404");

			if (notFoundRoute) {
				notFoundRoute.renderView();
				updateNavigation(path);
				document.title = `${notFoundRoute.title} | 4Learn`;

				if (moveFocus) {
					document.getElementById("main-content")?.focus();
				}
			}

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
