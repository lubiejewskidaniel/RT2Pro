import { en } from "../i18n/en.js";

/*
  I decided to keep the Home page in a separate component rather
  than building it directly in main.js.
  This keeps the main application focused on routing and allows
  me to develop the Home page without affecting other views.
  I use semantic HTML for the main sections and normal links for
  navigation. This provides basic keyboard and screen reader
  support without adding unnecessary JavaScript.
*/

// Create a feature card using text from the shared i18n module.
function createFeatureCard(content) {
	const card = document.createElement("article");
	card.className = "home-feature-card";

	const label = document.createElement("p");
	label.className = "home-feature-label";
	label.textContent = content.label;

	const title = document.createElement("h2");
	title.textContent = content.title;

	const description = document.createElement("p");
	description.textContent = content.description;

	card.append(label, title, description);

	return card;
}

/*
  I only show Welcome Back when real learning progress is available. Storage consent alone does not mean someone has completed a lesson.
  The progress data will come from the team's progress module once it has been integrated. Until then, new users see the normal
  Home page without this section.
*/
function createWelcomeBack(progress) {
	if (!progress || progress.completedLessons <= 0) {
		return null;
	}

	const content = en.pages.home.welcomeBack;

	const section = document.createElement("section");
	section.className = "home-welcome-back";

	const title = document.createElement("h2");
	title.textContent = content.title;

	const description = document.createElement("p");
	description.textContent = content.description;

	const continueLink = document.createElement("a");
	continueLink.href = "#lessons";
	continueLink.textContent = content.continueLearning;

	section.append(title, description, continueLink);

	return section;
}

export function renderHome(progress = null) {
	const content = en.pages.home;

	const page = document.createElement("div");
	page.className = "home-page";

	// Hero introduces the app and provides the main navigation actions.
	const hero = document.createElement("section");
	hero.className = "home-hero";

	const heroContent = document.createElement("div");
	heroContent.className = "home-hero-content";

	const tagline = document.createElement("p");
	tagline.className = "home-hero-tagline";
	tagline.textContent = content.hero.tagline;

	const title = document.createElement("h1");
	title.textContent = content.hero.title;

	const description = document.createElement("p");
	description.textContent = content.hero.description;

	const heroActions = document.createElement("div");
	heroActions.className = "home-hero-actions";

	const startLink = document.createElement("a");
	startLink.href = "#lessons";
	startLink.textContent = content.hero.startLearning;

	const aboutLink = document.createElement("a");
	aboutLink.href = "#about";
	aboutLink.textContent = content.hero.about;

	heroActions.append(startLink, aboutLink);
	heroContent.append(tagline, title, description, heroActions);

	// The illustration supports the visual design but does not add
	// information needed to understand or use the page.
	const heroImage = document.createElement("div");
	heroImage.className = "home-hero-image";

	const illustration = document.createElement("img");
	illustration.src = "./src/assets/images/home-hero.webp";
	illustration.alt = "";
	illustration.width = 1400;
	illustration.height = 933;
	illustration.decoding = "async";

	heroImage.append(illustration);

	hero.append(heroContent, heroImage);

	// Three cards introduce the main benefits of 4Learn.
	const features = document.createElement("section");
	features.className = "home-features";
	features.setAttribute("aria-label", content.features.label);

	features.append(
		createFeatureCard(content.features.lessons),
		createFeatureCard(content.features.accessibility),
		createFeatureCard(content.features.progress),
	);

	page.append(hero, features);

	// Add Welcome Back only when saved learning progress exists.
	const welcomeBack = createWelcomeBack(progress);

	if (welcomeBack) {
		page.append(welcomeBack);
	}

	return page;
}
