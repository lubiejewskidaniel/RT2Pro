/*
  Hash-based routing for the shared application layout.
  Keeps the displayed view, page title and navigation state in sync.
*/

const routes = new Map();

// I added parameterised routes so lessons and quizzes can share the
// same page structure without registering each lesson separately.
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

// I kept the router independent of the privacy logic.
// The application can check a requested route before it is rendered,
// while the router remains responsible for navigation.
export function startRouter(onRouteChange, beforeRoute) {
	function renderCurrentRoute(moveFocus = false) {
		const fullPath = getCurrentRoute();

		// Separate the route from its query parameters so a URL such as
		// privacy-choice?return=lesson%2Fonline-safety still matches
		// the registered privacy-choice route.
		const path = fullPath.split("?")[0];

		// Check whether a redirect is needed before rendering a page.
		// This avoids briefly displaying the requested page when
		// a first-time visitor needs to make their storage choice.
		const redirectPath = beforeRoute?.(fullPath);

		if (redirectPath && redirectPath !== fullPath) {
			window.location.replace(
				`${window.location.pathname}${window.location.search}#${redirectPath}`,
			);
			return;
		}

		const route = findRoute(path);

		// Display the 404 view for an unrecognised route rather than
		// leaving the content from the previous page on screen.
		if (!route) {
			const notFoundRoute = routes.get("404");

			if (notFoundRoute) {
				notFoundRoute.renderView();
				updateNavigation(path);
				document.title = `${notFoundRoute.title} | 4Learn`;
				onRouteChange?.(path);

				if (moveFocus) {
					document.getElementById("main-content")?.focus({
						preventScroll: true,
					});

					window.scrollTo(0, 0);
				}
			}

			return;
		}

		// Pass URL parameters to the appropriate lesson or quiz view.
		route.renderView(route.params);
		updateNavigation(path);
		document.title = `${route.title} | 4Learn`;
		onRouteChange?.(path);

		// Focus is moved after navigation, but not on initial page load.
		if (moveFocus) {
			document.getElementById("main-content")?.focus({
				preventScroll: true,
			});

			window.scrollTo(0, 0);
		}
	}

	window.addEventListener("hashchange", () => {
		renderCurrentRoute(true);
	});

	renderCurrentRoute();
}
