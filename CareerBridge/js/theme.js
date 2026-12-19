/* Apply the saved theme before paint; no external dependencies. */
(function () {
  "use strict";
  var theme = "light";
  try {
    var saved = localStorage.getItem("careerbridge.theme");
    if (saved === "light" || saved === "dark") theme = saved;
    else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) theme = "dark";
  } catch (error) { /* Storage can be unavailable for local files; light remains usable. */ }
  document.documentElement.dataset.theme = theme;
  window.CBTheme = {
    get: function () { return document.documentElement.dataset.theme || "light"; },
    set: function (next) {
      var value = next === "dark" ? "dark" : "light";
      document.documentElement.dataset.theme = value;
      try { localStorage.setItem("careerbridge.theme", value); } catch (error) { /* no-op */ }
      document.dispatchEvent(new CustomEvent("cb:theme", { detail: { theme: value } }));
    },
    toggle: function () { this.set(this.get() === "dark" ? "light" : "dark"); }
  };
}());
