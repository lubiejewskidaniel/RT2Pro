import { getStorageConsent } from "../../core/storage.js";
import { lessons } from "../lessons/lessons-data.js";
import { readProgress } from "./progress-storage.js";

import { en } from "../../i18n/en.js";

export function renderProgress(appView) {
	const consent = getStorageConsent();
	const { results, storageError } = readProgress(consent);
	const completed = lessons.filter((lesson) =>
		Object.hasOwn(results, lesson.slug),
	).length;
	// Overall progress measures completed lessons, not the average quiz score.
	const percentage = lessons.length
		? Math.round((completed / lessons.length) * 100)
		: 0;

	// The totals help compare recorded quiz completion with the displayed progress.
	// storageError distinguishes a storage fallback from normal visit-only progress.
	console.debug("[progress] Rendering summary", {
		completed,
		totalLessons: lessons.length,
		percentage,
		storageError,
	});

	const page = document.createElement("section");
	page.className = "lessons-page";

	const heading = document.createElement("h1");
	heading.textContent = en.progress.title;

	const intro = document.createElement("p");
	intro.textContent = en.progress.intro;

	const notice = document.createElement("p");
	notice.className = "lesson-meta";
	notice.setAttribute("role", "status");
	notice.textContent = storageError
		? en.progress.notice.readError
		: consent === "allowed"
			? en.progress.notice.savedWhenAvailable
			: en.progress.notice.visitOnly;

	const summary = document.createElement("section");
	summary.className = "lesson-card";

	const summaryTitle = document.createElement("h2");
	summaryTitle.textContent = en.progress.summary.title;

	const count = document.createElement("p");
	count.textContent = en.progress.summary.lessonCompletion(
		completed,
		lessons.length,
		percentage,
	);

	const bar = document.createElement("progress");
	bar.max = 100;
	bar.value = percentage;
	bar.setAttribute("aria-label", en.progress.summary.ariaLabel);
	bar.style.width = "100%";
	summary.append(summaryTitle, count, bar);

	const listTitle = document.createElement("h2");
	listTitle.textContent = en.progress.list.title;

	const list = document.createElement("ul");
	list.className = "lesson-list";

	for (const lesson of lessons) {
		// A recorded result counts as complete, even when the score is zero.
		const isComplete = Object.hasOwn(results, lesson.slug);

		const item = document.createElement("li");
		item.className = "lesson-card";

		const marker = document.createElement("span");
		marker.className = "lesson-meta";
		marker.setAttribute("aria-hidden", "true");
		marker.textContent = isComplete
			? en.progress.list.completed
			: en.progress.list.notStarted;

		const title = document.createElement("span");
		title.style.fontWeight = "700";
		title.textContent = lesson.title;

		const status = document.createElement("span");
		status.textContent = isComplete
			? en.progress.list.quizScore(results[lesson.slug])
			: en.progress.list.quizNotCompleted;

		const link = document.createElement("a");
		link.className = "lesson-button";
		link.href = `#lesson/${lesson.slug}`;
		link.textContent = isComplete
			? en.progress.list.buttons.review
			: en.progress.list.buttons.start;
		link.setAttribute(
			"aria-label",
			en.progress.list.lessonAriaLabel(link.textContent, lesson.title),
		);

		item.append(marker, title, status, link);
		list.append(item);
	}

	page.append(heading, intro, notice, summary, listTitle, list);
	appView.replaceChildren(page);
}
