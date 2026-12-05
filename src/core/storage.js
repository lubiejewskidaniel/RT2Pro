/*
  I want users to decide whether 4Learn can save their progress and
  preferences. They should still be able to use lessons and quizzes
  without agreeing to save anything.

  I am keeping the storage logic in one place so other parts of the
  application do not need to work with localStorage directly.
*/

const STORAGE_CONSENT_KEY = "4learn-storage-consent";

// Keep the latest choice while the current page is open.
let currentChoice = null;

// Check for a choice made during this visit or saved in the browser.
export function getStorageConsent() {
	if (currentChoice !== null) {
		return currentChoice;
	}

	try {
		const savedChoice = localStorage.getItem(STORAGE_CONSENT_KEY);

		if (savedChoice === "allowed" || savedChoice === "declined") {
			return savedChoice;
		}
	} catch {
		// Browser storage may be blocked or unavailable.
	}

	return null;
}

// Keep the user's choice even if the browser cannot save it permanently.
export function setStorageConsent(choice) {
	if (choice !== "allowed" && choice !== "declined") {
		return false;
	}

	currentChoice = choice;

	try {
		localStorage.setItem(STORAGE_CONSENT_KEY, choice);
		return true;
	} catch {
		return false;
	}
}

// Check whether optional data can currently be saved.
export function canSaveData() {
	if (getStorageConsent() !== "allowed") {
		return false;
	}

	try {
		const testKey = "4learn-storage-check";

		localStorage.setItem(testKey, "test");
		localStorage.removeItem(testKey);

		return true;
	} catch {
		return false;
	}
}
