// The questions stay separate so content edits don't affect the quiz screen.

export const onlineSafetyLessonQuiz = {
	slug: "online-safety",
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
			question:
				"What should you check before entering personal details on a website?",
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

export const privacyLessonQuiz = {
	slug: "privacy",
	title: "Understanding Online Privacy",
	description:
		"Understand what personal data you share online and how to protect it.",
	questions: [
		{
			question: "Which detail is personal information you should protect carefully?",
			options: [
				"Your favourite colour",
				"Your home address",
				"Your favourite movie genre",
				"The weather in your city",
			],
			correctIndex: 1,
		},
		{
			question: "Why should you review social media privacy settings regularly?",
			options: [
				"To make apps load faster",
				"To change your profile picture automatically",
				"To control who can see your information and posts",
				"To increase your follower count",
			],
			correctIndex: 2,
		},
		{
			question: "What are tracking cookies often used for?",
			options: [
				"Fixing broken screens",
				"Monitoring browsing activity and personalising adverts",
				"Deleting your browser history",
				"Encrypting all messages",
			],
			correctIndex: 1,
		},
		{
			question: "What should you do when an app asks for camera or location access?",
			options: [
				"Always allow every permission",
				"Allow permission only if the app needs it",
				"Uninstall the app immediately",
				"Share your password first",
			],
			correctIndex: 1,
		},
		{
			question: "Which is the safest sharing habit online?",
			options: [
				"Posting all personal details publicly",
				"Sharing private details only when necessary and trusted",
				"Accepting all cookie prompts without reading",
				"Using the same profile everywhere",
			],
			correctIndex: 1,
		},
	],
};

export const phishingLessonQuiz = {
	slug: "phishing",
	title: "Recognising Phishing",
	description:
		"Learn how to spot phishing and respond safely to suspicious requests.",
	questions: [
		{
			question: "What is phishing mainly designed to do?",
			options: [
				"Improve internet speed",
				"Trick people into revealing sensitive information",
				"Update your software automatically",
				"Block spam calls permanently",
			],
			correctIndex: 1,
		},
		{
			question: "Which message is most likely a phishing warning sign?",
			options: [
				"A routine school reminder with no links",
				"An urgent request to click a link and verify your password",
				"A receipt for something you bought in person",
				"A newsletter you subscribed to",
			],
			correctIndex: 1,
		},
		{
			question:
				"If you receive an unexpected message from your bank, what is the safest action?",
			options: [
				"Reply directly to the message",
				"Use the phone number in the message",
				"Contact the bank using its official website or trusted number",
				"Open the attachment to check if it is real",
			],
			correctIndex: 2,
		},
		{
			question: "What should you do with a message you strongly suspect is phishing?",
			options: [
				"Click links to investigate",
				"Report it and then delete it",
				"Forward it to all contacts",
				"Save it for future payments",
			],
			correctIndex: 1,
		},
		{
			question: "Which option correctly matches phishing types beyond email?",
			options: [
				"Smishing = fake phone call, vishing = fake text",
				"Smishing = phishing text message, vishing = phishing phone call",
				"Smishing = password reset email, vishing = pop-up advert",
				"Smishing and vishing both only happen on social media",
			],
			correctIndex: 1,
		},
	],
};

export const aiLessonQuiz = {
	slug: "ai",
	title: "Understanding AI in Everyday Life",
	description:
		"Learn what AI can do, where it can go wrong and how to use it responsibly.",
	questions: [
		{
			question: "Which statement best describes AI?",
			options: [
				"Technology that can perform some tasks needing human-like intelligence",
				"A tool that is always correct",
				"A replacement for all human decision-making",
				"Software used only by scientists",
			],
			correctIndex: 0,
		},
		{
			question: "What is an important limitation of AI-generated answers?",
			options: [
				"They always include official references",
				"They can be inaccurate even when they sound confident",
				"They cannot answer everyday questions",
				"They only work offline",
			],
			correctIndex: 1,
		},
		{
			question: "Which information should you avoid sharing with public AI tools?",
			options: [
				"Passwords and financial details",
				"Public weather information",
				"A generic homework topic",
				"A non-sensitive recipe idea",
			],
			correctIndex: 0,
		},
		{
			question: "What does AI bias mean?",
			options: [
				"AI always supports every opinion equally",
				"AI may produce unfair results influenced by training data",
				"AI runs slower on some devices",
				"AI refuses to answer difficult questions",
			],
			correctIndex: 1,
		},
		{
			question: "What is the safest way to use AI for important decisions?",
			options: [
				"Accept the first AI answer without checking",
				"Verify AI output using reliable independent sources",
				"Ask multiple AI tools and trust the longest answer",
				"Use AI only late at night",
			],
			correctIndex: 1,
		},
	],
};

const quizLessons = [
	onlineSafetyLessonQuiz,
	privacyLessonQuiz,
	phishingLessonQuiz,
	aiLessonQuiz,
];

export function getQuizLessonBySlug(slug) {
	const lesson = quizLessons.find((quizLesson) => quizLesson.slug === slug) ?? null;

	// The match status and question count help diagnose missing or empty quizzes.
	// The raw route stays out of the log because it could contain private data.
	console.debug("[quiz-data] Quiz lookup", {
		found: lesson !== null,
		questionCount: lesson?.questions.length ?? 0,
	});

	return lesson;
}
