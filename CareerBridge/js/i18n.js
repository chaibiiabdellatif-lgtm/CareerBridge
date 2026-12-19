/* Apply the saved/browser language before paint. Translation data loads separately. */
(function () {
  "use strict";
  var KEY = "careerbridge.language";
  var FOCUS_KEY = "careerbridge.language.focus";
  var current = "en";
  var messages = {};
  var patterns = [];
  var saved = null;

  try { saved = localStorage.getItem(KEY); } catch (error) { /* Local files may restrict storage. */ }
  if (saved === "ar" || saved === "en") {
    current = saved;
  } else {
    var locales = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    current = locales.some(function (locale) { return /^ar(?:-|$)/i.test(locale); }) ? "ar" : "en";
    try { localStorage.setItem(KEY, current); } catch (error) { /* Detection still works for this page. */ }
  }

  function normalize(value) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").replace(/\s+([.,!?;:])/g, "$1").trim();
  }
  function interpolate(template, variables) {
    if (!variables) return template;
    return String(template).replace(/\{(\w+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(variables, key) ? String(variables[key]) : match;
    });
  }
  function translate(value, variables) {
    var source = String(value == null ? "" : value);
    if (!source) return source;
    if (current !== "ar") return interpolate(source, variables);
    var key = normalize(source);
    if (!key) return source;
    var leading = (source.match(/^\s*/) || [""])[0];
    var trailing = (source.match(/\s*$/) || [""])[0];
    var translated = Object.prototype.hasOwnProperty.call(messages, key) ? messages[key] : null;
    if (translated == null && /[.!?]$/.test(key)) {
      var baseKey = key.slice(0, -1);
      if (Object.prototype.hasOwnProperty.call(messages, baseKey)) {
        translated = messages[baseKey];
        if (!/[.!?]$/.test(translated)) translated += key.slice(-1);
      }
    }
    if (translated == null) {
      for (var index = 0; index < patterns.length; index += 1) {
        var pattern = patterns[index];
        var match = key.match(pattern.regex);
        if (match) {
          var candidate = typeof pattern.translate === "function" ? pattern.translate(match, key) : pattern.translate;
          if (candidate != null) { translated = candidate; break; }
        }
      }
    }
    if (translated == null) return source;
    return leading + interpolate(translated, variables) + trailing;
  }
  function apply() {
    var root = document.documentElement;
    root.lang = current === "ar" ? "ar" : "en";
    root.dir = current === "ar" ? "rtl" : "ltr";
    root.dataset.language = current;
    root.classList.toggle("cb-i18n-loading", current === "ar");
  }
  function searchText(value) {
    if (Array.isArray(value)) return value.map(searchText).join(" ");
    var source = String(value == null ? "" : value);
    if (current !== "ar" || !source) return source;
    var translated = translate(source);
    return translated === source ? source : source + " " + translated;
  }

  apply();
  /* Fail safe: content must never remain hidden because a translation script failed. */
  if (current === "ar") setTimeout(function () { document.documentElement.classList.remove("cb-i18n-loading"); }, 2500);

  window.CBLang = {
    key: KEY,
    focusKey: FOCUS_KEY,
    get: function () { return current; },
    locale: function () { return current === "ar" ? "ar-DZ" : "en"; },
    direction: function () { return current === "ar" ? "rtl" : "ltr"; },
    t: translate,
    searchText: searchText,
    normalize: normalize,
    add: function (extraMessages, extraPatterns) {
      Object.keys(extraMessages || {}).forEach(function (key) { messages[normalize(key)] = extraMessages[key]; });
      patterns = patterns.concat(extraPatterns || []);
    },
    set: function (next) {
      current = next === "ar" ? "ar" : "en";
      apply();
      try { localStorage.setItem(KEY, current); } catch (error) { /* no-op */ }
      document.dispatchEvent(new CustomEvent("cb:language", { detail: { language: current, direction: current === "ar" ? "rtl" : "ltr" } }));
      return current;
    }
  };
}());
