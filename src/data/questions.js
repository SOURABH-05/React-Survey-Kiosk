
export const QUESTIONS = [
  {
    id: 1,
    type: "rating",
    scale: 5,
    question: "How would you rate our overall service today?",
    subtitle: "1 = Poor  ·  5 = Excellent",
    emoji: "⭐",
  },
  {
    id: 2,
    type: "rating",
    scale: 5,
    question: "How satisfied are you with the product quality?",
    subtitle: "1 = Not Satisfied  ·  5 = Very Satisfied",
    emoji: "🛍️",
  },
  {
    id: 3,
    type: "rating",
    scale: 5,
    question: "How was your in-store experience?",
    subtitle: "1 = Unpleasant  ·  5 = Amazing",
    emoji: "🏪",
  },
  {
    id: 4,
    type: "rating",
    scale: 10,
    question: "How likely are you to recommend us to a friend?",
    subtitle: "1 = Not Likely  ·  10 = Extremely Likely",
    emoji: "💬",
  },
  {
    id: 5,
    type: "text",
    question: "Any additional comments or suggestions?",
    subtitle: "Your feedback helps us improve",
    placeholder: "Tell us what we can do better...",
    emoji: "✍️",
    optional: true,
  },
];
