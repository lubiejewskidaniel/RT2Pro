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

/*
  Optional preferences should only be stored when the user has
  allowed storage. If storage is blocked or unavailable, the
  application should still work with in-memory preferences.
*/

const PREFERENCES_KEY = "4learn-preferences";
// FJA: Added dedicated storage key for persisted progress data.
const PROGRESS_KEY = "4learn-progress";

// Read previously saved preferences only when storage is allowed.
export function loadSavedPreferences() {
	if (!canSaveData()) {
		return null;
	}

	try {
		const saved = localStorage.getItem(PREFERENCES_KEY);
		return saved ? JSON.parse(saved) : null;
	} catch {
		return null;
	}
}

// Save preferences only when the user has allowed optional storage.
export function savePreferences(preferences) {
	if (!canSaveData()) {
		return false;
	}

	try {
		localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
		return true;
	} catch {
		return false;
	}
}

/*
  I want users to be able to remove their saved preferences without clearing unrelated browser data. 
  I only remove the key used by 4Learn for preferences. This also allows us to report when the browser prevents
  the removal instead of incorrectly claiming success.
*/
export function removeSavedPreferences() {
	try {
		localStorage.removeItem(PREFERENCES_KEY);

		return localStorage.getItem(PREFERENCES_KEY) === null;
	} catch {
		return false;
	}
}

/*
  FJA: Progress data uses the same guarded storage pattern as preferences.
  The feature module remains responsible for validating progress values.
*/
export function loadSavedProgressData() {
	if (!canSaveData()) {
		return null;
	}

	try {
		const saved = localStorage.getItem(PROGRESS_KEY);
		return saved ? JSON.parse(saved) : null;
	} catch {
		return null;
	}
}

// FJA: Save progress data only when optional storage is allowed and available.
export function saveProgressData(progressObject) {
	if (!canSaveData()) {
		return false;
	}

	try {
		localStorage.setItem(PROGRESS_KEY, JSON.stringify(progressObject));
		return true;
	} catch {
		return false;
	}
}

/*
  FJA: Remove only saved progress data for this application key and confirm
  the key is no longer present before reporting success.
*/
export function removeSavedProgressData() {
	try {
		localStorage.removeItem(PROGRESS_KEY);
		return localStorage.getItem(PROGRESS_KEY) === null;
	} catch {
		return false;
	}
}

/*
  I would like users to be able to change their storage choice in Settings.
  If they withdraw consent, I also try to remove preferences saved earlier. I keep the results separate because saving the new choice
  and deleting existing data can fail independently. Application must not claim that data was deleted unless
  the browser confirms it is no longer stored.
*/
export function changeStorageConsent(choice) {
	if (choice !== "allowed" && choice !== "declined") {
		return null;
	}

	const choiceSaved = setStorageConsent(choice);

	if (choice === "declined") {
		// FJA: When consent is withdrawn, remove both saved preferences and progress.
		const preferencesRemoved = removeSavedPreferences();
		const progressRemoved = removeSavedProgressData();

		return {
			choiceSaved,
			preferencesRemoved,
			progressRemoved,
		};
	}

	return {
		choiceSaved,
		storageAvailable: canSaveData(),
	};
}
