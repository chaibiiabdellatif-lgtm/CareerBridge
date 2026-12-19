/* Interactive lessons, quiz completion rules, placement tests and results. */
(function () {
  "use strict";
  var TEST_DRAFT_KEY = "careerbridge.placement.draft";

  function readTestDraft() {
    try { return JSON.parse(sessionStorage.getItem(TEST_DRAFT_KEY) || "null"); } catch (error) { return null; }
  }
  function writeTestDraft(value) {
    try {
      if (value) sessionStorage.setItem(TEST_DRAFT_KEY, JSON.stringify(value));
      else sessionStorage.removeItem(TEST_DRAFT_KEY);
    } catch (error) { /* no-op */ }
  }
  function lessonURL(pathId, lessonId) { return CB.url("lesson.html?path=" + encodeURIComponent(pathId) + "&lesson=" + encodeURIComponent(lessonId)); }

  /* Lesson workspace */
  function initLesson() {
    var root = document.getElementById("lesson-root");
    if (!root) return;
    var pathId = CB.param("path", "web-development");
    var item = CBData.getPath(pathId);
    if (!item) {
      root.innerHTML = CB.emptyState("Course not found", "Choose a valid course from the catalogue to continue.", '<a class="btn btn-primary" href="' + CB.url("courses.html") + '">Browse courses</a>', "book");
      return;
    }
    var course = CBData.getCourse(pathId);
    var state = CBStore.getState();
    var requested = CB.param("lesson", "");
    var progress = CBData.getProgress(pathId, state);
    var lesson = CBData.getLesson(pathId, requested) || progress.next || course.lessons[0];
    if (!lesson) return;
    document.title = lesson.title + " — " + item.title + " — CareerBridge";

    function contentHTML(current) {
      var module = course.modules[current.moduleIndex];
      var skill = item.skills[(current.moduleIndex * 2 + current.lessonIndex) % item.skills.length];
      var code = "";
      if (pathId === "web-development" && /Semantic HTML/i.test(current.title)) {
        code = '<div class="code-block"><span class="code-label">Semantic HTML example</span>&lt;main id="main-content"&gt;\n  &lt;h1&gt;Community events&lt;/h1&gt;\n  &lt;section aria-labelledby="events-title"&gt;\n    &lt;h2 id="events-title"&gt;This week&lt;/h2&gt;\n    &lt;!-- Event cards go here --&gt;\n  &lt;/section&gt;\n&lt;/main&gt;</div>';
      } else if (pathId === "web-development" && /Flexbox|Grid/i.test(current.title)) {
        code = '<div class="code-block"><span class="code-label">Responsive CSS example</span>.card-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 1rem;\n}</div>';
      } else if (pathId === "web-development" && /DOM|events|JavaScript/i.test(current.title)) {
        code = '<div class="code-block"><span class="code-label">Vanilla JavaScript example</span>const button = document.querySelector("#save");\nbutton.addEventListener("click", () =&gt; {\n  const saved = localStorage.getItem("draft");\n  console.log("Saved demo draft:", saved);\n});</div>';
      }
      return '<h2>Why ‘' + CB.escapeHTML(current.title) + '’ matters</h2><p>' + CB.escapeHTML(current.description) + ' In ' + CB.escapeHTML(item.title) + ', this skill helps you move from following instructions to making and explaining your own decisions.</p>' +
        '<div class="notice mb-3">' + CB.icon("target") + '<div><strong>Practice focus: ' + CB.escapeHTML(skill) + '</strong><br>Module ' + (current.moduleIndex + 1) + ' · ' + CB.escapeHTML(module.title) + '</div></div>' +
        '<h2>Core ideas</h2><ul><li><strong>Start with the outcome.</strong> ' + CB.escapeHTML(item.outcomes[current.moduleIndex] || item.outcomes[0]) + '.</li><li><strong>Make your thinking visible.</strong> ' + CB.escapeHTML(module.description) + '</li><li><strong>Use evidence, not assumptions.</strong> Test your work against the final project brief: ' + CB.escapeHTML(item.finalProject.title) + '.</li></ul>' +
        '<h2>Guided example</h2><p>Imagine you are preparing the ‘' + CB.escapeHTML(item.finalProject.title) + '’ project. Begin with a small, realistic scenario, apply ' + CB.escapeHTML(current.title) + ', then record what changed and why. A short explanation of your process is more useful than a polished claim without evidence.</p>' + code +
        '<blockquote><strong>CareerBridge principle:</strong> faculty guides your recommendations, but your curiosity can take you into any path. Keep your work truthful: label practice projects as practice and started courses as in progress.</blockquote>' +
        '<h2>Apply it now</h2><p>Use the practical workspace below. Explain what you would do, which ' + CB.escapeHTML(skill) + ' technique you would apply, and how you would check the result. Your notes are stored only in this browser.</p>';
    }

    function render(focusSelector) {
      var stateNow = CBStore.getState();
      var progressNow = CBData.getProgress(pathId, stateNow);
      var record = stateNow.progress[pathId] || { completed: [] };
      var completed = record.completed.indexOf(lesson.id) !== -1;
      var readingDone = completed || Boolean(stateNow.lessonReading && stateNow.lessonReading[lesson.id]);
      var draft = stateNow.lessonDrafts[lesson.id] || "";
      var practiceDone = completed || draft.trim().length >= 20;
      var quizRecord = stateNow.lessonQuizzes[lesson.id];
      var quizPassed = completed || Boolean(quizRecord && quizRecord.passed);
      var questions = CBData.lessonQuiz(pathId);
      var allDone = readingDone && practiceDone && quizPassed;
      var currentIndex = course.lessons.findIndex(function (entry) { return entry.id === lesson.id; });
      var previous = currentIndex > 0 ? course.lessons[currentIndex - 1] : null;
      var next = CBData.getNextLesson(pathId, lesson.id);
      var module = course.modules[lesson.moduleIndex];

      var sidebar = '<aside class="lesson-sidebar" aria-label="Course lessons"><div class="lesson-sidebar-head"><a class="btn-link small mb-2" href="' + CB.url("path-details.html?id=" + pathId) + '">' + CB.icon("arrow-left", "icon-sm") + CB.escapeHTML(item.title) + '</a><h2>Course content</h2><p>' + progressNow.completed + ' of ' + progressNow.total + ' lessons complete</p><div class="progress"><i style="width:' + progressNow.percent + '%"></i></div></div>' + course.modules.map(function (entry, moduleIndex) {
        return '<div class="lesson-module"><div class="lesson-module-title"><span>0' + (moduleIndex + 1) + '</span><span>' + CB.escapeHTML(entry.title) + '</span></div>' + entry.lessons.map(function (entryLesson) {
          var isCompleted = record.completed.indexOf(entryLesson.id) !== -1;
          var active = entryLesson.id === lesson.id;
          return '<a class="lesson-link ' + (active ? "active" : "") + ' ' + (isCompleted ? "completed" : "") + '" href="' + lessonURL(pathId, entryLesson.id) + '" ' + (active ? 'aria-current="page"' : "") + '><span class="lesson-status-icon">' + CB.icon(isCompleted ? "check" : entryLesson.type === "Reading" ? "book" : "pen-tool", "icon-sm") + '</span><span>' + CB.escapeHTML(entryLesson.title) + '<small>' + CB.escapeHTML(entryLesson.duration) + '</small></span></a>';
        }).join("") + '</div>';
      }).join("") + '</aside>';

      var quizHTML = questions.map(function (question, questionIndex) {
        var selected = quizRecord && Array.isArray(quizRecord.answers) ? quizRecord.answers[questionIndex] : null;
        return '<fieldset class="mb-3" data-quiz-question="' + questionIndex + '"><legend class="field-label mb-2">' + (questionIndex + 1) + '. ' + CB.escapeHTML(question.q) + '</legend>' + question.options.map(function (option, optionIndex) {
          var className = "quiz-option";
          if (selected === optionIndex) className += " selected";
          if (quizRecord && optionIndex === question.answer) className += " correct";
          if (quizRecord && selected === optionIndex && optionIndex !== question.answer) className += " incorrect";
          return '<label class="' + className + '"><input class="sr-only" type="radio" name="lesson-q-' + questionIndex + '" value="' + optionIndex + '" ' + (selected === optionIndex ? "checked" : "") + '><span class="quiz-letter">' + String.fromCharCode(65 + optionIndex) + '</span><span>' + CB.escapeHTML(option) + '</span></label>';
        }).join("") + (quizRecord ? '<div class="answer-line ' + (selected === question.answer ? "correct" : "incorrect") + '">' + CB.icon(selected === question.answer ? "check-circle" : "alert-circle") + '<span>' + CB.escapeHTML(question.explanation) + '</span></div>' : "") + '</fieldset>';
      }).join("");

      root.innerHTML = '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="' + CB.url("courses.html") + '">Courses</a>' + CB.icon("chevron-right") + '<a href="' + CB.url("path-details.html?id=" + pathId) + '">' + CB.escapeHTML(item.title) + '</a>' + CB.icon("chevron-right") + '<span>' + CB.escapeHTML(lesson.title) + '</span></nav><div class="lesson-layout">' + sidebar + '<div class="lesson-content">' +
        '<header class="lesson-header"><div class="cluster"><span class="badge badge-blue">Module ' + (lesson.moduleIndex + 1) + ' · ' + CB.escapeHTML(module.title) + '</span><span class="badge">' + CB.escapeHTML(lesson.type) + '</span>' + (completed ? '<span class="badge badge-success">Completed</span>' : "") + '</div><h1 id="lesson-title" tabindex="-1">' + CB.escapeHTML(lesson.title) + '</h1><p>' + CB.escapeHTML(lesson.description) + '</p><div class="meta mt-3"><span>' + CB.icon("clock") + CB.escapeHTML(lesson.duration) + '</span><span>' + CB.icon("book") + 'Lesson ' + (currentIndex + 1) + ' of ' + course.lessons.length + '</span><span>' + CB.icon("target") + 'Quiz pass mark: 67%</span></div></header>' +
        '<article class="lesson-article"><section id="reading-section">' + contentHTML(lesson) + '<div class="spread mt-3"><div><strong class="small">Reading checkpoint</strong><p class="tiny muted mb-0">Mark this only after you have read the material.</p></div><button class="btn ' + (readingDone ? "btn-secondary" : "btn-outline-primary") + '" id="mark-reading" ' + (readingDone ? "disabled" : "") + '>' + CB.icon(readingDone ? "check-circle" : "book", "icon-sm") + (readingDone ? "Reading completed" : "Mark reading complete") + '</button></div></section><hr class="divider">' +
        '<section id="practice-section"><div class="card-head"><div><h2>Practical exercise</h2><p>Write at least 20 characters. Specific decisions and evidence make stronger notes.</p></div><span class="badge">Saved locally</span></div><div class="field"><label for="exercise-input">Your response</label><textarea class="textarea" id="exercise-input" rows="6" placeholder="Describe your approach, the technique you used and how you checked the result…">' + CB.escapeHTML(draft) + '</textarea><div class="spread"><span class="field-hint" id="exercise-count">' + draft.trim().length + ' / 20 minimum characters</span><span class="field-hint" id="practice-status">' + (draft ? "Draft loaded from LocalStorage" : "No draft saved yet") + '</span></div></div><button class="btn btn-secondary" id="save-exercise">' + CB.icon("save", "icon-sm") + 'Save practice</button></section><hr class="divider">' +
        '<section id="quiz-section"><div class="card-head"><div><h2>Knowledge check</h2><p>Answer all three questions. Two correct answers meet the 67% pass mark.</p></div>' + (quizRecord ? '<span class="badge ' + (quizPassed ? "badge-success" : "badge-warning") + '">Latest: ' + quizRecord.score + '%</span>' : "") + '</div><form id="lesson-quiz-form">' + quizHTML + '<div id="lesson-quiz-feedback" class="quiz-feedback">' + (quizRecord ? '<div class="notice ' + (quizPassed ? "notice-success" : "notice-warning") + '">' + CB.icon(quizPassed ? "check-circle" : "info") + '<div><strong>' + (quizPassed ? "Quiz passed" : "Keep practising") + '</strong><br>You scored ' + quizRecord.score + '%. You can change your answers and retake the demo quiz.</div></div>' : "") + '</div><button class="btn btn-primary mt-3" type="submit">' + CB.icon("target", "icon-sm") + (quizRecord ? "Retake quiz" : "Submit quiz") + '</button></form></section></article>' +
        '<section class="lesson-actions"><div><strong class="small">Lesson completion</strong><div class="lesson-checklist"><span class="checklist-item ' + (readingDone ? "done" : "") + '">' + CB.icon(readingDone ? "check-circle" : "circle") + 'Reading viewed</span><span class="checklist-item ' + (practiceDone ? "done" : "") + '">' + CB.icon(practiceDone ? "check-circle" : "circle") + 'Practice response saved (20+ characters)</span><span class="checklist-item ' + (quizPassed ? "done" : "") + '">' + CB.icon(quizPassed ? "check-circle" : "circle") + 'Quiz passed</span></div></div><div class="stack-sm"><button class="btn ' + (allDone && !completed ? "btn-primary" : "btn-secondary") + '" id="complete-lesson" ' + (completed ? "disabled" : "") + '>' + CB.icon(completed ? "check-circle" : "check", "icon-sm") + (completed ? "Lesson completed" : "Mark lesson complete") + '</button>' + (next ? '<a class="btn btn-ghost btn-sm" href="' + lessonURL(pathId, next.id) + '">Next: ' + CB.escapeHTML(next.title) + CB.icon("arrow-right", "icon-sm") + '</a>' : '<a class="btn btn-ghost btn-sm" href="' + CB.url("path-details.html?id=" + pathId) + '">Back to path' + CB.icon("arrow-right", "icon-sm") + '</a>') + '</div></section>' +
        '<nav class="spread mt-3" aria-label="Lesson pagination">' + (previous ? '<a class="btn btn-secondary" href="' + lessonURL(pathId, previous.id) + '">' + CB.icon("arrow-left", "icon-sm") + 'Previous</a>' : '<span></span>') + (next ? '<a class="btn btn-secondary" href="' + lessonURL(pathId, next.id) + '">Next lesson' + CB.icon("arrow-right", "icon-sm") + '</a>' : '<a class="btn btn-primary" href="' + CB.url("portfolio.html") + '">Build your portfolio' + CB.icon("arrow-right", "icon-sm") + '</a>') + '</nav></div></div>';

      function cacheDraft() {
        var area = document.getElementById("exercise-input");
        if (!area) return;
        var value = area.value;
        CBStore.update(function (nextState) { nextState.lessonDrafts[lesson.id] = value; });
      }
      var area = document.getElementById("exercise-input");
      var saveDraftDebounced = CB.debounce(function () {
        cacheDraft();
        var status = document.getElementById("practice-status");
        if (status) status.textContent = "Draft saved in LocalStorage";
      }, 700);
      area.addEventListener("input", function () {
        var length = area.value.trim().length;
        document.getElementById("exercise-count").textContent = length + " / 20 minimum characters";
        document.getElementById("practice-status").textContent = "Unsaved changes…";
        saveDraftDebounced();
      });
      document.getElementById("save-exercise").addEventListener("click", function () {
        cacheDraft();
        var length = area.value.trim().length;
        CB.toast(length >= 20 ? "Practice saved" : "Draft saved", length >= 20 ? "This completion requirement is now met." : "Add at least 20 characters to meet the practice requirement.", length >= 20 ? "success" : "error");
        render("#exercise-input");
      });
      document.getElementById("mark-reading").addEventListener("click", function () {
        cacheDraft();
        CBStore.update(function (nextState) {
          if (!nextState.lessonReading) nextState.lessonReading = {};
          nextState.lessonReading[lesson.id] = true;
        });
        CB.toast("Reading checkpoint saved", "Next, complete the practice and quiz requirements.");
        render("#practice-section");
      });
      document.getElementById("lesson-quiz-form").addEventListener("submit", function (event) {
        event.preventDefault();
        var form = event.currentTarget;
        var answers = questions.map(function (_, index) {
          var checked = form.querySelector("input[name='lesson-q-" + index + "']:checked");
          return checked ? Number(checked.value) : null;
        });
        if (answers.some(function (answer) { return answer === null; })) {
          CB.toast("Answer every question", "Select one option for each knowledge check before submitting.", "error");
          var unanswered = answers.findIndex(function (answer) { return answer === null; });
          var fieldset = form.querySelector("[data-quiz-question='" + unanswered + "']");
          if (fieldset) fieldset.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        var correct = answers.reduce(function (sum, answer, index) { return sum + (answer === questions[index].answer ? 1 : 0); }, 0);
        var score = Math.round(correct / questions.length * 100);
        var draftValue = area.value;
        CBStore.update(function (nextState) {
          nextState.lessonDrafts[lesson.id] = draftValue;
          nextState.lessonQuizzes[lesson.id] = { score: score, passed: score >= 67, answers: answers, date: new Date().toISOString() };
          var scoreItem = { id: "quiz-" + lesson.id, lessonId: lesson.id, title: lesson.title, skill: item.title, score: score, date: new Date().toISOString() };
          var existing = nextState.quizScores.findIndex(function (entry) { return entry.lessonId === lesson.id; });
          if (existing === -1) nextState.quizScores.unshift(scoreItem); else nextState.quizScores[existing] = scoreItem;
        });
        CB.toast(score >= 67 ? "Quiz passed" : "Quiz submitted", "You scored " + score + "%. " + (score >= 67 ? "The quiz requirement is complete." : "Review the explanations and retake it."), score >= 67 ? "success" : "error");
        render("#lesson-quiz-feedback");
      });
      document.getElementById("complete-lesson").addEventListener("click", function () {
        if (completed) return;
        cacheDraft();
        var latest = CBStore.getState();
        var isRead = Boolean(latest.lessonReading && latest.lessonReading[lesson.id]);
        var hasPractice = (latest.lessonDrafts[lesson.id] || "").trim().length >= 20;
        var latestQuiz = latest.lessonQuizzes[lesson.id];
        var hasPassed = Boolean(latestQuiz && latestQuiz.passed);
        if (!isRead || !hasPractice || !hasPassed) {
          var missing = !isRead ? "reading" : !hasPractice ? "practice" : "quiz";
          CB.toast("Complete the " + missing + " requirement", "Use the checklist to finish every required activity first.", "error");
          var target = !isRead ? "#reading-section" : !hasPractice ? "#practice-section" : "#quiz-section";
          var element = document.querySelector(target);
          if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        CBStore.update(function (nextState) {
          if (!nextState.progress[pathId]) nextState.progress[pathId] = { completed: [], current: lesson.id };
          var targetProgress = nextState.progress[pathId];
          if (targetProgress.completed.indexOf(lesson.id) === -1) targetProgress.completed.push(lesson.id);
          targetProgress.current = next ? next.id : lesson.id;
          nextState.activities.unshift({ id: "activity-" + Date.now(), type: "lesson", text: "Completed " + lesson.title, detail: item.title + " · Module " + (lesson.moduleIndex + 1), date: new Date().toISOString() });
        });
        var updatedProgress = CBData.getProgress(pathId, CBStore.getState());
        CB.toast(updatedProgress.percent === 100 ? "Course completed!" : "Lesson completed", updatedProgress.percent === 100 ? "Every lesson is complete. Add your final evidence to your portfolio." : "Your dashboard progress is now " + updatedProgress.percent + "% for this path.");
        render("#lesson-title");
        if (updatedProgress.percent === 100) {
          CB.modal({ title: "Course completed — excellent work", subtitle: item.title + " · Static demo achievement", body: '<div class="text-center"><div class="empty-state-icon">' + CB.icon("award", "icon-xl") + '</div><p class="muted">You completed all ' + updatedProgress.total + ' lessons. This is a local learning indicator, not an accredited certification. Next, make your practical evidence truthful and visible.</p></div>', footer: '<a class="btn btn-secondary" href="' + CB.url("dashboard.html") + '">Dashboard</a><a class="btn btn-primary" href="' + CB.url("portfolio.html") + '">Open portfolio' + CB.icon("arrow-right", "icon-sm") + '</a>' });
        }
      });
      if (focusSelector) {
        var focusTarget = document.querySelector(focusSelector);
        if (focusTarget) {
          if (!focusTarget.hasAttribute("tabindex") && !/INPUT|TEXTAREA|BUTTON|A/.test(focusTarget.tagName)) focusTarget.setAttribute("tabindex", "-1");
          focusTarget.focus({ preventScroll: true });
        }
      }
    }
    render();
  }

  /* Placement test */
  function initPlacement() {
    var root = document.getElementById("placement-root");
    if (!root) return;
    var skills = Object.keys(CBData.placement);
    var draft = readTestDraft();
    var querySkill = CB.param("skill", "");
    var selected = skills.indexOf(querySkill) !== -1 ? querySkill : draft && skills.indexOf(draft.skill) !== -1 ? draft.skill : "";
    var started = CB.param("retake") === "1" ? false : Boolean(draft && draft.started && draft.skill === selected);
    var answers = draft && Array.isArray(draft.answers) && draft.skill === selected ? draft.answers.slice(0, 5) : [null, null, null, null, null];
    while (answers.length < 5) answers.push(null);
    var current = draft && draft.skill === selected && Number.isInteger(draft.current) ? Math.max(0, Math.min(4, draft.current)) : 0;
    if (CB.param("retake") === "1") { started = true; answers = [null, null, null, null, null]; current = 0; selected = querySkill; }

    function saveDraft() { if (selected) writeTestDraft({ skill: selected, started: started, answers: answers, current: current }); }
    function renderIntro() {
      var state = CBStore.getState();
      root.innerHTML = '<div class="test-shell"><div class="test-intro"><span class="demo-pill">Frontend demo assessment</span><h1>Find your <span class="gradient-text">starting point</span></h1><p>Choose one skill area. Your result suggests a learning level; it never locks you into a path or judges your potential.</p></div><div class="notice notice-warning mb-3">' + CB.icon("info") + '<div><strong>Demo calculation only.</strong> Questions and correct answers are visible in static JavaScript. This is not a secure, validated or accredited assessment.</div></div><div class="skill-select-grid" role="group" aria-label="Choose a skill assessment">' + skills.map(function (skill) {
        var config = CBData.placement[skill];
        return '<button class="skill-select-card ' + (selected === skill ? "selected" : "") + '" data-skill="' + CB.escapeHTML(skill) + '" aria-pressed="' + (selected === skill) + '"><span class="path-icon" style="--path-color:' + config.color + '">' + CB.icon(config.icon, "icon-lg") + '</span><strong>' + CB.escapeHTML(config.title) + '</strong><small>' + CB.escapeHTML(config.description) + '</small><span class="meta mt-2" style="justify-content:center"><span>' + CB.icon("clock") + config.duration + '</span></span></button>';
      }).join("") + '</div><div class="card card-pad"><div class="spread"><div><h2 class="mb-2">' + (selected ? CB.escapeHTML(CBData.placement[selected].title) : "Select a skill to begin") + '</h2><p class="muted small mb-0">' + (selected ? "5 multiple-choice questions · immediate score · retake anytime" : "English, Programming, Digital Literacy or Marketing") + '</p></div><button class="btn btn-primary btn-lg" id="start-test" ' + (selected ? "" : "disabled") + '>Start assessment' + CB.icon("arrow-right", "icon-sm") + '</button></div></div>' +
        (state.assessments.length ? '<section class="mt-3"><div class="card-head"><div><h2>Recent demo results</h2><p>Stored only in this browser</p></div></div><div class="card card-pad">' + state.assessments.slice(0, 3).map(function (result) { return '<a class="list-row" href="' + CB.url("results.html?assessment=" + result.id) + '"><span class="list-row-icon">' + CB.icon("award", "icon-sm") + '</span><span class="list-row-content"><strong>' + CB.escapeHTML(result.skill) + '</strong><small>' + CB.formatDate(result.date) + '</small></span><span class="badge badge-blue">' + result.score + '%</span>' + CB.icon("chevron-right", "icon-sm") + '</a>'; }).join("") + '</div></section>' : "") + '</div>';
      root.querySelectorAll("[data-skill]").forEach(function (button) { button.addEventListener("click", function () {
        selected = button.dataset.skill;
        answers = [null, null, null, null, null];
        current = 0;
        started = false;
        saveDraft();
        render();
      }); });
      var start = document.getElementById("start-test");
      if (start) start.addEventListener("click", function () {
        if (!selected) return;
        started = true;
        current = 0;
        saveDraft();
        render("#test-question");
      });
    }
    function calculate() {
      var config = CBData.placement[selected];
      var correct = config.questions.reduce(function (sum, question, index) { return sum + (answers[index] === question.answer ? 1 : 0); }, 0);
      var score = Math.round(correct / config.questions.length * 100);
      var level = CBData.levelForScore(score);
      var result = { id: "assessment-" + Date.now(), skill: selected, pathId: config.pathId, answers: answers.slice(), correct: correct, total: config.questions.length, score: score, level: level.name, levelText: level.text, date: new Date().toISOString(), demo: true };
      CBStore.update(function (state) {
        state.assessments.unshift(result);
        state.quizScores.unshift({ id: result.id, title: config.title + " placement", skill: selected, score: score, date: result.date });
        state.activities.unshift({ id: "activity-" + Date.now(), type: "assessment", text: "Completed " + selected + " assessment", detail: score + "% · " + level.name + " · Demo calculation", date: result.date });
      });
      writeTestDraft(null);
      window.location.href = CB.url("results.html?assessment=" + encodeURIComponent(result.id));
    }
    function submit() {
      var unanswered = answers.filter(function (answer) { return answer === null; }).length;
      if (unanswered) {
        CB.confirm({ title: "Submit with unanswered questions?", message: unanswered + (unanswered === 1 ? " question is" : " questions are") + " unanswered. Unanswered questions score zero in this frontend demo.", confirmLabel: "Submit anyway", onConfirm: calculate });
      } else calculate();
    }
    function renderTest(focusSelector) {
      var config = CBData.placement[selected];
      var englishAssessment = selected === "English";
      var question = config.questions[current];
      var answered = answers.filter(function (answer) { return answer !== null; }).length;
      root.innerHTML = '<div class="test-shell"><div class="spread mb-3"><button class="btn btn-ghost btn-sm" id="exit-test">' + CB.icon("arrow-left", "icon-sm") + 'Save & exit</button><span class="badge badge-blue">' + CB.escapeHTML(config.title) + '</span></div><div class="notice notice-warning mb-3">' + CB.icon("info") + '<div><strong>Frontend demo:</strong> this score is a simple correct-answer calculation, not a validated placement decision.</div></div><section class="test-card"><div class="test-progress-head"><div class="spread"><strong>Question ' + (current + 1) + ' of ' + config.questions.length + '</strong><span class="muted">' + answered + ' answered</span></div><div class="progress progress-lg"><i style="width:' + Math.round((current + 1) / config.questions.length * 100) + '%"></i></div></div><div class="test-body"><span class="test-question-count"' + (englishAssessment ? ' data-i18n-ignore lang="en" dir="ltr"' : "") + '>' + CB.escapeHTML(question.topic) + '</span><h1 class="test-question" id="test-question" tabindex="-1"' + (englishAssessment ? ' data-i18n-ignore lang="en" dir="ltr"' : "") + '>' + CB.escapeHTML(question.q) + '</h1><div class="test-options" role="group" aria-label="Answer options">' + question.options.map(function (option, index) {
        return '<button class="test-option ' + (answers[current] === index ? "selected" : "") + '" data-answer="' + index + '" aria-pressed="' + (answers[current] === index) + '"><span class="test-option-letter">' + String.fromCharCode(65 + index) + '</span><span' + (englishAssessment ? ' data-i18n-ignore lang="en" dir="ltr"' : "") + '>' + CB.escapeHTML(option) + '</span></button>';
      }).join("") + '</div><nav class="question-nav" aria-label="Question navigation">' + config.questions.map(function (_, index) {
        return '<button data-question="' + index + '" class="' + (answers[index] !== null ? "answered" : "") + ' ' + (index === current ? "current" : "") + '" aria-label="Question ' + (index + 1) + (answers[index] !== null ? ", answered" : ", unanswered") + '" aria-current="' + (index === current ? "step" : "false") + '">' + (index + 1) + '</button>';
      }).join("") + '</nav></div><div class="test-navigation"><button class="btn btn-secondary" id="previous-question" ' + (current === 0 ? "disabled" : "") + '>' + CB.icon("arrow-left", "icon-sm") + 'Previous</button>' + (current < config.questions.length - 1 ? '<button class="btn btn-primary" id="next-question">Next question' + CB.icon("arrow-right", "icon-sm") + '</button>' : '<button class="btn btn-primary" id="submit-test">Submit assessment' + CB.icon("check", "icon-sm") + '</button>') + '</div></section><div class="notice test-sidebar-note">' + CB.icon("save") + '<div>Answers and question position are temporarily saved in SessionStorage for this tab. Submit to persist the result in LocalStorage.</div></div></div>';
      saveDraft();
      root.querySelectorAll("[data-answer]").forEach(function (button) { button.addEventListener("click", function () {
        answers[current] = Number(button.dataset.answer);
        renderTest("[data-answer='" + button.dataset.answer + "']");
      }); });
      root.querySelectorAll("[data-question]").forEach(function (button) { button.addEventListener("click", function () { current = Number(button.dataset.question); renderTest("#test-question"); }); });
      document.getElementById("previous-question").addEventListener("click", function () { if (current > 0) { current--; renderTest("#test-question"); } });
      var next = document.getElementById("next-question");
      if (next) next.addEventListener("click", function () { if (current < config.questions.length - 1) { current++; renderTest("#test-question"); } });
      var submitButton = document.getElementById("submit-test");
      if (submitButton) submitButton.addEventListener("click", submit);
      document.getElementById("exit-test").addEventListener("click", function () { saveDraft(); started = false; render(); CB.toast("Progress saved for this tab", "Return to this page to resume the demo assessment."); });
      if (focusSelector) {
        var target = root.querySelector(focusSelector);
        if (target) target.focus({ preventScroll: true });
      }
    }
    function render(focusSelector) { if (started && selected) renderTest(focusSelector); else renderIntro(); }
    render();
  }

  /* Results */
  function initResults() {
    var root = document.getElementById("results-root");
    if (!root) return;
    function render() {
      var state = CBStore.getState();
      var id = CB.param("assessment", "");
      var result = id ? state.assessments.find(function (entry) { return entry.id === id; }) : state.assessments[0];
      if (!result) {
        root.innerHTML = CB.emptyState("No assessment result yet", "Choose a skill and complete the short frontend demonstration to see a score and learning recommendation.", '<a class="btn btn-primary" href="' + CB.url("placement-test.html") + '">Take a placement test</a>', "target");
        return;
      }
      var config = CBData.placement[result.skill];
      var englishAssessment = result.skill === "English";
      var item = CBData.getPath(result.pathId) || CBData.paths[0];
      if (!config) {
        root.innerHTML = CB.emptyState("Result format not recognised", "This local result cannot be displayed. Retake the demo assessment to create a new result.", '<a class="btn btn-primary" href="' + CB.url("placement-test.html") + '">Retake assessment</a>', "alert");
        return;
      }
      document.title = result.skill + " results — CareerBridge";
      var enrolled = state.enrolled.indexOf(item.id) !== -1;
      root.innerHTML = '<div class="test-shell"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="' + CB.url("dashboard.html") + '">Dashboard</a>' + CB.icon("chevron-right") + '<a href="' + CB.url("placement-test.html") + '">Placement tests</a>' + CB.icon("chevron-right") + '<span>' + CB.escapeHTML(result.skill) + ' results</span></nav><div class="notice notice-warning mb-3">' + CB.icon("alert") + '<div><strong>Frontend demo calculation.</strong> This result is guidance only—not a validated assessment, accredited qualification or irreversible decision.</div></div><section class="results-hero">' + CB.progressRing(result.score, "Assessment score", "score") + '<div><span class="eyebrow">' + CB.escapeHTML(config.title) + ' · ' + CB.formatDate(result.date) + '</span><h1>Your suggested starting point</h1><div class="result-level mb-3">' + CB.icon("target") + CB.escapeHTML(result.level || CBData.levelForScore(result.score).name) + '</div><p>' + CB.escapeHTML(result.levelText || CBData.levelForScore(result.score).text) + '</p></div></section>' +
        '<div class="result-breakdown mb-3"><div class="result-metric"><strong>' + result.correct + ' / ' + result.total + '</strong><span>Correct answers</span></div><div class="result-metric"><strong>' + result.score + '%</strong><span>Demo score</span></div><div class="result-metric"><strong>' + CB.escapeHTML(item.level) + '</strong><span>Recommended path level</span></div></div>' +
        '<div class="dashboard-grid"><div class="stack"><section class="card card-pad"><div class="card-head"><div><h2>Recommended next step</h2><p>Based only on this demo score and your selected skill</p></div></div><div class="continue-card"><div><span class="badge badge-blue">Suggested path</span><h3>' + CB.escapeHTML(item.title) + '</h3><p>Start with ' + CB.escapeHTML(item.modules[0].title) + ', then use practice to validate the recommendation.</p><div class="button-row"><a class="btn btn-primary" href="' + CB.url("path-details.html?id=" + item.id) + '">View learning path' + CB.icon("arrow-right", "icon-sm") + '</a><button class="btn btn-secondary" data-enroll="' + item.id + '"><span class="enroll-label">' + (enrolled ? "Continue" : "Enrol") + '</span>' + CB.icon("plus", "icon-sm") + '</button></div></div><span class="path-icon" style="--path-color:' + item.color + '">' + CB.icon(item.icon, "icon-xl") + '</span></div></section>' +
        '<section class="card card-pad"><div class="card-head"><div><h2>Answer review</h2><p>Explanations make the demo result useful for learning</p></div></div>' + config.questions.map(function (question, index) {
          var answer = result.answers ? result.answers[index] : null;
          var correct = answer === question.answer;
          return '<div class="review-question"><h3' + (englishAssessment ? ' data-i18n-ignore lang="en" dir="ltr"' : "") + '>' + (index + 1) + '. ' + CB.escapeHTML(question.q) + '</h3><div class="answer-line ' + (correct ? "correct" : "incorrect") + '">' + CB.icon(correct ? "check-circle" : "x") + '<span><strong>Your answer:</strong> ' + (answer === null || answer === undefined ? "Not answered" : '<span' + (englishAssessment ? ' data-i18n-ignore lang="en" dir="ltr"' : "") + '>' + CB.escapeHTML(question.options[answer]) + '</span>') + '</span></div>' + (!correct ? '<div class="answer-line correct">' + CB.icon("check") + '<span><strong>Correct answer:</strong> <span' + (englishAssessment ? ' data-i18n-ignore lang="en" dir="ltr"' : "") + '>' + CB.escapeHTML(question.options[question.answer]) + '</span></span></div>' : "") + '<p class="small muted mt-2 mb-0">' + CB.escapeHTML(question.explanation) + '</p></div>';
        }).join("") + '</section></div><aside class="stack"><section class="card card-pad"><div class="card-head"><h3>Your result tools</h3></div><div class="stack-sm"><a class="btn btn-primary w-full" href="' + CB.url("placement-test.html?skill=" + encodeURIComponent(result.skill) + "&retake=1") + '">' + CB.icon("refresh", "icon-sm") + 'Retake assessment</a><button class="btn btn-secondary w-full" id="download-result">' + CB.icon("download", "icon-sm") + 'Download result</button><a class="btn btn-ghost w-full" href="' + CB.url("dashboard.html") + '">Back to dashboard</a></div></section><section class="card card-pad"><div class="card-head"><h3>Suggested modules</h3></div><ol class="small muted ps-3">' + item.modules.slice(0, 2).map(function (module) { return '<li class="mb-2"><strong class="soft">' + CB.escapeHTML(module.title) + '</strong><br>' + CB.escapeHTML(module.description) + '</li>'; }).join("") + '</ol><p class="tiny muted mb-0">You may choose any module or path. The suggestion is reversible.</p></section></aside></div></div>';
      document.getElementById("download-result").addEventListener("click", function () {
        var skill = result.skill === "English" ? result.skill : CBLang.t(result.skill);
        var text = [CBLang.t("CAREERBRIDGE — FRONTEND DEMO RESULT"), CBLang.t("Skill: {skill}", { skill: skill }), CBLang.t("Date: {date}", { date: result.date }), CBLang.t("Score: {score}", { score: result.score + "%" }), CBLang.t("Correct: {correct}", { correct: result.correct + " / " + result.total }), CBLang.t("Suggested level: {level}", { level: CBLang.t(result.level) }), CBLang.t("Recommendation: {path}", { path: CBLang.t(item.title) }), "", CBLang.t(result.levelText), "", CBLang.t("This is an unvalidated static frontend calculation, not an accredited assessment.")].join("\n");
        CB.download("careerbridge-" + result.skill.toLowerCase().replace(/\s+/g, "-") + "-demo-result.txt", text, "text/plain;charset=utf-8");
        CB.toast("Result downloaded", "The text file clearly labels this as demo output.");
      });
    }
    document.addEventListener("cb:catalog", render);
    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLesson();
    initPlacement();
    initResults();
  });
}());
