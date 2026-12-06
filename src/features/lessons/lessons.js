import { lessons } from "./lessons-data.js";

export function renderLessons(appView) {
	appView.innerHTML = `
		<section class="lessons-page">

			<h1>Lessons</h1>

			<p class="page-intro">
				Choose a topic to start learning.
			</p>

			<div class="lesson-search">
				<label for="lesson-search">Search lessons</label>
				<input
					type="search"
					id="lesson-search"
					placeholder="Search by lesson or topic"
				>
			</div>

			<nav class="lesson-filters" aria-label="Lesson topics">
				<button type="button" class="lesson-filter active" data-topic="all">
					All topics
				</button>

				<button type="button" class="lesson-filter" data-topic="online-safety">
  					Online safety
				</button>

				<button type="button" class="lesson-filter" data-topic="phishing">
					Recognising phishing
				</button>

				<button type="button" class="lesson-filter" data-topic="privacy">
					Privacy
				</button>

				<button type="button" class="lesson-filter" data-topic="ai">
					AI
				</button>
			</nav>

			<div class="lesson-list">
				${lessons.map((lesson) => `
					<article class="lesson-card" data-topic="${lesson.slug}">

						<div class="lesson-card-content">
							<p class="lesson-meta">
								${lesson.duration} · ${lesson.level}
							</p>

							<h2>${lesson.title}</h2>

							<p>${lesson.description}</p>
						</div>

						<a
							class="lesson-button"
							href="#lesson/${lesson.slug}"
						>
							Open ${lesson.title}
						</a>

					</article>
				`).join("")}
			</div>

			<p class="lesson-count">
				Showing all four sample lessons.
			</p>

		</section>
	`;
  
  const filterButtons = appView.querySelectorAll(".lesson-filter");
  const lessonCards = appView.querySelectorAll(".lesson-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedTopic = button.dataset.topic;

      filterButtons.forEach((filter) => {
        filter.classList.remove("active");
      });

      button.classList.add("active");

      lessonCards.forEach((card) => {
        const matches =
          selectedTopic === "all" ||
          card.dataset.topic === selectedTopic;

        card.style.display = matches ? "" : "none";
      });
    });
  });
}