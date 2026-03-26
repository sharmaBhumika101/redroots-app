export const DEMO_USER = {
  email: "demo@shecare.app",
  password: "demo123",
  name: "Priya",
};

export const CYCLE_DATA = {
  lastPeriod: new Date(2026, 1, 28), // Feb 28
  cycleLength: 28,
  periodLength: 5,
  currentPhase: "luteal" as const,
  nextPeriod: new Date(2026, 2, 27), // March 27
  ovulation: new Date(2026, 2, 13), // March 13
  predictionConfidence: 92,
};

export type CyclePhase = "menstrual" | "follicular" | "ovulation" | "luteal";

export const PHASE_INFO: Record<CyclePhase, { label: string; color: string; emoji: string; description: string }> = {
  menstrual: { label: "Menstrual", color: "bg-pastel-pink", emoji: "🩸", description: "Rest and recover" },
  follicular: { label: "Follicular", color: "bg-mint", emoji: "🌱", description: "Energy is rising" },
  ovulation: { label: "Ovulation", color: "bg-sage", emoji: "🌸", description: "Peak fertility window" },
  luteal: { label: "Luteal", color: "bg-blush", emoji: "🌙", description: "Winding down" },
};

export const MOOD_LOGS = [
  { date: "Mar 15", mood: "😊", label: "Happy" },
  { date: "Mar 16", mood: "😐", label: "Neutral" },
  { date: "Mar 17", mood: "😊", label: "Happy" },
  { date: "Mar 18", mood: "😫", label: "Tired" },
  { date: "Mar 19", mood: "😐", label: "Neutral" },
  { date: "Mar 20", mood: "😫", label: "Tired" },
];

export const SYMPTOM_LOGS = [
  { date: "Mar 18", symptoms: ["cramps", "fatigue"] },
  { date: "Mar 19", symptoms: ["cravings", "bloating"] },
  { date: "Mar 20", symptoms: ["fatigue", "mood swings"] },
];

export const FLOW_DATA = [
  { day: 1, level: 2 },
  { day: 2, level: 4 },
  { day: 3, level: 5 },
  { day: 4, level: 3 },
  { day: 5, level: 1 },
];

export const CYCLE_HISTORY = [
  { month: "Dec", length: 27 },
  { month: "Jan", length: 28 },
  { month: "Feb", length: 28 },
];

export const MOOD_TREND_DATA = [
  { day: "Mon", score: 4 },
  { day: "Tue", score: 3 },
  { day: "Wed", score: 4 },
  { day: "Thu", score: 2 },
  { day: "Fri", score: 3 },
  { day: "Sat", score: 2 },
  { day: "Sun", score: 3 },
];

export const ALERTS = [
  { id: 1, text: "Your period is expected in 5 days", type: "info" as const, icon: "📅" },
  { id: 2, text: "Mild PMS symptoms detected", type: "warning" as const, icon: "⚠️" },
  { id: 3, text: "Cycle regularity: Excellent", type: "success" as const, icon: "✅" },
];

export const CHAT_MESSAGES = [
  { id: 1, role: "user" as const, text: "Why do I feel low before my period?" },
  {
    id: 2,
    role: "ai" as const,
    text: "Based on your recent cycle data, you're in the luteal phase 🌙\n\nHormonal changes can cause mood swings and low energy. You're not alone 💚\n\nTry rest and light activities like walking or yoga.",
  },
  { id: 3, role: "user" as const, text: "Am I regular?" },
  {
    id: 4,
    role: "ai" as const,
    text: "From your cycle patterns, your cycle has been consistent at ~28 days 📊\n\nThat's considered healthy and regular! Keep tracking for even better insights 🌸",
  },
  { id: 5, role: "user" as const, text: "Should I worry about cramps?" },
  {
    id: 6,
    role: "ai" as const,
    text: "Mild cramps are common during the luteal and menstrual phases. Try a warm compress or gentle stretching 💚\n\nIf they become severe or persistent, consider consulting a doctor ✨",
  },
];

export const AI_RESPONSES: Record<string, string> = {
  default:
    "Based on your recent data, everything looks normal 🌸\n\nRemember to stay hydrated and get enough rest. I'm here if you need anything! 💚",
  mood: "From your cycle patterns, mood fluctuations are common in the luteal phase 🌙\n\nTry journaling, light exercise, or talking to someone you trust 💚",
  cramps:
    "Based on your recent data, mild cramps can be eased with warmth and gentle movement 🌸\n\nIf pain is severe (7+/10), please consult a healthcare provider ✨",
  irregular:
    "From your cycle patterns, slight variations of 1-2 days are normal 📊\n\nIf your cycle varies by more than 7 days regularly, consider speaking with a doctor 💚",
  period:
    "Based on your recent data, your next period is expected around March 27 📅\n\nYou're currently in your luteal phase. Take it easy! 🌙",
  food: "From your cycle patterns, cravings are common right now 🍫\n\nTry dark chocolate, leafy greens, and foods rich in iron and magnesium 🌸",
};

export const COMMUNITY_POSTS = [
  { id: 1, topic: "PCOS", text: "Anyone else dealing with irregular cycles? What helped you?", likes: 23, replies: 8, time: "2h ago" },
  { id: 2, topic: "Mental Health", text: "The mood swings during PMS are so real. Sending strength to everyone 💚", likes: 45, replies: 12, time: "5h ago" },
  { id: 3, topic: "Cramps", text: "Hot water bottle + dark chocolate = my period survival kit 🍫", likes: 67, replies: 15, time: "1d ago" },
  { id: 4, topic: "Tips", text: "Tracking my cycle helped me understand my energy levels so much better!", likes: 34, replies: 6, time: "2d ago" },
];

export const REMINDERS = [
  { id: 1, title: "Period expected in 5 days", type: "period", time: "Mar 27", active: true },
  { id: 2, title: "Take iron supplement", type: "medication", time: "Daily 9:00 AM", active: true },
  { id: 3, title: "Dr. Sharma appointment", type: "appointment", time: "Apr 2, 10:30 AM", active: true },
  { id: 4, title: "Drink water reminder", type: "wellness", time: "Every 2 hours", active: false },
];

export function getAIResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("mood") || lower.includes("feel") || lower.includes("sad") || lower.includes("low")) return AI_RESPONSES.mood;
  if (lower.includes("cramp") || lower.includes("pain")) return AI_RESPONSES.cramps;
  if (lower.includes("irregular") || lower.includes("regular")) return AI_RESPONSES.irregular;
  if (lower.includes("period") || lower.includes("when") || lower.includes("next")) return AI_RESPONSES.period;
  if (lower.includes("food") || lower.includes("eat") || lower.includes("crav")) return AI_RESPONSES.food;
  return AI_RESPONSES.default;
}
