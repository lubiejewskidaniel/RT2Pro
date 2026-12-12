import { en } from "../i18n/en.js";
import {
	getPreferences,
	setPreference,
	resetPreferences,
} from "../core/preferences.js";
import {
	getStorageConsent,
	changeStorageConsent,
	removeSavedPreferences,
	removeSavedProgressData,
	savePreferences,
} from "../core/storage.js";
// FJA: Import visit-only progress reset for explicit data deletion action.
import { clearVisitProgress } from "../features/progress/progress-storage.js";

/*
  I keep the Settings interface separate from the preferences logic.
  The component displays the available controls and passes changes
  to the shared preferences module.

  I use native form controls because they already support keyboard
  interaction and work with screen readers when properly labelled.
  The settings can be applied immediately without requiring users
  to agree to browser storage.
*/

// Create a labelled checkbox for an on/off preference.
function createCheckbox(id, labelText, checked, onChange) {
	const wrapper = document.createElement("div");
	wrapper.className = "settings-option";

	const label = document.createElement("label");
	label.htmlFor = id;
	label.textContent = labelText;

	const checkbox = document.createElement("input");
	checkbox.type = "checkbox";
	checkbox.id = id;
	checkbox.checked = checked;

	checkbox.addEventListener("change", () => {
		onChange(checkbox.checked);
	});

	wrapper.append(label, checkbox);

	return wrapper;
}

export function renderSettings() {
	const content = en.pages.settings;
	const preferences = getPreferences();

	const page = document.createElement("div");
	page.className = "settings-page";

	const title = document.createElement("h1");
	title.textContent = content.title;

	const introduction = document.createElement("p");
	introduction.textContent = content.introduction;

	// Text and reading preferences.
	const readingSection = document.createElement("section");
	readingSection.className = "settings-section";

	const readingTitle = document.createElement("h2");
	readingTitle.textContent = content.reading.title;

	const textSizeLabel = document.createElement("label");
	textSizeLabel.htmlFor = "settings-text-size";
	textSizeLabel.textContent = content.reading.textSize;

	const textSizeSelect = document.createElement("select");
	textSizeSelect.id = "settings-text-size";

	const textSizes = [
		["normal", content.reading.normal],
		["large", content.reading.large],
		["extraLarge", content.reading.extraLarge],
	];

	for (const [value, label] of textSizes) {
		const option = document.createElement("option");
		option.value = value;
		option.textContent = label;
		textSizeSelect.append(option);
	}

	textSizeSelect.value = preferences.textSize;

	textSizeSelect.addEventListener("change", () => {
		setPreference("textSize", textSizeSelect.value);
	});

	const textSpacing = createCheckbox(
		"settings-text-spacing",
		content.reading.textSpacing,
		preferences.textSpacing,
		(checked) => setPreference("textSpacing", checked),
	);

	readingSection.append(
		readingTitle,
		textSizeLabel,
		textSizeSelect,
		textSpacing,
	);

	// Display preferences.
	const displaySection = document.createElement("section");
	displaySection.className = "settings-section";

	const displayTitle = document.createElement("h2");
	displayTitle.textContent = content.display.title;

	const highContrast = createCheckbox(
		"settings-high-contrast",
		content.display.highContrast,
		preferences.highContrast,
		(checked) => setPreference("highContrast", checked),
	);

	const simpleView = createCheckbox(
		"settings-simple-view",
		content.display.simpleView,
		preferences.simpleView,
		(checked) => setPreference("simpleView", checked),
	);

	displaySection.append(displayTitle, highContrast, simpleView);

	// Let users review and change their optional storage choice.
	const privacySection = document.createElement("section");
	privacySection.className = "settings-section";

	const privacyTitle = document.createElement("h2");
	privacyTitle.textContent = content.privacy.title;

	const privacyDescription = document.createElement("p");
	privacyDescription.textContent = content.privacy.description;

	const currentChoice = document.createElement("p");
	currentChoice.setAttribute("role", "status");

	function updateChoiceText() {
		const choice = getStorageConsent();

		const choiceLabel =
			choice === "allowed"
				? content.privacy.allowed
				: choice === "declined"
					? content.privacy.declined
					: content.privacy.unavailable;

		currentChoice.textContent = `${content.privacy.currentChoice}: ${choiceLabel}`;
	}

	updateChoiceText();

	const privacyActions = document.createElement("div");
	privacyActions.className = "settings-privacy-actions";

	const allowButton = document.createElement("button");
	allowButton.type = "button";
	allowButton.textContent = content.privacy.allow;

	const declineButton = document.createElement("button");
	declineButton.type = "button";
	declineButton.textContent = content.privacy.decline;

	const privacyFeedback = document.createElement("p");
	privacyFeedback.className = "settings-status";
	privacyFeedback.setAttribute("role", "status");

	function handleStorageChoice(choice) {
		const result = changeStorageConsent(choice);

		if (!result) {
			return;
		}

		updateChoiceText();

		if (!result.choiceSaved) {
			privacyFeedback.textContent = content.privacy.storageUnavailable;
			return;
		}

		if (choice === "declined" && !result.preferencesRemoved) {
			privacyFeedback.textContent = content.data.clearUnavailable;
			return;
		}

		if (choice === "allowed") {
			if (!result.storageAvailable) {
				privacyFeedback.textContent = en.pages.privacyChoice.saveUnavailable;
				return;
			}

			// Saving the preferences already in use when storage is allowed again.
			// This keeps the current accessibility settings after a reload.
			const preferencesSaved = savePreferences(getPreferences());

			if (!preferencesSaved) {
				privacyFeedback.textContent = en.pages.privacyChoice.saveUnavailable;
				return;
			}
		}

		privacyFeedback.textContent = "";
	}

	allowButton.addEventListener("click", () => {
		handleStorageChoice("allowed");
	});

	declineButton.addEventListener("click", () => {
		handleStorageChoice("declined");
	});

	privacyActions.append(allowButton, declineButton);

	privacySection.append(
		privacyTitle,
		privacyDescription,
		currentChoice,
		privacyActions,
		privacyFeedback,
	);

	/*
		I let users remove their saved preferences without deleting
		unrelated browser data. I also check the result before showing
		a success message.
		*/
	const dataSection = document.createElement("section");
	dataSection.className = "settings-section";

	const dataTitle = document.createElement("h2");
	dataTitle.textContent = content.data.title;

	const dataDescription = document.createElement("p");
	dataDescription.textContent = content.data.description;

	const deleteButton = document.createElement("button");
	deleteButton.type = "button";
	deleteButton.className = "settings-reset";
	deleteButton.textContent = content.data.clear;

	const dataStatus = document.createElement("p");
	dataStatus.className = "settings-status";
	dataStatus.setAttribute("role", "status");

	deleteButton.addEventListener("click", () => {
		const confirmed = window.confirm(content.data.confirm);

		if (!confirmed) {
			return;
		}

		// FJA: Delete saved preferences, saved progress, and visit-only progress together.
		const preferencesRemoved = removeSavedPreferences();
		const progressRemoved = removeSavedProgressData();
		clearVisitProgress();
		const removed = preferencesRemoved && progressRemoved;

		dataStatus.textContent = removed
			? content.data.cleared
			: content.data.clearUnavailable;
	});

	dataSection.append(dataTitle, dataDescription, deleteButton, dataStatus);

	// Reset all accessibility preferences to their defaults.
	const resetButton = document.createElement("button");
	resetButton.type = "button";
	resetButton.className = "settings-reset";
	resetButton.textContent = content.reset;

	const status = document.createElement("p");
	status.className = "settings-status";
	status.setAttribute("role", "status");

	resetButton.addEventListener("click", () => {
		resetPreferences();

		const defaults = getPreferences();

		textSizeSelect.value = defaults.textSize;
		document.getElementById("settings-text-spacing").checked =
			defaults.textSpacing;
		document.getElementById("settings-high-contrast").checked =
			defaults.highContrast;
		document.getElementById("settings-simple-view").checked =
			defaults.simpleView;

		status.textContent = content.resetDone;
	});

	page.append(
		title,
		introduction,
		readingSection,
		displaySection,
		privacySection,
		dataSection,
		resetButton,
		status,
	);

	return page;
}
