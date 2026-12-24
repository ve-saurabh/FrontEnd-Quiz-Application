"use strict";

const TOPICS = { html: "HTML", css: "CSS", js: "JavaScript" };
const SECONDS_PER_QUESTION = 30;
const byId = new Map(QUESTIONS.map((q) => [q.id, q]));

/* ---------- Helpers ---------- */

const $ = (id) => document.getElementById(id);
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Create an element: el("p", { className: "x" }, "text", childNode) */
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

/** Turn "Use `<br>` here" into text and <code> nodes. Never parses HTML. */
function rich(text) {
  return text.split("`").map((part, i) =>
    i % 2 ? el("code", { textContent: part }) : document.createTextNode(part)
  );
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

/** Ask a yes/no question in the page's own dialog. Resolves to true or false. */
function confirmDialog({ title, text, ok, cancel }) {
  const dialog = $("confirm");
  $("confirm-title").textContent = title;
  $("confirm-text").textContent = text;
  $("confirm-ok").textContent = ok;
  $("confirm-cancel").textContent = cancel;
  dialog.returnValue = "cancel";
  dialog.showModal();
  return new Promise((resolve) => {
    dialog.addEventListener("close", () => resolve(dialog.returnValue === "ok"), { once: true });
  });
}

/* ---------- Quiz rules ---------- */

/** Pick questions spread evenly over the topics, then mix them. */
function pickQuestions(topics, length) {
  const pools = shuffle(topics).map((t) => shuffle(QUESTIONS.filter((q) => q.topic === t)));
  const picked = [];
  for (let i = 0; picked.length < length && pools.some((p) => p.length); i++) {
    const next = pools[i % pools.length].pop();
    if (next) picked.push(next.id);
  }
  return shuffle(picked);
}

/*
 * A session holds one item per question:
 *   order   the option indexes in the order they are shown
 *   choice  the chosen option's index in the question bank, or null
 */
function createSession({ player, mode, ids }) {
  const limit = mode === "timed" ? ids.length * SECONDS_PER_QUESTION * 1000 : null;
  return {
    player,
    mode,
    current: 0,
    elapsed: 0,
    limit,
    deadline: limit && Date.now() + limit,
    items: ids.map((id) => ({ id, order: shuffle([0, 1, 2, 3]), choice: null }))
  };
}

const isCorrect = (item) => item.choice === byId.get(item.id).answer;
const countCorrect = (items) => items.filter(isCorrect).length;
const itemsFor = (items, topic) => items.filter((i) => byId.get(i.id).topic === topic);
const topicsIn = (items) => Object.keys(TOPICS).filter((t) => itemsFor(items, t).length);
const knownItems = (record) =>
  Boolean(record && Array.isArray(record.items) && record.items.length && record.items.every((i) => byId.has(i.id)));

/* ---------- Routing ---------- */

let session = null;
let ticker = null;

function go(hash) {
  if (location.hash === hash) route();
  else location.hash = hash;
}

function route() {
  stopClock();
  if ($("confirm").open) $("confirm").close("cancel");

  const [, page = "", id] = location.hash.split("/");
  delete document.body.dataset.topic;

  if (page === "quiz") {
    session = Store.session();
    if (!knownItems(session)) return location.replace("#/");
    show("quiz");
    startClock();
    if (session) renderQuestion();
  } else if (page === "results") {
    const attempt = Store.attempt(id);
    if (!knownItems(attempt)) return location.replace("#/");
    show("results");
    renderResults(attempt);
  } else {
    show("home");
    renderHome();
  }
}

history.scrollRestoration = "manual"; // every view opens at the top
let firstView = true;

function show(name) {
  for (const view of document.querySelectorAll(".view")) {
    view.hidden = view.id !== `view-${name}`;
  }
  document.title = { home: "Frontend Quiz", quiz: "Quiz in progress", results: "Your results" }[name];
  window.scrollTo(0, 0);
  // Tell keyboard and screen reader users that the page changed.
  if (!firstView) document.querySelector(`#view-${name} h1`).focus({ preventScroll: true });
  firstView = false;
}

/* ---------- Home ---------- */

const setup = $("setup");
const MODE_HINTS = {
  practice: "See the answer and an explanation after each question.",
  timed: `${SECONDS_PER_QUESTION} seconds per question on one shared clock. Answers come at the end.`
};

function readSetup() {
  const data = new FormData(setup);
  return {
    player: data.get("player").trim(),
    topics: data.getAll("topic"),
    mode: data.get("mode"),
    length: Number(data.get("count"))
  };
}

function restoreSetup() {
  const saved = Store.settings();
  if (saved.player) setup.elements.player.value = saved.player;
  if (saved.mode) setup.elements.mode.value = saved.mode;
  if (saved.length) setup.elements.count.value = saved.length;
  if (saved.topics?.length) {
    for (const box of setup.elements.topic) box.checked = saved.topics.includes(box.value);
  }
}

function updateSetup() {
  const { mode, player } = readSetup();
  $("mode-hint").textContent = MODE_HINTS[mode];

  const missed = Store.missed(player).filter((id) => byId.has(id));
  $("missed").hidden = !player || missed.length === 0;
  $("missed-text").textContent = `${player}, you have ${plural(missed.length, "question")} to get right.`;
}

function setCandle(lit) {
  $("sample").classList.toggle("is-lit", lit);
  $("candle-button").textContent = lit ? "Blow it out" : "Light the candle";
}

/** Explain what the live example is missing. CSS does the visual part. */
function updatePreview() {
  const { topics } = readSetup();
  const missing = [];
  if (!topics.includes("html")) missing.push("Without HTML, the page is empty.");
  else {
    if (!topics.includes("css")) missing.push("Without CSS, the page has no design.");
    if (!topics.includes("js")) missing.push("Without JavaScript, the button does nothing.");
  }
  $("topics-hint").textContent =
    missing.join(" ") || "Switch a topic off to leave it out of your quiz and see what the page loses.";
  if (!topics.includes("js")) setCandle(false);
}

function renderHome() {
  updateSetup();
  updatePreview();

  const saved = Store.session();
  $("resume").hidden = !knownItems(saved);
  if (knownItems(saved)) {
    const answered = saved.items.filter((i) => i.choice !== null).length;
    $("resume-text").textContent =
      `${saved.player}’s quiz is unfinished: ${answered} of ${saved.items.length} answered.` +
      (saved.deadline ? " The clock is still running." : "");
  }

  const attempts = Store.attempts().filter(knownItems);
  $("scores-empty").hidden = attempts.length > 0;
  $("clear-scores").hidden = attempts.length === 0;
  $("scores-list").replaceChildren(...attempts.map(scoreRow));
}

function scoreRow(attempt) {
  const topics = topicsIn(attempt.items);
  const swatches = el("span", { className: "swatches" });
  for (const t of topics) swatches.append(el("span", { className: `topic-tag topic-${t}` }, TOPICS[t]));

  return el("li", {},
    el("a", { href: `#/results/${attempt.id}` },
      el("strong", { className: "score" }, `${countCorrect(attempt.items)}/${attempt.items.length}`),
      el("span", { className: "score-name" }, attempt.player),
      swatches,
      el("span", { className: "score-when" },
        `${attempt.mode === "timed" ? "Timed" : "Practice"}, ` +
        new Date(attempt.finishedAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }))
    )
  );
}

$("candle-button").addEventListener("click", () => {
  if (readSetup().topics.includes("js")) setCandle(!$("sample").classList.contains("is-lit"));
});

async function startQuiz(options) {
  if (knownItems(Store.session())) {
    const replace = await confirmDialog({
      title: "Start a new quiz?",
      text: "You have an unfinished quiz. Starting a new one discards it.",
      ok: "Start new quiz",
      cancel: "Keep old quiz"
    });
    if (!replace) return;
  }
  Store.saveSession(createSession(options));
  go("#/quiz");
}

/** Returns the name, or shows an error and returns "". */
function requirePlayer() {
  const input = setup.elements.player;
  const name = input.value.trim();
  $("player-error").textContent = name ? "" : "Enter a name to save your score under.";
  input.toggleAttribute("aria-invalid", !name);
  if (!name) input.focus();
  return name;
}

setup.addEventListener("change", (event) => {
  if (event.target.name === "topic") {
    const none = readSetup().topics.length === 0;
    if (none) event.target.checked = true;
    updatePreview();
    if (none) $("topics-hint").textContent = "Keep at least one topic selected.";
  }
  Store.saveSettings(readSetup());
  updateSetup();
});

setup.elements.player.addEventListener("input", () => {
  if (setup.elements.player.value.trim()) requirePlayer();
});

setup.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!requirePlayer()) return;
  const { player, topics, mode, length } = readSetup();
  Store.saveSettings({ player, topics, mode, length });
  startQuiz({ player, mode, ids: pickQuestions(topics, length) });
});

$("practise-missed").addEventListener("click", () => {
  const player = requirePlayer();
  if (!player) return;
  const ids = shuffle(Store.missed(player).filter((id) => byId.has(id))).slice(0, 20);
  startQuiz({ player, mode: "practice", ids });
});

$("clear-scores").addEventListener("click", async () => {
  const ok = await confirmDialog({
    title: "Clear all scores?",
    text: "This removes every score and missed question saved on this device. You can’t undo it.",
    ok: "Clear scores",
    cancel: "Keep scores"
  });
  if (!ok) return;
  Store.clearScores();
  renderHome();
});

/* ---------- Quiz ---------- */

const isLocked = (item) => session.mode === "practice" && item.choice !== null;

function renderQuestion() {
  const { items, current, mode } = session;
  const item = items[current];
  const question = byId.get(item.id);
  const locked = isLocked(item);
  const last = current === items.length - 1;

  document.body.dataset.topic = question.topic;
  $("quiz-position").textContent = `Question ${current + 1} of ${items.length}`;
  $("quiz-topic").textContent = TOPICS[question.topic];
  $("quiz-topic").className = `topic-tag topic-${question.topic}`;

  $("quiz-steps").replaceChildren(...items.map((it, i) => {
    const answered = it.choice !== null;
    let state = answered ? "answered" : "not answered";
    if (answered && mode === "practice") state = isCorrect(it) ? "correct" : "incorrect";
    const button = el("button", { type: "button", className: `step is-${state.replace(" ", "-")}` });
    button.setAttribute("aria-label", `Question ${i + 1}, ${state}`);
    if (i === current) button.setAttribute("aria-current", "step");
    button.addEventListener("click", () => moveTo(i));
    return el("li", {}, button);
  }));

  $("quiz-question").replaceChildren(...rich(question.question));
  $("quiz-code").hidden = !question.code;
  $("quiz-code").firstElementChild.textContent = question.code || "";

  $("quiz-options").replaceChildren(...item.order.map((optionIndex, i) => {
    const chosen = item.choice === optionIndex;
    const right = locked && optionIndex === question.answer;
    const wrong = locked && chosen && !right;
    const button = el("button", { type: "button", className: "answer" },
      el("span", { className: "answer-key" }, right ? "✓" : wrong ? "✕" : String(i + 1)),
      el("span", { className: "answer-text" }, ...rich(question.options[optionIndex]))
    );
    button.classList.toggle("is-right", right);
    button.classList.toggle("is-wrong", wrong);
    button.setAttribute("aria-pressed", chosen);
    if (locked) button.setAttribute("aria-disabled", "true");
    button.addEventListener("click", () => choose(i));
    return el("li", {}, button);
  }));

  const feedback = $("quiz-feedback");
  feedback.className = "feedback";
  feedback.replaceChildren();
  if (locked) {
    const correct = isCorrect(item);
    feedback.classList.add(correct ? "is-right" : "is-wrong");
    const headline = correct
      ? ["Correct"]
      : ["Not quite. The answer is ", ...rich(question.options[question.answer])];
    feedback.append(el("p", { className: "feedback-title" }, ...headline), el("p", {}, ...rich(question.why)));
  }

  $("quiz-back").disabled = current === 0;
  $("quiz-next").textContent = last ? "Finish quiz" : item.choice === null ? "Skip" : "Next";
}

function choose(position) {
  const item = session.items[session.current];
  if (isLocked(item)) return;
  item.choice = item.order[position];
  Store.saveSession(session);
  renderQuestion();
  // In practice the next step is to move on; in timed mode people may change their mind.
  const target = session.mode === "practice"
    ? $("quiz-next")
    : $("quiz-options").querySelectorAll("button")[position];
  target.focus({ preventScroll: session.mode !== "practice" });
}

function moveTo(index) {
  if (index < 0 || index >= session.items.length) return;
  session.current = index;
  Store.saveSession(session);
  renderQuestion();
  window.scrollTo(0, 0);
  $("quiz-question").focus({ preventScroll: true });
}

async function next() {
  if (session.current < session.items.length - 1) return moveTo(session.current + 1);

  const firstBlank = session.items.findIndex((i) => i.choice === null);
  if (firstBlank !== -1) {
    const blanks = session.items.filter((i) => i.choice === null).length;
    const finishNow = await confirmDialog({
      title: "Finish the quiz?",
      text: `${plural(blanks, "question")} left blank. Blank answers count as missed.`,
      ok: "Finish quiz",
      cancel: "Go to unanswered"
    });
    if (!session) return; // time ran out while the dialog was open
    if (!finishNow) return moveTo(firstBlank);
  }
  finish();
}

function finish() {
  if (!session) return;
  stopClock();
  const { player, mode, items, limit, deadline, elapsed } = session;
  const attempt = {
    id: Date.now().toString(36),
    player,
    mode,
    items,
    finishedAt: Date.now(),
    duration: limit ? limit - Math.max(0, deadline - Date.now()) : elapsed
  };
  Store.addAttempt(attempt);

  const missed = new Set(Store.missed(player));
  for (const item of items) {
    if (isCorrect(item)) missed.delete(item.id);
    else missed.add(item.id);
  }
  Store.saveMissed(player, [...missed]);

  Store.clearSession();
  session = null;
  // replace() so the back button doesn't return to a finished quiz
  location.replace(`#/results/${attempt.id}`);
}

/* One clock for both modes: a countdown when timed, time spent when not. */
function startClock() {
  let previous = Date.now();
  const timer = $("quiz-timer");
  timer.hidden = !session.deadline;

  const tick = () => {
    const now = Date.now();
    session.elapsed += Math.min(now - previous, 1500); // ignore time while the computer slept
    previous = now;
    if (!session.deadline) return;
    const left = session.deadline - now;
    timer.textContent = `${formatTime(left)} left`;
    timer.classList.toggle("is-low", left <= 15000);
    if (left <= 0) finish();
  };
  ticker = setInterval(tick, 250);
  tick();
}

function stopClock() {
  if (ticker === null) return;
  clearInterval(ticker);
  ticker = null;
  if (session) Store.saveSession(session);
}

$("quiz-back").addEventListener("click", () => moveTo(session.current - 1));
$("quiz-next").addEventListener("click", next);
window.addEventListener("pagehide", () => {
  if (ticker !== null && session) Store.saveSession(session);
});

document.addEventListener("keydown", (event) => {
  if ($("view-quiz").hidden || !session || $("confirm").open) return;
  if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
  if (/^[1-4]$/.test(event.key)) choose(Number(event.key) - 1);
  else if (event.key === "ArrowLeft") moveTo(session.current - 1);
  else if (event.key === "ArrowRight") moveTo(session.current + 1);
});

/* ---------- Results ---------- */

let shownAttempt = null;

function renderResults(attempt) {
  shownAttempt = attempt;
  const { items, player } = attempt;
  const correct = countCorrect(items);
  const share = correct / items.length;

  $("result-title").textContent =
    share === 1 ? `Perfect score, ${player}` :
    share >= 0.7 ? `Solid work, ${player}` :
    share >= 0.4 ? `Good base to build on, ${player}` :
    `Plenty to learn here, ${player}`;
  $("result-meta").textContent =
    `You got ${correct} of ${items.length} right in ${formatTime(attempt.duration)}` +
    (attempt.mode === "timed" ? ", against the clock." : ", in practice mode.");

  $("retry-missed").hidden = correct === items.length;
  drawChart(items, correct);

  document.querySelector('input[name="review"][value="all"]').checked = true;
  renderReview();
}

/** The cake again: each layer fills up with that topic's share of correct answers. */
function drawChart(items, correct) {
  const svg = $("result-chart");
  const add = (tag, attrs, text) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text) node.textContent = text;
    svg.append(node);
    return node;
  };

  svg.replaceChildren();
  const width = 520;
  const height = 92;
  const topics = topicsIn(items).reverse(); // JavaScript on top, HTML at the base
  const top = 400 - topics.length * (height + 6);
  const labels = [];

  // The candle is lit only for a perfect score.
  add("rect", { x: 253, y: top - 66, width: 14, height: 62, rx: 3, class: "chart-candle" });
  if (correct === items.length) {
    add("path", { d: `M260 ${top - 108} q18 22 0 36 q-18 -14 0 -36`, class: "chart-flame" });
  }

  topics.forEach((topic, i) => {
    const own = itemsFor(items, topic);
    const right = countCorrect(own);
    const y = top + i * (height + 6);
    const clip = add("clipPath", { id: `clip-${topic}` });
    clip.append(add("rect", { x: 0, y, width, height, rx: 14 }));
    add("rect", { x: 0, y, width, height, "clip-path": `url(#clip-${topic})`, class: `chart-track track-${topic}` });
    const fill = add("g", { "clip-path": `url(#clip-${topic})` });
    fill.append(add("rect", {
      x: 0, y, width: (width * right) / own.length, height, class: `chart-fill fill-${topic}`
    }));
    add("text", { x: 24, y: y + 56, class: "chart-label" }, TOPICS[topic]);
    add("text", { x: width - 24, y: y + 56, class: "chart-label is-end" }, `${right} of ${own.length}`);
    labels.push(`${TOPICS[topic]} ${right} of ${own.length}`);
  });
  svg.setAttribute("aria-label", `Score by topic: ${labels.join(", ")}`);
}

function renderReview() {
  const onlyMissed = document.querySelector('input[name="review"]:checked').value === "missed";
  const rows = [];

  shownAttempt.items.forEach((item, i) => {
    const correct = isCorrect(item);
    if (onlyMissed && correct) return;
    const q = byId.get(item.id);

    const row = el("li", { value: i + 1 },
      el("p", { className: "review-question" }, ...rich(q.question)));
    if (q.code) row.append(el("pre", {}, el("code", { textContent: q.code })));

    if (!correct) {
      const yours = item.choice === null ? ["Left blank"] : ["You chose ", ...rich(q.options[item.choice])];
      row.append(el("p", { className: "review-line is-wrong" }, ...yours));
    }
    row.append(
      el("p", { className: "review-line is-right" },
        correct ? "You chose " : "Correct answer: ", ...rich(q.options[q.answer])),
      el("p", { className: "review-why" }, ...rich(q.why))
    );
    rows.push(row);
  });

  if (!rows.length) rows.push(el("li", { className: "review-none" }, "Nothing missed. Every answer was right."));
  $("review-list").replaceChildren(...rows);
}

for (const input of document.querySelectorAll('input[name="review"]')) {
  input.addEventListener("change", renderReview);
}

$("retry-missed").addEventListener("click", () => {
  const ids = shuffle(shownAttempt.items.filter((i) => !isCorrect(i)).map((i) => i.id));
  startQuiz({ player: shownAttempt.player, mode: "practice", ids });
});

/* ---------- Theme ---------- */

function labelThemeToggle() {
  const dark = document.documentElement.dataset.theme === "dark";
  $("theme-toggle").textContent = dark ? "Light theme" : "Dark theme";
}

$("theme-toggle").addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("frontend-quiz:theme", theme);
  } catch {
    /* The theme still applies until the page is closed. */
  }
  labelThemeToggle();
});

/* ---------- Start ---------- */

labelThemeToggle();
restoreSetup();
window.addEventListener("hashchange", route);
route();
