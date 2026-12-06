/*
  I decided to keep this component separate from the storage logic.
  It only displays the information and lets users make their choice,
  while the application handles what happens afterwards.
  I used standard HTML buttons because they already support keyboard
  navigation and do not need extra ARIA attributes.
  Both options are treated equally, as I do not want to push users
  towards allowing storage. They should be able to decline without
  losing access to lessons or quizzes.
  I also kept the text in our shared i18n files so it can be updated
  without changing the component.
*/

import { en } from "../i18n/en.js";

export function renderPrivacyChoice(onChoice) {
	const content = en.pages.privacyChoice;

	const container = document.createElement("div");
	container.className = "privacy-choice-page";

	const title = document.createElement("h1");
	title.textContent = content.title;

	const introduction = document.createElement("p");
	introduction.textContent = content.introduction;

	const explanation = document.createElement("p");
	explanation.textContent = content.explanation;

	const actions = document.createElement("div");
	actions.className = "privacy-choice-actions";

	const allowButton = document.createElement("button");
	allowButton.type = "button";
	allowButton.textContent = content.allow;

	const declineButton = document.createElement("button");
	declineButton.type = "button";
	declineButton.textContent = content.decline;

	// Pass the choice back so the application can handle storage.
	allowButton.addEventListener("click", () => {
		onChoice("allowed");
	});

	declineButton.addEventListener("click", () => {
		onChoice("declined");
	});

	actions.append(allowButton, declineButton);

	container.append(title, introduction, explanation, actions);

	return container;
}
