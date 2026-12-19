/* Student dashboard rendering and interactive demo charts. */
(function () {
  "use strict";

  function overallProgress(state) {
    if (!state.enrolled.length) return { percent: 0, completed: 0, total: 0 };
    var records = state.enrolled.map(function (id) { return CBData.getProgress(id, state); });
    var completed = records.reduce(function (sum, item) { return sum + item.completed; }, 0);
    var total = records.reduce(function (sum, item) { return sum + item.total; }, 0);
    return { percent: total ? Math.round(completed / total * 100) : 0, completed: completed, total: total };
  }
  function userAttribute(record) { return record && record.userContent ? ' data-i18n-ignore dir="auto"' : ""; }
  function activityIcon(type) {
    return { lesson: "book", quiz: "target", project: "folder", enrollment: "map", profile: "user", portfolio: "folder", assessment: "award" }[type] || "activity";
  }
  function activityRows(activities, limit) {
    if (!activities.length) return CB.emptyState("No activity yet", "Complete a lesson, enrol in a path or take an assessment to start your local history.", '<a class="btn btn-primary btn-sm" href="' + CB.url("paths.html") + '">Explore paths</a>', "activity");
    return activities.slice(0, limit || activities.length).map(function (item) {
      return '<div class="list-row"><span class="list-row-icon">' + CB.icon(activityIcon(item.type), "icon-sm") + '</span><div class="list-row-content"><strong' + userAttribute(item) + '>' + CB.escapeHTML(item.text) + '</strong><small' + userAttribute(item) + '>' + CB.escapeHTML(item.detail || "") + '</small></div><span class="list-row-value">' + CB.relativeDate(item.date) + '</span></div>';
    }).join("");
  }
  function chartSVG(values, labels) {
    var width = 620, height = 205, left = 30, right = 15, top = 18, bottom = 35;
    var max = Math.max.apply(null, values.concat([10]));
    max = Math.ceil(max / 5) * 5;
    var plotW = width - left - right, plotH = height - top - bottom;
    var points = values.map(function (value, index) {
      var x = left + (values.length === 1 ? plotW / 2 : index * plotW / (values.length - 1));
      var y = top + plotH - value / max * plotH;
      return [x, y, value];
    });
    var line = points.map(function (point, index) { return (index ? "L" : "M") + point[0].toFixed(1) + " " + point[1].toFixed(1); }).join(" ");
    var area = line + " L" + points[points.length - 1][0].toFixed(1) + " " + (top + plotH) + " L" + points[0][0].toFixed(1) + " " + (top + plotH) + " Z";
    var grid = [0, .5, 1].map(function (ratio) {
      var y = top + plotH * ratio;
      var value = Math.round(max * (1 - ratio));
      return '<line class="chart-grid-line" x1="' + left + '" y1="' + y + '" x2="' + (width - right) + '" y2="' + y + '"/><text class="chart-label" x="0" y="' + (y + 3) + '">' + value + '</text>';
    }).join("");
    var dots = points.map(function (point) { return '<circle class="chart-point" cx="' + point[0] + '" cy="' + point[1] + '" r="4"><title>' + point[2] + ' learning minutes</title></circle>'; }).join("");
    var labelsHTML = points.map(function (point, index) { return '<text class="chart-label" text-anchor="middle" x="' + point[0] + '" y="' + (height - 8) + '">' + CB.escapeHTML(labels[index]) + '</text>'; }).join("");
    return '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Demo learning activity: ' + values.join(", ") + ' minutes across ' + labels.join(", ") + '"><defs><linearGradient id="chartArea" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3478f6" stop-opacity=".25"/><stop offset="1" stop-color="#3478f6" stop-opacity="0"/></linearGradient></defs>' + grid + '<path class="chart-area" d="' + area + '"/><path class="chart-line" d="' + line + '"/>' + dots + labelsHTML + '</svg>';
  }

  function initialize() {
    var root = document.getElementById("dashboard-root");
    if (!root) return;
    var chartRange = "7";
    function render() {
      var state = CBStore.getState();
      var user = state.user;
      var overall = overallProgress(state);
      var averageQuiz = state.quizScores.length ? Math.round(state.quizScores.reduce(function (sum, item) { return sum + item.score; }, 0) / state.quizScores.length) : 0;
      var firstName = user.name.trim().split(/\s+/)[0] || "Learner";
      document.getElementById("welcome-name").textContent = firstName;
      document.getElementById("welcome-date").textContent = new Intl.DateTimeFormat(window.CBLang ? CBLang.locale() : "en", { weekday: "long", month: "long", day: "numeric" }).format(new Date());
      document.getElementById("welcome-faculty").textContent = user.faculty || "Faculty not set";
      document.getElementById("dashboard-overall-ring").innerHTML = CB.progressRing(overall.percent, "Overall learning progress", "overall");
      document.getElementById("dashboard-overall-text").textContent = overall.total ? overall.completed + " of " + overall.total + " lessons completed" : "Enrol in a path to begin";
      document.getElementById("stat-paths").textContent = state.enrolled.length;
      document.getElementById("stat-progress").textContent = overall.percent + "%";
      document.getElementById("stat-lessons").textContent = overall.completed;
      document.getElementById("stat-quiz").textContent = state.quizScores.length ? averageQuiz + "%" : "—";

      var continueHolder = document.getElementById("continue-learning");
      var activePath = state.enrolled.map(function (id) { return CBData.getPath(id); }).find(Boolean);
      if (activePath) {
        var progress = CBData.getProgress(activePath.id, state);
        var next = progress.next || CBData.getLessons(activePath.id)[0];
        var lessonURL = CB.url("lesson.html?path=" + activePath.id + "&lesson=" + next.id);
        continueHolder.innerHTML = '<div><span class="badge badge-blue">' + (progress.percent === 100 ? "Review your path" : "Up next for you") + '</span><h3>' + CB.escapeHTML(next.title) + '</h3><p>' + CB.escapeHTML(activePath.title) + ' · ' + CB.escapeHTML(next.type) + ' · ' + CB.escapeHTML(next.duration) + '</p><div class="progress-label"><span>Path progress</span><strong>' + progress.percent + '%</strong></div><div class="progress mb-3"><i style="width:' + progress.percent + '%"></i></div><a class="btn btn-primary" href="' + lessonURL + '">' + (progress.percent ? "Resume lesson" : "Start learning") + CB.icon("arrow-right", "icon-sm") + '</a></div><div class="path-icon" style="--path-color:' + activePath.color + '">' + CB.icon(activePath.icon, "icon-xl") + '</div>';
      } else {
        continueHolder.innerHTML = '<div><span class="badge badge-blue">Your next chapter</span><h3>Choose a path beyond your faculty</h3><p>Explore ten guided options. Your faculty never locks your choices.</p><a class="btn btn-primary" href="' + CB.url("paths.html") + '">Explore career paths' + CB.icon("arrow-right", "icon-sm") + '</a></div><div class="path-icon">' + CB.icon("map", "icon-xl") + '</div>';
      }

      var enrolledPaths = state.enrolled.map(function (id) { return CBData.getPath(id); }).filter(Boolean);
      document.getElementById("dashboard-paths").innerHTML = enrolledPaths.length ? enrolledPaths.map(function (item) { return CB.pathCard(item, state, { showProgress: true, showEnroll: true }); }).join("") : CB.emptyState("No enrolled paths yet", "Your enrolled paths will appear here with live progress and a clear next lesson.", '<a class="btn btn-primary" href="' + CB.url("paths.html") + '">Browse career paths</a>', "map");
      document.getElementById("dashboard-paths-count").textContent = enrolledPaths.length + (enrolledPaths.length === 1 ? " path" : " paths");

      var courseItems = enrolledPaths.length ? enrolledPaths.slice(0, 2) : CBData.paths.filter(function (item) { return item.featured; }).slice(0, 2);
      document.getElementById("dashboard-courses").innerHTML = courseItems.map(function (item) { return CB.courseCard(CBData.getCourse(item.id), state); }).join("");
      document.getElementById("dashboard-activity").innerHTML = activityRows(state.activities, 5);
      document.getElementById("dashboard-quizzes").innerHTML = state.quizScores.length ? state.quizScores.slice(0, 4).map(function (item) {
        return '<div class="list-row"><span class="list-row-icon">' + CB.icon("target", "icon-sm") + '</span><div class="list-row-content"><strong>' + CB.escapeHTML(item.title) + '</strong><small>' + CB.escapeHTML(item.skill) + ' · ' + CB.relativeDate(item.date) + '</small></div><span class="badge ' + (item.score >= 70 ? "badge-success" : "badge-warning") + '">' + item.score + '%</span></div>';
      }).join("") : CB.emptyState("No quiz scores yet", "Lesson quizzes and placement results will be summarised here.", '<a class="btn btn-secondary btn-sm" href="' + CB.url("placement-test.html") + '">Take an assessment</a>', "target");
      document.getElementById("dashboard-projects").innerHTML = state.projects.length ? state.projects.slice(0, 3).map(function (item) {
        return '<div class="list-row"><span class="list-row-icon">' + CB.icon("folder", "icon-sm") + '</span><div class="list-row-content"><strong' + userAttribute(item) + '>' + CB.escapeHTML(item.title) + '</strong><small' + userAttribute(item) + '>' + CB.escapeHTML(item.course) + '</small></div>' + CB.statusBadge(item.status) + '</div>';
      }).join("") : CB.emptyState("No projects yet", "Add practical evidence to your portfolio as you learn.", '<a class="btn btn-secondary btn-sm" href="' + CB.url("portfolio.html") + '">Open portfolio</a>', "folder");
      var levelValues = { Beginner: 35, Developing: 60, Intermediate: 80, Advanced: 95 };
      document.getElementById("dashboard-skills").innerHTML = state.skills.length ? state.skills.slice(0, 5).map(function (skill) {
        var value = levelValues[skill.level] || 50;
        return '<div class="skill-row"><span' + userAttribute(skill) + '>' + CB.escapeHTML(skill.name) + '</span><div class="progress"><i style="width:' + value + '%"></i></div><span>' + value + '%</span></div>';
      }).join("") : '<p class="muted small">Add skills to your portfolio to see your overview here.</p>';

      var recommendations = [];
      if (activePath && CBData.getProgress(activePath.id, state).next) recommendations.push({ icon: "play", title: "Continue " + activePath.title, text: CBData.getProgress(activePath.id, state).next.title, href: CB.url("lesson.html?path=" + activePath.id + "&lesson=" + CBData.getProgress(activePath.id, state).next.id), label: "Resume" });
      if (!state.assessments.length) recommendations.push({ icon: "target", title: "Discover your starting level", text: "Take a short skill-specific demo assessment.", href: CB.url("placement-test.html"), label: "Start test" });
      if (!user.speciality || !user.goal) recommendations.push({ icon: "user", title: "Complete your profile", text: "Better details make recommendations more relevant.", href: CB.url("profile.html"), label: "Edit profile" });
      recommendations.push({ icon: "file-text", title: "Turn learning into evidence", text: "Review your truthful, printable CV preview.", href: CB.url("cv-builder.html"), label: "Open CV" });
      document.getElementById("dashboard-recommendations").innerHTML = recommendations.slice(0, 3).map(function (item) {
        return '<div class="recommendation-card"><span class="list-row-icon">' + CB.icon(item.icon, "icon-sm") + '</span><div><strong>' + CB.escapeHTML(item.title) + '</strong><p>' + CB.escapeHTML(item.text) + '</p><a href="' + item.href + '">' + CB.escapeHTML(item.label) + ' →</a></div></div>';
      }).join("");
      renderChart();
    }
    function renderChart() {
      var datasets = {
        "7": { values: [24, 42, 35, 58, 46, 72, 64], labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
        "4": { values: [130, 185, 160, 240], labels: ["Week 1", "Week 2", "Week 3", "Week 4"] }
      };
      var data = datasets[chartRange];
      document.getElementById("dashboard-chart").innerHTML = chartSVG(data.values, data.labels);
      document.querySelectorAll("[data-chart-range]").forEach(function (button) {
        var active = button.dataset.chartRange === chartRange;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    }
    document.querySelectorAll("[data-chart-range]").forEach(function (button) { button.addEventListener("click", function () { chartRange = button.dataset.chartRange; renderChart(); }); });
    var viewActivities = document.getElementById("view-activities");
    if (viewActivities) viewActivities.addEventListener("click", function () {
      CB.modal({ title: "Recent activity", subtitle: "Your local demonstration history", body: activityRows(CBStore.getState().activities, 30), size: "modal-lg" });
    });
    var downloadReport = document.getElementById("download-progress");
    if (downloadReport) downloadReport.addEventListener("click", function () {
      var state = CBStore.getState();
      var rows = [["Career path", "Status", "Completed lessons", "Total lessons", "Progress"].map(function (label) { return CBLang.t(label); })];
      state.enrolled.forEach(function (id) {
        var item = CBData.getPath(id);
        if (!item) return;
        var progress = CBData.getProgress(id, state);
        rows.push([CBLang.t(item.title), CBLang.t(progress.status), progress.completed, progress.total, progress.percent + "%"]);
      });
      var csv = rows.map(function (row) { return row.map(function (cell) { return '"' + String(cell).replace(/"/g, '""') + '"'; }).join(","); }).join("\n");
      CB.download("careerbridge-progress-demo.csv", csv, "text/csv;charset=utf-8");
      CB.toast("Progress report downloaded", "The CSV contains your current local demo progress.");
    });
    document.addEventListener("cb:catalog", render);
    render();
  }
  document.addEventListener("DOMContentLoaded", initialize);
}());
