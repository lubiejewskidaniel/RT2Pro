import {
	canSaveData,
	loadSavedProgressData,
	saveProgressData,
	removeSavedProgressData,
} from "../../core/storage.js";

// Results remain available for this visit even when browser saving is turned off.
const visitResults = Object.create(null);

export function readProgress(consent) {
	if (consent !== "allowed") {
		// The result count helps trace visit-only progress when saving isn't allowed.
		console.debug("[progress-storage] Reading visit-only progress", {
			results: Object.keys(visitResults).length,
		});
		return { results: { ...visitResults }, storageError: false };
	}

	try {
		// Consent alone doesn't guarantee that browser storage is available.
		if (!canSaveData()) {
			// This marks unavailable storage, rather than a failure to read saved scores.
			console.debug(
				"[progress-storage] Browser storage unavailable; using visit progress",
			);
			return { results: { ...visitResults }, storageError: true };
		}

		const parsed = loadSavedProgressData() ?? {};
		if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
			throw new Error("Invalid saved progress");
		}

		// Saved scores are checked before they reach the progress page.
		const results = Object.create(null);
		for (const [slug, score] of Object.entries(parsed)) {
			if (
				typeof score !== "number" ||
				!Number.isFinite(score) ||
				score < 0 ||
				score > 100
			) {
				throw new Error("Invalid saved quiz score");
			}
			results[slug] = score;
		}

		// A result from this visit takes priority over an older saved result.
		for (const [slug, score] of Object.entries(results)) {
			if (!Object.hasOwn(visitResults, slug)) {
				visitResults[slug] = score;
			}

		}
		// Saved and visit counts help trace restoration without logging individual scores.
		console.debug("[progress-storage] Progress loaded", {
			savedResults: Object.keys(results).length,
			visitResults: Object.keys(visitResults).length,
		});

		return { results: { ...results, ...visitResults }, storageError: false };
	} catch {
		// This marks the read-error fallback without exposing the stored contents.
		console.debug("[progress-storage] Could not read progress; using visit progress");
		return { results: { ...visitResults }, storageError: true };
	}
}

export function recordQuizResult(slug, percentage, consent) {
	const { results, storageError } = readProgress(consent);
	// The visit copy is updated first so a failed save won't lose the result.
	visitResults[slug] = percentage;

	if (consent !== "allowed") {
		// The percentage helps correlate the visit-only result with the results screen.
		console.debug("[progress-storage] Result kept for this visit", { percentage });
		return true;
	}

	if (storageError) {
		// This distinguishes a skipped save from a write attempt that failed.
		console.debug(
			"[progress-storage] Result kept for this visit; saving unavailable",
		);
		return false;
	}

	try {
		results[slug] = percentage;
		const saved = saveProgressData(results);

		// The percentage and save outcome help trace persistence and the results notice.
		console.debug("[progress-storage] Save attempted", { percentage, saved });

		return saved;
	} catch {
		// This marks an exception during saving; the visit copy remains available.
		console.debug("[progress-storage] Save failed; result kept for this visit");
		return false;
	}
}

// Removing the saved copy leaves the current visit's results available.
export function removeSavedProgress() {
	const removed = removeSavedProgressData();

	// The removal outcome helps spot blocked deletion; true means the copy is absent.
	console.debug("[progress-storage] Saved progress removal attempted", { removed });

	return removed;
}

// An explicit data deletion also clears the results held in memory.
export function clearVisitProgress() {
	// The count shows how many visit results are about to be cleared by deletion.
	console.debug("[progress-storage] Clearing visit progress", {
		results: Object.keys(visitResults).length,
	});

	for (const slug of Object.keys(visitResults)) {
		delete visitResults[slug];
	}
}
