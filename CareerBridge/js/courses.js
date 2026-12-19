/* Filterable course catalogue driven by the same path and progress data. */
(function () {
  "use strict";
  function initialize() {
    var grid = document.getElementById("courses-grid");
    if (!grid) return;
    var search = document.getElementById("course-search");
    var category = document.getElementById("course-category");
    var sort = document.getElementById("course-sort");
    var tabs = document.getElementById("course-tabs");
    var activeTab = "all";
    category.innerHTML = CBData.categories.map(function (entry) { return '<option value="' + CB.escapeHTML(entry) + '">' + CB.escapeHTML(entry === "All" ? "All categories" : entry) + '</option>'; }).join("");

    function render() {
      var state = CBStore.getState();
      var query = search.value.trim().toLowerCase();
      var items = CBData.paths.filter(function (item) {
        var progress = CBData.getProgress(item.id, state);
        var enrolled = state.enrolled.indexOf(item.id) !== -1;
        var saved = state.savedPaths.indexOf(item.id) !== -1;
        var tabMatch = activeTab === "all" || (activeTab === "my" && enrolled) || (activeTab === "completed" && progress.percent === 100) || (activeTab === "saved" && saved);
        var categoryMatch = category.value === "All" || item.category === category.value;
        var haystack = (window.CBLang ? CBLang.searchText([item.title, item.description, item.category, item.level].concat(item.skills)) : [item.title, item.description, item.category, item.level].concat(item.skills).join(" ")).toLowerCase();
        return tabMatch && categoryMatch && (!query || haystack.indexOf(query) !== -1);
      });
      items.sort(function (a, b) {
        if (sort.value === "title") return (window.CBLang ? CBLang.t(a.title) : a.title).localeCompare(window.CBLang ? CBLang.t(b.title) : b.title, window.CBLang ? CBLang.locale() : "en");
        if (sort.value === "duration") return a.hours - b.hours;
        if (sort.value === "progress") return CBData.getProgress(b.id, state).percent - CBData.getProgress(a.id, state).percent;
        return Number(state.enrolled.indexOf(b.id) !== -1) - Number(state.enrolled.indexOf(a.id) !== -1) || Number(b.featured) - Number(a.featured);
      });
      document.getElementById("courses-result-count").textContent = items.length + (items.length === 1 ? " course" : " courses");
      grid.setAttribute("aria-labelledby", "course-tab-" + activeTab);
      tabs.querySelectorAll("[data-course-tab]").forEach(function (button) {
        var active = button.dataset.courseTab === activeTab;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
        button.tabIndex = active ? 0 : -1;
      });
      if (!items.length) {
        var messages = {
          all: ["No courses match", "Try another search term or category.", " Clear filters"],
          my: ["Your learning list is ready for a first course", "Enrol in any path—your faculty does not limit your choices.", "Explore paths"],
          completed: ["No completed courses yet", "Complete every lesson in a path to see its completion indicator here.", "Continue learning"],
          saved: ["No saved courses", "Use the bookmark on any career path to build a shortlist.", "Browse paths"]
        };
        var message = messages[activeTab];
        grid.innerHTML = CB.emptyState(message[0], message[1], activeTab === "all" ? '<button class="btn btn-primary" id="reset-course-filters">' + message[2] + '</button>' : '<a class="btn btn-primary" href="' + CB.url("paths.html") + '">' + message[2] + '</a>', "book");
        var reset = document.getElementById("reset-course-filters");
        if (reset) reset.addEventListener("click", function () { search.value = ""; category.value = "All"; sort.value = "recommended"; render(); });
      } else {
        grid.innerHTML = items.map(function (item) { return CB.courseCard(CBData.getCourse(item.id), state); }).join("");
      }
    }
    search.addEventListener("input", CB.debounce(render, 120));
    category.addEventListener("change", render);
    sort.addEventListener("change", render);
    tabs.addEventListener("click", function (event) {
      var button = event.target.closest("[data-course-tab]");
      if (!button) return;
      activeTab = button.dataset.courseTab;
      render();
    });
    tabs.addEventListener("keydown", function (event) {
      if (["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(event.key) === -1) return;
      var buttons = Array.from(tabs.querySelectorAll("[data-course-tab]"));
      var index = buttons.indexOf(document.activeElement);
      if (index < 0) return;
      event.preventDefault();
      var forwardKey = document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      var next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (index + (event.key === forwardKey ? 1 : -1) + buttons.length) % buttons.length;
      activeTab = buttons[next].dataset.courseTab;
      render();
      buttons[next].focus();
    });
    document.addEventListener("cb:catalog", render);
    render();
  }
  document.addEventListener("DOMContentLoaded", initialize);
}());
