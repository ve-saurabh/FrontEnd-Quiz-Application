/*
 * Everything the app remembers, kept in this browser's localStorage.
 *
 * settings  last used name, topics, mode and length
 * session   the quiz in progress, so a refresh doesn't lose it
 * attempts  finished quizzes, newest first
 * missed    question ids each player still gets wrong
 */
const Store = (() => {
  const PREFIX = "frontend-quiz:";
  const MAX_ATTEMPTS = 30;
  const memory = {}; // used when the browser blocks localStorage

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw === null ? (memory[key] ?? fallback) : JSON.parse(raw);
    } catch {
      return memory[key] ?? fallback;
    }
  }

  function write(key, value) {
    memory[key] = value;
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      /* Storage is full or blocked: the copy in memory still works. */
    }
  }

  function remove(key) {
    delete memory[key];
    try {
      localStorage.removeItem(PREFIX + key);
    } catch {
      /* Nothing was stored. */
    }
  }

  const playerKey = (name) => "player:" + name.trim().toLowerCase();

  return {
    settings: () => read("settings", {}),
    saveSettings: (settings) => write("settings", settings),

    session: () => read("session", null),
    saveSession: (session) => write("session", session),
    clearSession: () => remove("session"),

    attempts: () => read("attempts", []),
    attempt: (id) => read("attempts", []).find((a) => a.id === id),
    addAttempt: (attempt) =>
      write("attempts", [attempt, ...read("attempts", [])].slice(0, MAX_ATTEMPTS)),

    missed: (name) => read("missed", {})[playerKey(name)] || [],
    saveMissed(name, ids) {
      write("missed", { ...read("missed", {}), [playerKey(name)]: ids });
    },

    clearScores() {
      remove("attempts");
      remove("missed");
    }
  };
})();
