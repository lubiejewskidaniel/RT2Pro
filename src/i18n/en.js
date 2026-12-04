/* Shared English text for the application interface.
   Feature-specific text can be kept in separate modules. */

import { common } from "./en/common.js";
import { navigationText } from "./en/navigation.js";
import { pagesText } from "./en/pages.js";
import { footerText } from "./en/footer.js";

export const en = {
	...common,
	...navigationText,
	...pagesText,
	...footerText,
};
