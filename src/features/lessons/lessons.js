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
  				<button type="button" id="lesson-search-button">
    				Search
  				</button>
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

			<p class="lesson-count" id="lesson-count" aria-live="polite">
  				Showing ${lessons.length} of ${lessons.length} lessons.
			</p>

		</section>
	`;
  
  const filterButtons = appView.querySelectorAll(".lesson-filter");
  const lessonCards = appView.querySelectorAll(".lesson-card");

  const searchInput = appView.querySelector("#lesson-search");
  const searchButton = appView.querySelector("#lesson-search-button");
  const lessonCount = appView.querySelector("#lesson-count");

const performSearch = () => {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const activeFilter = appView.querySelector(".lesson-filter.active");
  const selectedTopic = activeFilter?.dataset.topic || "all";

  let visibleCount = 0;

  lessonCards.forEach((card) => {
  const topicText = card.dataset.topic?.replace(/-/g, " ") ?? "";
  const cardText = `${card.textContent} ${topicText}`.toLowerCase();

const matchesSearch =
  searchTerm === "" ||
  cardText.includes(searchTerm);

    const matchesTopic =
      selectedTopic === "all" ||
      card.dataset.topic === selectedTopic;

    const matches = matchesSearch && matchesTopic;

    card.style.display = matches ? "" : "none";

    if (matches) {
      visibleCount++;
    }
  });

  lessonCount.textContent =
    `Showing ${visibleCount} of ${lessons.length} lessons.`;
};

searchButton.addEventListener("click", performSearch);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    performSearch();
  }
});

searchInput.addEventListener("input", performSearch);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((filter) => {
      filter.classList.remove("active");
    });

    button.classList.add("active");

    performSearch();
  });
});
}
