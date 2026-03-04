export const CATEGORIES = [
  {
    id: "accommodation",
    label: "Accommodation",
    emoji: "🏨",
    color: "#6366f1",
  },
  { id: "food", label: "Food & Drink", emoji: "🍜", color: "#f59e0b" },
  { id: "transport", label: "Transport", emoji: "🚇", color: "#2dd4bf" },
  { id: "activities", label: "Activities", emoji: "🎟️", color: "#a78bfa" },
  { id: "shopping", label: "Shopping", emoji: "🛍️", color: "#f472b6" },
  { id: "health", label: "Health", emoji: "💊", color: "#4ade80" },
  { id: "other", label: "Other", emoji: "📦", color: "#94a3b8" },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
);
