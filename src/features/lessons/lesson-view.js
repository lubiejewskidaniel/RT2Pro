import { lessons } from "./lessons-data.js";

export function renderLesson(appView, params) {
    const lesson = lessons.find((item) => item.slug === params.slug);

    if (!lesson) {
        appView.innerHTML = `
			<section class="page-section">
				<h1>Lesson not found</h1>
				<p>Sorry, we could not find that lesson.</p>
				<a href="#lessons" class="lesson-back-link">Back to lessons</a>
			</section>
		`;
        return;
    }

    appView.innerHTML = `
		<article class="lesson-view">
			<a href="#lessons" class="back-link">Back to lessons</a>

			<header class="lesson-header">
				<p class="lesson-meta">
					${lesson.duration} · ${lesson.level}
				</p>

				<h1>${lesson.title}</h1>

				<p>${lesson.description}</p>
			</header>

<nav class="lesson-navigation" aria-label="On this page">
    <h2>On this page</h2>

    <ul>
        ${lesson.sections.map((section, index) => `
            <li>
                <a href="#${section.id}" data-section-link="${section.id}">
                    <span>${section.title}</span>
                </a>
            </li>
        `).join("")}

        <li>
            <a href="#key-takeaways" data-section-link="key-takeaways">
                <span>Key takeaways</span>
            </a>
        </li>
    </ul>
</nav>

			<div class="lesson-content">
				${lesson.sections.map((section) => `
					<section id="${section.id}">
						<h2>${section.title}</h2>

						${section.content.map((paragraph) => `
							<p>${paragraph}</p>
						`).join("")}
					</section>
				`).join("")}

				<section id="key-takeaways">
					<h2>Key takeaways</h2>

					<ul>
						${lesson.takeaways.map((takeaway) => `
							<li>${takeaway}</li>
						`).join("")}
					</ul>
				</section>
			</div>

			<a href="#quiz/${lesson.slug}" class="lesson-quiz-link">
  				Start lesson quiz
			</a>
				</article>
	`;

	appView.querySelectorAll("[data-section-link]").forEach((link) => {
		link.addEventListener("click", (event) => {
			event.preventDefault();

			const sectionId = link.dataset.sectionLink;
			const section = document.getElementById(sectionId);

			if (section) {
				section.scrollIntoView({
					behavior: "smooth",
					block: "start",
				});
			}
		});
	});
}