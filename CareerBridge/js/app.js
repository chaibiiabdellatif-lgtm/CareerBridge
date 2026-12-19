/* Shared utilities, inline SVG icons, cards, modals and catalogue actions. */
(function () {
  "use strict";

  var paths = {
    "arrow-right": '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    "arrow-left": '<path d="M19 12H5m6 6-6-6 6-6"/>',
    "arrow-up-right": '<path d="M7 17 17 7M7 7h10v10"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    "moon": '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>',
    "menu": '<path d="M4 6h16M4 12h16M4 18h16"/>',
    "x": '<path d="m6 6 12 12M18 6 6 18"/>',
    "search": '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    "bell": '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    "user": '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    "grid": '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    "map": '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15m6-12v15"/>',
    "book": '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    "clipboard": '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2M9 10h6m-6 4h6m-6 4h3"/>',
    "briefcase": '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3m-13 5h18M10 12v2h4v-2"/>',
    "file": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8m-8 4h6"/>',
    "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8m-8 4h8m-8-8h2"/>',
    "settings": '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 8.94 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.57 15 1.7 1.7 0 0 0 3 14H3v-4h.08A1.7 1.7 0 0 0 4.6 8.94a1.7 1.7 0 0 0-.34-1.88L4.2 7l2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.57 1.7 1.7 0 0 0 10 3V3h4v.08A1.7 1.7 0 0 0 15.06 4.6a1.7 1.7 0 0 0 1.88-.34L17 4.2 19.8 7l-.06.06a1.7 1.7 0 0 0-.34 1.88A1.7 1.7 0 0 0 21 10h.08v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
    "logout": '<path d="M10 17l5-5-5-5m5 5H3m10-9V2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-6v-2"/>',
    "shield": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    "presentation": '<path d="M3 3h18v13H3zM12 16v5m-5 0 5-5 5 5M7 12l3-3 3 2 4-5"/>',
    "check": '<path d="m5 12 4 4L19 6"/>',
    "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    "check-square": '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/>',
    "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    "calendar": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    "star": '<path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z"/>',
    "bookmark": '<path d="M6 3h12v19l-6-4-6 4V3Z"/>',
    "play": '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4V8Z"/>',
    "code": '<path d="m8 9-4 3 4 3m8-6 4 3-4 3m-3-9-2 12"/>',
    "database": '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
    "megaphone": '<path d="m3 11 15-6v14L3 13v-2Z"/><path d="M11.6 16.2 13 21H7l-1.7-6M21 9v6"/>',
    "languages": '<path d="M4 5h10M9 3v2m-3 2c0 4-2 7-5 9m2-4c2 3 5 5 8 6m2-13 7 16m-5-5h6"/>',
    "pen-tool": '<path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18m-2-2 2-2m-8.5 8.5L2 22l1.5-4.5L6 15l3 3-3 3Z"/>',
    "folder": '<path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z"/>',
    "heart": '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    "headset": '<path d="M4 14v-2a8 8 0 0 1 16 0v2M18 19c0 1.1-.9 2-2 2h-3"/><rect x="3" y="13" width="4" height="6" rx="2"/><rect x="17" y="13" width="4" height="6" rx="2"/>',
    "chart": '<path d="M4 20V10m6 10V4m6 16v-7m5 7H2"/>',
    "trending-up": '<path d="m3 17 6-6 4 4 8-8m-6 0h6v6"/>',
    "activity": '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    "award": '<circle cx="12" cy="8" r="6"/><path d="m8 13-1 9 5-3 5 3-1-9"/>',
    "sparkles": '<path d="m12 3 1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4L12 3ZM5 15l.8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15Zm14-2 .8 2.2L22 16l-2.2.8L19 19l-.8-2.2L16 16l2.2-.8L19 13Z"/>',
    "target": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    "layers": '<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>',
    "globe": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    "lock": '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2"/>',
    "eye": '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    "eye-off": '<path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 4.2A10.8 10.8 0 0 1 12 4c6.5 0 10 8 10 8a18 18 0 0 1-2 3.1M6.6 6.6C3.5 8.5 2 12 2 12s3.5 8 10 8a9.8 9.8 0 0 0 4.1-.9"/>',
    "plus": '<path d="M12 5v14M5 12h14"/>',
    "edit": '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4L16.5 3.5Z"/>',
    "trash": '<path d="M3 6h18M8 6V3h8v3m3 0-1 15H6L5 6m5 4v7m4-7v7"/>',
    "external": '<path d="M14 3h7v7m0-7-9 9"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    "download": '<path d="M12 3v12m-5-5 5 5 5-5M4 21h16"/>',
    "upload": '<path d="M12 16V4m-5 5 5-5 5 5M4 20h16"/>',
    "printer": '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    "filter": '<path d="M4 5h16l-6 7v6l-4 2v-8L4 5Z"/>',
    "sort": '<path d="M3 6h18M6 12h12m-9 6h6"/>',
    "info": '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
    "alert": '<path d="M10.3 3.7 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 4h.01"/>',
    "alert-circle": '<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/>',
    "refresh": '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6.1 8a7 7 0 0 1 11.5-2.6L20 8M4 16l2.4 2.6A7 7 0 0 0 17.9 16"/>',
    "copy": '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    "link": '<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1.1M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1.1"/>',
    "more": '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    "home": '<path d="m3 11 9-8 9 8"/><path d="M5 10v11h14V10M9 21v-7h6v7"/>',
    "message": '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z"/><path d="M8 9h8m-8 4h5"/>',
    "send": '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
    "graduation": '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3 3 9 3 12 0v-5m4-2v6"/>',
    "building": '<path d="M3 21h18M5 21V4h10v17m0-11h4v11M8 8h4m-4 4h4m-4 4h4"/>',
    "phone": '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
    "map-pin": '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    "save": '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
    "list": '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    "sliders": '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6"/>',
    "archive": '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',
    "user-plus": '<path d="M15 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8" cy="7" r="4"/><path d="M19 8v6m-3-3h6"/>',
    "command": '<path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6Z"/>',
    "circle": '<circle cx="12" cy="12" r="9"/>',
    "loader": '<path d="M21 12a9 9 0 1 1-6.2-8.6"/>',
    "minus": '<path d="M5 12h14"/>'
  };

  var rootPages = ["index.html", "login.html", "register.html", "onboarding.html"];
  var root = document.body ? (document.body.dataset.root || "") : "";
  var modalCount = 0;

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>'"]/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char];
    });
  }
  function icon(name, className) {
    return '<svg class="icon icon-' + escapeHTML(name) + ' ' + escapeHTML(className || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (paths[name] || paths.circle) + '</svg>';
  }
  function hydrateIcons(scope) {
    (scope || document).querySelectorAll("[data-icon]").forEach(function (element) {
      element.innerHTML = icon(element.dataset.icon, element.dataset.iconClass || "");
      element.removeAttribute("data-icon");
    });
  }
  function url(page) {
    if (/^(https?:|mailto:|tel:|#|data:|blob:)/.test(page)) return page;
    var match = String(page).match(/^([^?#]*)(.*)$/);
    var file = match[1];
    var suffix = match[2];
    if (!file) return suffix;
    if (rootPages.indexOf(file) !== -1) return root + file + suffix;
    if (/^(pages|assets|css|js|tests)\//.test(file)) return root + file + suffix;
    return root + "pages/" + file + suffix;
  }
  function asset(file) { return root + "assets/" + file; }
  function param(name, fallback) {
    var value = new URLSearchParams(window.location.search).get(name);
    return value == null || value === "" ? (fallback == null ? "" : fallback) : value;
  }
  function initials(name) {
    return String(name || "CB").trim().split(/\s+/).slice(0, 2).map(function (part) { return part.charAt(0); }).join("").toUpperCase();
  }
  function formatDate(value, options) {
    if (!value) return "—";
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return new Intl.DateTimeFormat(window.CBLang ? CBLang.locale() : "en", options || { month: "short", day: "numeric", year: "numeric" }).format(date);
  }
  function relativeDate(value) {
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) return formatDate(value);
    var days = Math.floor((Date.now() - date.getTime()) / 86400000);
    if (days <= 0) return window.CBLang ? CBLang.t("Today") : "Today";
    if (days === 1) return window.CBLang ? CBLang.t("Yesterday") : "Yesterday";
    if (days < 7) return window.CBLang ? CBLang.t(days + " days ago") : days + " days ago";
    return formatDate(value, { month: "short", day: "numeric" });
  }
  function debounce(fn, wait) {
    var timer;
    return function () {
      var args = arguments, context = this;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(context, args); }, wait || 180);
    };
  }
  function validURL(value) {
    try {
      var parsed = new URL(value);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch (error) { return false; }
  }
  function statusBadge(status) {
    var value = String(status || "Unknown");
    var className = "badge";
    if (/complete|published|active|reviewed|passed/i.test(value)) className += " badge-success";
    else if (/progress|pending|invited|review/i.test(value)) className += " badge-warning";
    else if (/draft|revision|inactive|archived/i.test(value)) className += " badge-danger";
    else className += " badge-blue";
    return '<span class="' + className + ' badge-dot">' + escapeHTML(value) + '</span>';
  }
  function progressRing(percent, label, sublabel) {
    var value = Math.max(0, Math.min(100, Number(percent) || 0));
    var id = "ring-" + (++modalCount);
    return '<div class="progress-ring" style="--ring-value:' + value + '" role="img" aria-label="' + escapeHTML(label || (value + "% complete")) + '">' +
      '<svg viewBox="0 0 116 116" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#22d3ee"/><stop offset=".5" stop-color="#3478f6"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>' +
      '<circle class="ring-track" cx="58" cy="58" r="48"/><circle class="ring-value" cx="58" cy="58" r="48" style="stroke:url(#' + id + ')"/></svg>' +
      '<div class="progress-ring-content"><strong>' + value + '%</strong><span>' + escapeHTML(sublabel || "complete") + '</span></div></div>';
  }
  function pathCard(item, state, options) {
    options = options || {};
    var progress = CBData.getProgress(item.id, state);
    var enrolled = state.enrolled.indexOf(item.id) !== -1;
    var saved = state.savedPaths.indexOf(item.id) !== -1;
    var detailURL = url("path-details.html?id=" + encodeURIComponent(item.id));
    return '<article class="path-card" style="--path-color:' + escapeHTML(item.color) + '">' +
      '<div class="path-card-top"><div class="path-icon">' + icon(item.icon, "icon-lg") + '</div><div class="cluster">' +
      (options.showSave === false ? "" : '<button class="btn btn-icon btn-sm save-path-button ' + (saved ? "active" : "") + '" data-save-path="' + escapeHTML(item.id) + '" aria-pressed="' + saved + '" aria-label="' + (saved ? "Remove " : "Save ") + escapeHTML(item.title) + '" title="' + (saved ? "Remove saved path" : "Save path") + '">' + icon("bookmark", "icon-sm") + '</button>') +
      '<span class="badge">' + escapeHTML(item.level) + '</span></div></div>' +
      '<div class="cluster mb-2"><span class="badge badge-blue">' + escapeHTML(item.category) + '</span>' + (item.featured ? '<span class="badge badge-purple">Featured</span>' : "") + '</div>' +
      '<h3><a href="' + detailURL + '">' + escapeHTML(item.title) + '</a></h3><p>' + escapeHTML(item.description) + '</p>' +
      '<div class="meta"><span>' + icon("clock") + escapeHTML(item.duration) + '</span><span>' + icon("book") + CBData.getCourse(item.id).lessons.length + ' lessons</span><span class="rating">' + icon("star") + item.rating + '</span></div>' +
      (options.showProgress && enrolled ? '<div class="path-progress"><div class="progress-label"><span>' + progress.status + '</span><strong>' + progress.percent + '%</strong></div><div class="progress"><i style="width:' + progress.percent + '%"></i></div></div>' : "") +
      '<div class="path-card-footer"><a class="btn-link" href="' + detailURL + '">View path ' + icon("arrow-right", "icon-sm") + '</a>' +
      (options.showEnroll ? '<button class="btn btn-sm ' + (enrolled ? "btn-secondary" : "btn-primary") + '" data-enroll="' + escapeHTML(item.id) + '"><span class="enroll-label">' + (enrolled ? "Continue" : "Enrol") + '</span>' + icon(enrolled ? "play" : "plus", "icon-sm") + '</button>' : "") +
      '</div></article>';
  }
  function courseCard(item, state) {
    var progress = CBData.getProgress(item.id, state);
    var enrolled = state.enrolled.indexOf(item.id) !== -1;
    var next = progress.next;
    var lessonURL = next ? url("lesson.html?path=" + encodeURIComponent(item.id) + "&lesson=" + encodeURIComponent(next.id)) : url("path-details.html?id=" + encodeURIComponent(item.id));
    return '<article class="course-card" style="--path-color:' + escapeHTML(item.color) + '"><div class="course-card-banner"><div class="path-icon">' + icon(item.icon, "icon-lg") + '</div>' + statusBadge(progress.status) + '</div>' +
      '<div class="course-card-body"><div class="cluster mb-2"><span class="badge">' + escapeHTML(item.category) + '</span><span class="badge">' + escapeHTML(item.level) + '</span></div><h3>' + escapeHTML(item.title) + '</h3><p>' + escapeHTML(item.description) + '</p>' +
      '<div class="meta mb-2"><span>' + icon("layers") + item.modules.length + ' modules</span><span>' + icon("clock") + item.hours + ' hours</span></div>' +
      '<div class="progress-label"><span>' + progress.completed + ' of ' + progress.total + ' lessons</span><strong>' + progress.percent + '%</strong></div><div class="progress"><i style="width:' + progress.percent + '%"></i></div>' +
      '<div class="course-card-footer"><a class="btn btn-sm btn-secondary" href="' + url("path-details.html?id=" + item.id) + '">Details</a>' +
      (enrolled ? '<a class="btn btn-sm btn-primary" href="' + lessonURL + '">' + (progress.percent === 100 ? "Review" : "Continue") + icon("arrow-right", "icon-sm") + '</a>' : '<button class="btn btn-sm btn-primary" data-enroll="' + item.id + '"><span class="enroll-label">Enrol</span>' + icon("plus", "icon-sm") + '</button>') +
      '</div></div></article>';
  }
  function emptyState(title, text, actionHTML, iconName) {
    return '<div class="empty-state"><div class="empty-state-icon">' + icon(iconName || "search", "icon-xl") + '</div><h3>' + escapeHTML(title) + '</h3><p>' + escapeHTML(text) + '</p>' + (actionHTML || "") + '</div>';
  }

  function toast(title, message, type) {
    var region = document.querySelector(".toast-region");
    if (!region) {
      region = document.createElement("div");
      region.className = "toast-region";
      region.setAttribute("aria-live", "polite");
      region.setAttribute("aria-atomic", "false");
      document.body.appendChild(region);
    }
    var element = document.createElement("div");
    element.className = "toast" + (type === "error" ? " error" : "");
    element.setAttribute("role", type === "error" ? "alert" : "status");
    element.innerHTML = icon(type === "error" ? "alert-circle" : "check-circle", "icon-lg") + '<div><strong>' + escapeHTML(title) + '</strong>' + (message ? '<small>' + escapeHTML(message) + '</small>' : "") + '</div>';
    region.appendChild(element);
    setTimeout(function () { if (element.parentNode) element.remove(); }, 4200);
  }

  function modal(config) {
    var id = "modal-title-" + (++modalCount);
    var previousFocus = document.activeElement;
    var backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = '<section class="modal ' + escapeHTML(config.size || "") + '" role="dialog" aria-modal="true" aria-labelledby="' + id + '">' +
      '<header class="modal-head"><div><h2 id="' + id + '">' + escapeHTML(config.title || "CareerBridge") + '</h2>' + (config.subtitle ? '<p>' + escapeHTML(config.subtitle) + '</p>' : "") + '</div><button class="btn btn-icon btn-sm btn-ghost" data-modal-close aria-label="Close dialog">' + icon("x") + '</button></header>' +
      '<div class="modal-body">' + (config.body || "") + '</div>' + (config.footer ? '<footer class="modal-footer">' + config.footer + '</footer>' : "") + '</section>';
    document.body.appendChild(backdrop);
    document.body.classList.add("no-scroll");
    var closed = false;
    function close() {
      if (closed) return;
      closed = true;
      backdrop.classList.remove("visible");
      document.body.classList.remove("no-scroll");
      document.removeEventListener("keydown", onKey);
      setTimeout(function () { backdrop.remove(); }, 180);
      if (previousFocus && previousFocus.focus) previousFocus.focus();
      if (config.onClose) config.onClose();
    }
    function onKey(event) {
      if (event.key === "Escape") { event.preventDefault(); close(); }
      if (event.key === "Tab") {
        var focusable = Array.from(backdrop.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]')).filter(function (el) { return el.offsetParent !== null; });
        if (!focusable.length) return;
        var first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    }
    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop || event.target.closest("[data-modal-close]")) close();
    });
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(function () {
      backdrop.classList.add("visible");
      var focusTarget = backdrop.querySelector("[autofocus], input:not([type=hidden]), button:not([data-modal-close]), select, textarea") || backdrop.querySelector("button");
      if (focusTarget) focusTarget.focus();
    });
    if (config.onOpen) config.onOpen(backdrop.querySelector(".modal"), close);
    return { element: backdrop.querySelector(".modal"), close: close };
  }

  function confirm(config) {
    var dialog = modal({
      title: config.title || "Please confirm",
      subtitle: config.subtitle || "",
      body: '<div class="notice ' + (config.danger ? "notice-danger" : "") + '">' + icon(config.danger ? "alert" : "info") + '<div>' + escapeHTML(config.message || "Continue with this action?") + '</div></div>',
      footer: '<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn ' + (config.danger ? "btn-danger" : "btn-primary") + '" data-confirm-action>' + escapeHTML(config.confirmLabel || "Confirm") + '</button>',
      onOpen: function (element, close) {
        element.querySelector("[data-confirm-action]").addEventListener("click", function () { close(); if (config.onConfirm) config.onConfirm(); });
      }
    });
    return dialog;
  }

  function download(filename, content, type) {
    var blob = new Blob([content], { type: type || "application/json;charset=utf-8" });
    var link = document.createElement("a");
    var objectURL = URL.createObjectURL(blob);
    link.href = objectURL;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(objectURL); }, 1000);
  }

  function syncCatalogButtons(id) {
    var state = CBStore.getState();
    document.querySelectorAll("[data-save-path]").forEach(function (button) {
      if (id && button.dataset.savePath !== id) return;
      var saved = state.savedPaths.indexOf(button.dataset.savePath) !== -1;
      button.classList.toggle("active", saved);
      button.setAttribute("aria-pressed", String(saved));
      button.setAttribute("aria-label", (saved ? "Remove saved path " : "Save path ") + button.dataset.savePath);
      button.title = saved ? "Remove saved path" : "Save path";
      var oldIcon = button.querySelector("svg");
      if (oldIcon) oldIcon.outerHTML = icon("bookmark", oldIcon.classList.contains("icon-sm") ? "icon-sm" : "");
      var label = button.querySelector(".save-label");
      if (label) label.textContent = saved ? "Saved" : "Save path";
    });
    document.querySelectorAll("[data-enroll]").forEach(function (button) {
      if (id && button.dataset.enroll !== id) return;
      var enrolled = state.enrolled.indexOf(button.dataset.enroll) !== -1;
      var label = button.querySelector(".enroll-label");
      if (label) label.textContent = enrolled ? "Continue" : "Enrol";
      button.classList.toggle("btn-primary", !enrolled);
      button.classList.toggle("btn-secondary", enrolled);
    });
  }

  document.addEventListener("click", function (event) {
    var saveButton = event.target.closest("[data-save-path]");
    if (saveButton) {
      event.preventDefault();
      var saveId = saveButton.dataset.savePath;
      var item = CBData.getPath(saveId);
      if (!item) return;
      var nowSaved = false;
      CBStore.update(function (state) {
        var index = state.savedPaths.indexOf(saveId);
        if (index === -1) { state.savedPaths.push(saveId); nowSaved = true; }
        else state.savedPaths.splice(index, 1);
      });
      syncCatalogButtons(saveId);
      toast(nowSaved ? "Path saved" : "Path removed", item.title + (nowSaved ? " is in your saved list." : " was removed from saved paths."));
      document.dispatchEvent(new CustomEvent("cb:catalog", { detail: { id: saveId, type: "save" } }));
      return;
    }
    var enrollButton = event.target.closest("[data-enroll]");
    if (enrollButton) {
      event.preventDefault();
      var enrollId = enrollButton.dataset.enroll;
      var enrolledItem = CBData.getPath(enrollId);
      if (!enrolledItem) return;
      var state = CBStore.getState();
      if (state.enrolled.indexOf(enrollId) !== -1) {
        var progress = CBData.getProgress(enrollId, state);
        if (progress.next) window.location.href = url("lesson.html?path=" + encodeURIComponent(enrollId) + "&lesson=" + encodeURIComponent(progress.next.id));
        else window.location.href = url("path-details.html?id=" + encodeURIComponent(enrollId));
        return;
      }
      CBStore.update(function (next) {
        next.enrolled.push(enrollId);
        if (!next.progress[enrollId]) next.progress[enrollId] = { completed: [], current: CBData.getLessons(enrollId)[0].id };
        next.activities.unshift({ id: "activity-" + Date.now(), type: "enrollment", text: "Enrolled in " + enrolledItem.title, detail: "Open to every faculty · Demo enrolment", date: new Date().toISOString() });
      });
      syncCatalogButtons(enrollId);
      toast("You’re enrolled", enrolledItem.title + " was added to your demo dashboard.");
      document.dispatchEvent(new CustomEvent("cb:catalog", { detail: { id: enrollId, type: "enroll" } }));
    }
  });

  window.CB = {
    root: root,
    icon: icon,
    hydrateIcons: hydrateIcons,
    escapeHTML: escapeHTML,
    url: url,
    asset: asset,
    param: param,
    initials: initials,
    formatDate: formatDate,
    relativeDate: relativeDate,
    debounce: debounce,
    validURL: validURL,
    statusBadge: statusBadge,
    progressRing: progressRing,
    pathCard: pathCard,
    courseCard: courseCard,
    emptyState: emptyState,
    toast: toast,
    modal: modal,
    confirm: confirm,
    download: download,
    syncCatalogButtons: syncCatalogButtons
  };
}());
