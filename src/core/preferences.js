import { loadSavedPreferences, savePreferences } from "./storage.js";

/*
  I keep accessibility preferences separate from the Settings page so they can also be used by other parts of 4Learn.
  Users should be able to change how the application looks even when they decline optional storage. Their preferences will only
  be saved between visits if storage has been allowed.
*/

const defaultPreferences = {
	textSize: "normal",
	textSpacing: false,
	highContrast: false,
	simpleView: false,
};

let currentPreferences = { ...defaultPreferences };

// I want to check values before applying preferences loaded from the browser.
function isValidPreference(name, value) {
	if (!(name in defaultPreferences)) {
		return false;
	}

	if (name === "textSize") {
		return ["normal", "large", "extraLarge"].includes(value);
	}

	return typeof value === "boolean";
}

// Return copy so other modules cannot change the state directly.
export function getPreferences() {
	return { ...currentPreferences };
}

// Apply preferences to the whole application.
export function applyPreferences() {
	const root = document.documentElement;

	root.dataset.textSize = currentPreferences.textSize;
	root.dataset.textSpacing = String(currentPreferences.textSpacing);
	root.dataset.highContrast = String(currentPreferences.highContrast);
	root.dataset.simpleView = String(currentPreferences.simpleView);
}

// Load saved preferences when storage is allowed.
// Invalid values are ignored rather than applied to the interface.
export function initialisePreferences() {
	currentPreferences = { ...defaultPreferences };

	const saved = loadSavedPreferences();

	if (saved && typeof saved === "object" && !Array.isArray(saved)) {
		for (const [name, value] of Object.entries(saved)) {
			if (isValidPreference(name, value)) {
				currentPreferences[name] = value;
			}
		}
	}

	applyPreferences();
}

// Apply changes immediately and save them only when permitted.
export function setPreference(name, value) {
	if (!isValidPreference(name, value)) {
		return false;
	}

	currentPreferences[name] = value;
	applyPreferences();

	savePreferences(currentPreferences);

	return true;
}

// Restore default settings and update saved preferences if permitted.
export function resetPreferences() {
	currentPreferences = { ...defaultPreferences };
	applyPreferences();

	savePreferences(currentPreferences);
}
