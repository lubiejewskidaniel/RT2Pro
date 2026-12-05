const QUIZ_STYLES_ID = "quiz-feature-styles";

export const onlineSafetyLessonQuiz = {
	slug: "staying-safe-online",
	title: "Staying Safe Online",
	description:
		"Learn how to protect yourself online, recognise scams and use strong passwords.",
	questions: [
		{
			question:
				"Which password is the safest choice for your most important account?",
			options: [
				"12345678",
				"Password2026",
				"DogName2024",
				"J9!vQ2#rLp7@",
			],
			correctIndex: 3,
		},
		{
			question:
				"What is the best first step if you receive an unexpected email asking for your bank details?",
			options: [
				"Reply to ask if it is real",
				"Click the link to check your account",
				"Delete it and contact the bank using official contact details",
				"Forward it to friends for advice",
			],
			correctIndex: 2,
		},
		{
			question: "Why is two-factor authentication (2FA) useful?",
			options: [
				"It removes the need for a password",
				"It adds an extra security step if a password is stolen",
				"It makes internet speed faster",
				"It hides your account from all hackers forever",
			],
			correctIndex: 1,
		},
		{
			question: "What should you check before entering personal details on a website?",
			options: [
				"That the site has colourful graphics",
				"That the URL and padlock icon look correct",
				"That it has many pop-up adverts",
				"That it asks for your full PIN",
			],
			correctIndex: 1,
		},
		{
			question:
				"If someone contacts you online and pressures you to act quickly, what is the safest response?",
			options: [
				"Take your time and verify the request independently",
				"Share your login details to prove your identity",
				"Pay immediately to avoid trouble",
				"Ignore all future messages from everyone",
			],
			correctIndex: 0,
		},
	],
};

export function getQuizLessonBySlug(slug) {
	if (slug === onlineSafetyLessonQuiz.slug) {
		return onlineSafetyLessonQuiz;
	}

	return null;
}

export function ensureQuizStyles() {
	if (document.getElementById(QUIZ_STYLES_ID)) {
		return;
	}

	const link = document.createElement("link");
	link.id = QUIZ_STYLES_ID;
	link.rel = "stylesheet";
	link.href = "./src/features/quiz/quiz.css";
	document.head.append(link);
}
