/* Landing highlights, path catalogue, filtering and path details. */
(function () {
  "use strict";
  var FILTER_KEY = "careerbridge.pathFilters";

  function readFilters() {
    try { return JSON.parse(sessionStorage.getItem(FILTER_KEY) || "null"); } catch (error) { return null; }
  }
  function writeFilters(value) {
    try { sessionStorage.setItem(FILTER_KEY, JSON.stringify(value)); } catch (error) { /* no-op */ }
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try { document.execCommand("copy") ? resolve() : reject(new Error("Copy failed")); }
      catch (error) { reject(error); }
      area.remove();
    });
  }

  function initFeatured() {
    var holder = document.getElementById("featured-paths");
    if (!holder) return;
    var state = CBStore.getState();
    holder.innerHTML = CBData.paths.filter(function (item) { return item.featured; }).slice(0, 3).map(function (item) { return CB.pathCard(item, state, { showSave: true }); }).join("");
  }

  function initCatalogue() {
    var grid = document.getElementById("paths-grid");
    if (!grid) return;
    var search = document.getElementById("path-search");
    var level = document.getElementById("path-level");
    var sort = document.getElementById("path-sort");
    var chips = document.getElementById("path-category-chips");
    var saved = readFilters() || {};
    var filters = {
      query: CB.param("q", saved.query || ""),
      category: CB.param("category", saved.category || "All"),
      level: saved.level || "All levels",
      sort: saved.sort || "featured"
    };
    if (CBData.categories.indexOf(filters.category) === -1) filters.category = "All";
    search.value = filters.query;
    level.value = filters.level;
    sort.value = filters.sort;
    function renderChips() {
      chips.innerHTML = CBData.categories.map(function (category) {
        return '<button class="filter-chip ' + (filters.category === category ? "active" : "") + '" data-category="' + CB.escapeHTML(category) + '" aria-pressed="' + (filters.category === category) + '">' + CB.escapeHTML(category === "All" ? "All paths" : category) + '</button>';
      }).join("");
    }
    function render() {
      writeFilters(filters);
      renderChips();
      var query = filters.query.trim().toLowerCase();
      var filtered = CBData.paths.filter(function (item) {
        var haystack = (window.CBLang ? CBLang.searchText([item.title, item.description, item.category, item.level].concat(item.skills)) : [item.title, item.description, item.category, item.level].concat(item.skills).join(" ")).toLowerCase();
        return (!query || haystack.indexOf(query) !== -1) && (filters.category === "All" || item.category === filters.category) && (filters.level === "All levels" || item.level === filters.level);
      });
      filtered.sort(function (a, b) {
        if (filters.sort === "title") return (window.CBLang ? CBLang.t(a.title) : a.title).localeCompare(window.CBLang ? CBLang.t(b.title) : b.title, window.CBLang ? CBLang.locale() : "en");
        if (filters.sort === "rating") return b.rating - a.rating;
        if (filters.sort === "students") return b.students - a.students;
        if (filters.sort === "duration") return parseInt(a.duration) - parseInt(b.duration);
        return Number(b.featured) - Number(a.featured) || b.students - a.students;
      });
      var state = CBStore.getState();
      document.getElementById("paths-result-count").textContent = filtered.length + (filtered.length === 1 ? " path found" : " paths found");
      document.getElementById("paths-active-filter").textContent = filters.category === "All" ? "All categories" : filters.category;
      grid.innerHTML = filtered.length ? filtered.map(function (item) { return CB.pathCard(item, state, { showProgress: true, showEnroll: true }); }).join("") : CB.emptyState("No paths match those filters", "Try a broader search or clear your filters to see all ten career paths.", '<button class="btn btn-primary" id="clear-path-filters">Clear all filters</button>', "search");
      var clear = document.getElementById("clear-path-filters");
      if (clear) clear.addEventListener("click", reset);
    }
    function reset() {
      filters = { query: "", category: "All", level: "All levels", sort: "featured" };
      search.value = "";
      level.value = filters.level;
      sort.value = filters.sort;
      render();
      search.focus();
    }
    search.addEventListener("input", CB.debounce(function () { filters.query = search.value; render(); }, 120));
    level.addEventListener("change", function () { filters.level = level.value; render(); });
    sort.addEventListener("change", function () { filters.sort = sort.value; render(); });
    chips.addEventListener("click", function (event) {
      var button = event.target.closest("[data-category]");
      if (!button) return;
      filters.category = button.dataset.category;
      render();
    });
    var resetButton = document.getElementById("reset-path-filters");
    if (resetButton) resetButton.addEventListener("click", reset);
    document.addEventListener("cb:catalog", render);
    render();
  }

  function initDetails() {
    var root = document.getElementById("path-details-root");
    if (!root) return;
    var id = CB.param("id", "web-development");
    var item = CBData.getPath(id);
    if (!item) {
      root.innerHTML = CB.emptyState("Path not found", "The requested demonstration path does not exist. Browse the catalogue to choose a valid path.", '<a class="btn btn-primary" href="' + CB.url("paths.html") + '">Back to career paths</a>', "map");
      return;
    }
    document.title = item.title + " — CareerBridge";
    function render() {
      var state = CBStore.getState();
      var enrolled = state.enrolled.indexOf(item.id) !== -1;
      var saved = state.savedPaths.indexOf(item.id) !== -1;
      var progress = CBData.getProgress(item.id, state);
      var course = CBData.getCourse(item.id);
      var nextURL = progress.next ? CB.url("lesson.html?path=" + item.id + "&lesson=" + progress.next.id) : CB.url("courses.html");
      var related = CBData.paths.filter(function (entry) { return entry.id !== item.id && (entry.category === item.category || entry.featured); }).slice(0, 3);
      root.innerHTML = '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="' + CB.url("dashboard.html") + '">Dashboard</a>' + CB.icon("chevron-right") + '<a href="' + CB.url("paths.html") + '">Career paths</a>' + CB.icon("chevron-right") + '<span aria-current="page">' + CB.escapeHTML(item.title) + '</span></nav>' +
        '<section class="path-hero" style="--path-color:' + item.color + '"><div class="path-hero-grid"><div><div class="cluster"><span class="path-icon" style="--path-color:' + item.color + '">' + CB.icon(item.icon, "icon-lg") + '</span><span class="badge badge-blue">' + CB.escapeHTML(item.category) + '</span><span class="badge">' + CB.escapeHTML(item.level) + '</span>' + (enrolled ? '<span class="badge badge-success">Enrolled</span>' : "") + '</div><h1>' + CB.escapeHTML(item.title) + '</h1><p class="path-hero-description">' + CB.escapeHTML(item.longDescription) + '</p><div class="meta"><span>' + CB.icon("clock") + CB.escapeHTML(item.duration) + '</span><span>' + CB.icon("book") + course.lessons.length + ' lessons</span><span>' + CB.icon("layers") + item.modules.length + ' modules</span><span class="rating">' + CB.icon("star") + item.rating + ' demo rating</span></div><div class="button-row"><button class="btn btn-secondary" id="copy-path-link">' + CB.icon("link", "icon-sm") + 'Copy path link</button><button class="btn btn-ghost" id="download-syllabus">' + CB.icon("download", "icon-sm") + 'Download syllabus</button></div></div>' +
        '<aside class="path-enroll-card"><div class="price">Free demo</div><p>No payment, account server or real certification.</p>' + (enrolled ? '<div class="progress-label mt-3"><span>Your progress</span><strong>' + progress.percent + '%</strong></div><div class="progress mb-2"><i style="width:' + progress.percent + '%"></i></div><a class="btn btn-primary" href="' + nextURL + '">' + (progress.percent ? "Continue learning" : "Start first lesson") + CB.icon("arrow-right", "icon-sm") + '</a><button class="btn btn-ghost btn-sm" id="leave-path">Leave path</button>' : '<button class="btn btn-primary btn-lg" data-enroll="' + item.id + '"><span class="enroll-label">Enrol in this path</span>' + CB.icon("plus", "icon-sm") + '</button>') + '<button class="btn btn-secondary save-path-button ' + (saved ? "active" : "") + '" data-save-path="' + item.id + '" aria-pressed="' + saved + '">' + CB.icon("bookmark", "icon-sm") + '<span class="save-label">' + (saved ? "Saved" : "Save path") + '</span></button><hr class="divider"><div class="stack-sm small muted"><span>' + CB.icon("check", "icon-sm") + ' Open to every faculty</span><span>' + CB.icon("check", "icon-sm") + ' Self-paced demo lessons</span><span>' + CB.icon("check", "icon-sm") + ' Portfolio-ready final project</span></div></aside></div></section>' +
        '<div class="path-detail-grid"><div class="stack"><section class="card card-pad"><div class="card-head"><div><h2>What you’ll be able to do</h2><p>Measurable outcomes guide the lessons and final evidence.</p></div></div><div class="outcome-grid">' + item.outcomes.map(function (outcome) { return '<div class="outcome-item">' + CB.icon("check-circle") + '<span>' + CB.escapeHTML(outcome) + '</span></div>'; }).join("") + '</div></section>' +
        '<section class="card card-pad"><div class="card-head"><div><h2>Curriculum</h2><p>' + item.modules.length + ' modules · ' + course.lessons.length + ' guided lessons · ' + item.hours + ' estimated hours</p></div><span class="badge">' + CB.escapeHTML(item.duration) + '</span></div><div class="accordion">' + course.modules.map(function (module, index) {
          return '<div class="accordion-item"><button class="accordion-trigger" data-accordion="module-' + index + '" aria-expanded="' + (index === 0) + '" aria-controls="module-' + index + '"><span class="accordion-number">0' + (index + 1) + '</span><span><strong>' + CB.escapeHTML(module.title) + '</strong><small>' + module.lessons.length + ' lessons</small></span>' + CB.icon("chevron-down", "icon-sm") + '</button><div class="accordion-content" id="module-' + index + '" ' + (index === 0 ? "" : "hidden") + '><p>' + CB.escapeHTML(module.description) + '</p><div class="stack-sm">' + module.lessons.map(function (lesson) {
            return '<a class="lesson-link" href="' + CB.url("lesson.html?path=" + item.id + "&lesson=" + lesson.id) + '"><span class="lesson-status-icon">' + CB.icon(lesson.type === "Reading" ? "book" : "pen-tool", "icon-sm") + '</span><span>' + CB.escapeHTML(lesson.title) + '<small>' + CB.escapeHTML(lesson.type + " · " + lesson.duration) + '</small></span>' + CB.icon("chevron-right", "icon-sm") + '</a>';
          }).join("") + '</div></div></div>';
        }).join("") + '</div></section>' +
        '<section class="project-brief"><span class="badge badge-dark">' + CB.icon("award", "icon-sm") + 'Final project</span><h3>' + CB.escapeHTML(item.finalProject.title) + '</h3><p>' + CB.escapeHTML(item.finalProject.description) + '</p><ul>' + item.finalProject.deliverables.map(function (deliverable) { return '<li>' + CB.escapeHTML(deliverable) + '</li>'; }).join("") + '</ul><p class="tiny mt-3">Project completion requires submitted evidence; opening the brief alone never marks it complete.</p></section></div>' +
        '<aside class="stack"><section class="card card-pad"><div class="card-head"><h3>Skills you’ll practise</h3></div><div class="tag-list">' + item.skills.map(function (skill) { return '<span class="tag">' + CB.escapeHTML(skill) + '</span>'; }).join("") + '</div></section>' +
        '<section class="card card-pad"><div class="card-head"><h3>Possible next roles</h3></div><div class="stack-sm">' + item.careers.map(function (career) { return '<div class="list-row"><span class="list-row-icon">' + CB.icon("briefcase", "icon-sm") + '</span><span class="small">' + CB.escapeHTML(career) + '</span></div>'; }).join("") + '</div><p class="tiny muted mt-3 mb-0">Career examples are exploratory, not employment guarantees.</p></section>' +
        '<section class="card card-pad"><div class="card-head"><h3>Demo instructor</h3></div><div class="instructor-mini"><span class="avatar avatar-lg avatar-purple">SC</span><div><strong>Dr. Sarah Chen</strong><small>Learning designer · Demo profile</small></div></div><hr class="divider"><p class="small muted">“Build something small, explain your decisions and keep the evidence.”</p><div class="meta"><span>' + CB.icon("star") + '4.9 demo rating</span><span>' + CB.icon("users") + '1.2k learners</span></div></section>' +
        '<div class="notice">' + CB.icon("info") + '<div><strong>Faculty-independent.</strong> Your faculty may guide recommendations, but it never restricts this path.</div></div></aside></div>' +
        '<section class="section-sm"><div class="section-head"><span class="eyebrow">Keep exploring</span><h2>Related career paths</h2></div><div class="path-grid" id="related-paths">' + related.map(function (entry) { return CB.pathCard(entry, state, { showEnroll: true }); }).join("") + '</div></section>';

      root.querySelectorAll("[data-accordion]").forEach(function (button) {
        button.addEventListener("click", function () {
          var expanded = button.getAttribute("aria-expanded") === "true";
          button.setAttribute("aria-expanded", String(!expanded));
          document.getElementById(button.dataset.accordion).hidden = expanded;
        });
      });
      document.getElementById("copy-path-link").addEventListener("click", function () {
        copyText(window.location.href).then(function () { CB.toast("Link copied", "Share this static path URL with your reviewer."); }).catch(function () { CB.toast("Could not copy automatically", "Copy the URL from your browser address bar.", "error"); });
      });
      document.getElementById("download-syllabus").addEventListener("click", function () {
        var text = [CBLang.t("CAREERBRIDGE — STATIC DEMO SYLLABUS"), CBLang.t(item.title), "", CBLang.t(item.longDescription), "", CBLang.t("Level: {level}", { level: CBLang.t(item.level) }), CBLang.t("Duration: {duration}", { duration: CBLang.t(item.duration) }), CBLang.t("Estimated effort: {duration}", { duration: CBLang.t(item.hours + " hours") }), "", CBLang.t("LEARNING OUTCOMES"), ...item.outcomes.map(function (outcome, index) { return (index + 1) + ". " + CBLang.t(outcome); }), ""];
        course.modules.forEach(function (module, index) {
          text.push(CBLang.t("MODULE {number}: {title}", { number: index + 1, title: CBLang.t(module.title) }), CBLang.t(module.description));
          module.lessons.forEach(function (lesson) { text.push(" - " + CBLang.t(lesson.title) + " (" + CBLang.t(lesson.type) + ", " + CBLang.t(lesson.duration) + ")"); });
          text.push("");
        });
        text.push(CBLang.t("FINAL PROJECT: {title}", { title: CBLang.t(item.finalProject.title) }), CBLang.t(item.finalProject.description), ...item.finalProject.deliverables.map(function (entry) { return " - " + CBLang.t(entry); }), "", CBLang.t("Demonstration content only. No accredited certificate or employment guarantee."));
        CB.download(item.id + "-syllabus-demo.txt", text.join("\n"), "text/plain;charset=utf-8");
        CB.toast("Syllabus downloaded", "The text file contains the full demo curriculum.");
      });
      var leave = document.getElementById("leave-path");
      if (leave) leave.addEventListener("click", function () {
        CB.confirm({ title: "Leave " + item.title + "?", message: "The path will be removed from your dashboard. Existing lesson progress is kept locally if you enrol again.", confirmLabel: "Leave path", danger: true, onConfirm: function () {
          CBStore.update(function (next) { next.enrolled = next.enrolled.filter(function (entry) { return entry !== item.id; }); });
          CB.toast("Path removed", "Your previous lesson progress is still saved.");
          render();
        } });
      });
    }
    document.addEventListener("cb:catalog", render);
    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initFeatured();
    initCatalogue();
    initDetails();
  });
}());
