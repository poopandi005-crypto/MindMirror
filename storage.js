/*
  Local storage helpers.
  Intent: keep key names consistent across pages.
*/

export const STORAGE_KEYS = Object.freeze({
  user: "pq_user",
  answers: "pq_answers",
  scores: "pq_scores",
  result: "pq_result",
});

export function safeJsonParse(value, fallback) {
  try {
    if (value == null) return fallback;
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function load(key, fallback) {
  return safeJsonParse(localStorage.getItem(key), fallback);
}

export function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function clearAllQuizData() {
  Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
}

