/* Shared English text for the application interface.
   Feature-specific text can be kept in separate modules. */

import { common } from "./en/common.js";
import { navigationText } from "./en/navigation.js";
import { pagesText } from "./en/pages.js";
import { footerText } from "./en/footer.js";
import { accessibilityStatement } from "./en/accessibility-statement.js";
import { about } from "./en/about.js";
import { privacy } from "./en/privacy.js";
import { privacyChoice } from "./en/privacy-choice.js";
import { settings } from "./en/settings.js";
import { home } from "./en/home.js";
// FJA: Import quiz and progress localisation modules.
import { quiz } from "./en/quiz.js";
import { progress } from "./en/progress.js";

export const en = {
	...common,
	...navigationText,
	...pagesText,
	...footerText,
	// FJA: Expose quiz and progress localisation through en.quiz and en.progress.
	quiz,
	progress,

	pages: {
		...pagesText.pages,
		accessibilityStatement,
		about,
		privacy,
		privacyChoice,
		settings,
		home,
	},
};
