/*
  Hash-based routing for the shared application layout.
  Keeps the displayed view, page title and navigation state in sync.
*/

const routes = new Map();

// This time I am preparing the router to recognise URLs that contain a lesson or quiz identifier.
// Previously, I could only register fixed routes such as Home or Settings. This change will
// allow different lessons and quizzes to use the same page structure without creating a separate route for every item.
// First, I check if the address matches an existing route if not I try to match a route that contains a parameter.
function findRoute(path) {
	const exactRoute = routes.get(path);

	if (exactRoute) {
		return { ...exactRoute, params: {} };
	}

	for (const [registeredPath, route] of routes) {
		const routeParts = registeredPath.split("/");
		const pathParts = path.split("/");

		if (routeParts.length !== pathParts.length) {
			continue;
		}

		const params = {};
		let matches = true;

		for (let i = 0; i < routeParts.length; i++) {
			if (routeParts[i].startsWith(":")) {
				if (!pathParts[i]) {
					matches = false;
					break;
				}

				params[routeParts[i].slice(1)] = pathParts[i];
			} else if (routeParts[i] !== pathParts[i]) {
				matches = false;
				break;
			}
		}

		if (matches) {
			return { ...route, params };
		}
	}

	return null;
}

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
	const links = document.querySelectorAll(
		".main-navigation a, .footer-navigation a",
	);

	for (const link of links) {
		if (link.getAttribute("href") === `#${path}`) {
			link.setAttribute("aria-current", "page");
		} else {
			link.removeAttribute("aria-current");
		}
	}
}

// Router now accepts a callback so other parts of the app can react when the user moves between pages.
// I chose this way to keep breadcrumb updates separate from the routing logic itself.
export function startRouter(onRouteChange) {
	function renderCurrentRoute(moveFocus = false) {
		const path = getCurrentRoute();
		// I am now using the route matching function instead of looking up exact URLs only. This allows the router to recognise lesson and
		// quiz addresses with different identifiers while keeping the existing Home, Lessons, etc. routes working as before.
		const route = findRoute(path);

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
				onRouteChange?.(path); // Let the shared layout know which page is now being displayed.

				if (moveFocus) {
					// Move focus to the new content without triggering automatic scrolling.
					document.getElementById("main-content")?.focus({
						preventScroll: true,
					});

					// Start each newly opened page from the top.
					window.scrollTo(0, 0);
				}
			}

			return;
		}

		// This allows the router to pass the lesson or quiz ID
		// to the function responsible for displaying the correct view.
		route.renderView(route.params);
		updateNavigation(path);
		document.title = `${route.title} | 4Learn`;
		onRouteChange?.(path); // also here I want to let shared layout know which page is being displayed.

		// Focus changes only after navigation, not on the first page load.
		if (moveFocus) {
			// Move focus to the new content without triggering automatic scrolling.
			document.getElementById("main-content")?.focus({
				preventScroll: true,
			});

			// Start each newly opened page from the top.
			window.scrollTo(0, 0);
		}
	}

	window.addEventListener("hashchange", () => {
		renderCurrentRoute(true);
	});

	renderCurrentRoute();
}
