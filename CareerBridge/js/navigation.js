/* Shared public, authentication and application navigation. */
(function () {
  "use strict";

  function brand(linkClass) {
    return '<a class="brand ' + (linkClass || "") + '" href="' + CB.url("index.html") + '" aria-label="CareerBridge home"><img src="' + CB.asset("images/careerbridge-mark.svg") + '" alt="" width="38" height="38"><span>Career<span>Bridge</span></span></a>';
  }
  function themeButton() {
    var dark = CBTheme.get() === "dark";
    return '<button class="btn btn-icon btn-ghost" data-action="toggle-theme" aria-label="Switch to ' + (dark ? "light" : "dark") + ' theme" title="Switch to ' + (dark ? "light" : "dark") + ' theme"><span data-theme-icon>' + CB.icon(dark ? "sun" : "moon") + '</span></button>';
  }
  function languageButton() {
    var arabic = window.CBLang && CBLang.get() === "ar";
    var target = arabic ? "en" : "ar";
    var label = arabic ? "English" : "العربية";
    var accessibleLabel = arabic ? "Switch to English" : "Switch to Arabic";
    if (window.CBLang) accessibleLabel = CBLang.t(accessibleLabel);
    return '<button type="button" class="btn btn-sm btn-secondary language-toggle" data-action="toggle-language" data-language-target="' + target + '" aria-label="' + CB.escapeHTML(accessibleLabel) + '" title="' + CB.escapeHTML(accessibleLabel) + '">' + CB.icon("languages", "icon-sm") + '<span data-language-label data-i18n-ignore lang="' + (arabic ? "en" : "ar") + '" dir="' + (arabic ? "ltr" : "rtl") + '">' + label + '</span></button>';
  }
  function publicHeader(page) {
    var links = [
      { page: "paths", label: "Career paths", href: CB.url("paths.html") },
      { page: "courses", label: "Courses", href: CB.url("courses.html") },
      { page: "how", label: "How it works", href: CB.url("index.html#how-it-works") },
      { page: "advantages", label: "Why CareerBridge", href: CB.url("index.html#advantages") }
    ];
    return '<header class="public-header"><div class="container navbar">' + brand() +
      '<nav class="nav-links" aria-label="Main navigation">' + links.map(function (link) {
        return '<a href="' + link.href + '" class="' + (page === link.page ? "active" : "") + '" ' + (page === link.page ? 'aria-current="page"' : "") + '>' + link.label + '</a>';
      }).join("") + '</nav><div class="nav-actions">' + languageButton() + themeButton() +
      '<a class="btn btn-ghost" href="' + CB.url("login.html") + '">Log in</a><a class="btn btn-primary" href="' + CB.url("register.html") + '">Get started ' + CB.icon("arrow-up-right", "icon-sm") + '</a>' +
      '<button class="btn btn-icon btn-ghost mobile-toggle" data-action="toggle-mobile" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open navigation">' + CB.icon("menu") + '</button></div></div>' +
      '<nav class="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">' + links.map(function (link) { return '<a href="' + link.href + '">' + link.label + '</a>'; }).join("") +
      '<a href="' + CB.url("login.html") + '">Log in</a><div class="button-row"><a class="btn btn-primary" href="' + CB.url("register.html") + '">Create free demo account</a><a class="btn btn-secondary" href="' + CB.url("placement-test.html") + '">Try a placement test</a></div></nav></header>';
  }
  function publicFooter() {
    var year = new Date().getFullYear();
    return '<footer class="public-footer"><div class="container"><div class="footer-grid"><div class="footer-about">' + brand() + '<p>Explore beyond your faculty, build practical skills and turn your learning into truthful career evidence.</p><span class="badge badge-blue">' + CB.icon("info", "icon-sm") + ' Static frontend demonstration</span></div>' +
      '<div class="footer-column"><h3>Platform</h3><a href="' + CB.url("paths.html") + '">Career paths</a><a href="' + CB.url("courses.html") + '">Course catalogue</a><a href="' + CB.url("placement-test.html") + '">Placement tests</a><a href="' + CB.url("dashboard.html") + '">Student dashboard</a></div>' +
      '<div class="footer-column"><h3>Your journey</h3><a href="' + CB.url("register.html") + '">Create an account</a><a href="' + CB.url("onboarding.html") + '">Onboarding</a><a href="' + CB.url("portfolio.html") + '">Portfolio</a><a href="' + CB.url("cv-builder.html") + '">CV builder</a></div>' +
      '<div class="footer-column"><h3>Resources</h3><a href="' + CB.url("index.html#how-it-works") + '">How it works</a><a href="' + CB.url("index.html#faq") + '">Common questions</a><a href="' + CB.root + 'README.md">README & demo limits</a><a href="' + CB.url("admin.html") + '">Admin demo</a></div></div>' +
      '<div class="footer-bottom"><span>© ' + year + ' CareerBridge. Educational demo project.</span><span class="demo-disclaimer">' + CB.icon("shield", "icon-sm") + ' No real authentication, employment promise or multi-user sync.</span></div></div></footer>';
  }
  function appHeader(page, title) {
    var state = CBStore.getState();
    var user = state.user;
    var links = [
      { id: "dashboard", label: "Overview", icon: "grid", href: CB.url("dashboard.html") },
      { id: "paths", label: "Career paths", icon: "map", href: CB.url("paths.html") },
      { id: "courses", label: "My courses", icon: "book", href: CB.url("courses.html"), count: state.enrolled.length },
      { id: "placement-test", label: "Skill assessment", icon: "target", href: CB.url("placement-test.html") },
      { id: "portfolio", label: "My portfolio", icon: "folder", href: CB.url("portfolio.html") },
      { id: "cv-builder", label: "CV builder", icon: "file-text", href: CB.url("cv-builder.html") },
      { id: "profile", label: "Profile & settings", icon: "settings", href: CB.url("profile.html") }
    ];
    var active = page === "path-details" ? "paths" : page === "lesson" || page === "results" ? "courses" : page;
    return '<aside class="app-sidebar" id="app-sidebar" aria-label="Dashboard sidebar">' + brand() +
      '<div class="sidebar-label">Learning workspace</div><nav class="sidebar-nav">' + links.map(function (link) {
        return '<a class="sidebar-link ' + (active === link.id ? "active" : "") + '" href="' + link.href + '" ' + (active === link.id ? 'aria-current="page"' : "") + '>' + CB.icon(link.icon) + '<span>' + link.label + '</span>' + (link.count != null ? '<span class="nav-count">' + link.count + '</span>' : "") + '</a>';
      }).join("") + '</nav><div class="sidebar-spacer"></div>' +
      '<div class="sidebar-demo-card"><strong>Explore demo roles</strong><p>Local interfaces only—not secure permissions.</p><a href="' + CB.url("admin.html") + '">Admin dashboard →</a><br><a href="' + CB.url("instructor.html") + '">Instructor workspace →</a></div>' +
      '<a class="sidebar-user" href="' + CB.url("profile.html") + '"><span class="avatar avatar-blue" data-user-initials dir="ltr">' + CB.escapeHTML(CB.initials(user.name)) + '</span><div><strong data-user-name dir="auto">' + CB.escapeHTML(user.name) + '</strong><small data-user-faculty dir="auto">' + CB.escapeHTML(user.faculty) + '</small></div>' + CB.icon("chevron-right") + '</a></aside>' +
      '<div class="app-overlay" data-action="close-sidebar" aria-hidden="true"></div><header class="app-topbar"><button class="btn btn-icon btn-ghost app-mobile-brand" data-action="toggle-sidebar" aria-label="Open sidebar" aria-expanded="false">' + CB.icon("menu") + '</button>' +
      '<div class="app-topbar-title"><strong>' + CB.escapeHTML(title || "CareerBridge") + '</strong><small>Static demo · Data stays in this browser</small></div><div class="app-topbar-actions">' +
      '<button class="app-search" data-action="open-search" aria-label="Search CareerBridge">' + CB.icon("search") + '<span>Search anything…</span><kbd>⌘ K</kbd></button>' + themeButton() + languageButton() +
      '<button class="btn btn-icon btn-ghost notification-trigger" data-action="toggle-notifications" aria-label="Open notifications" aria-expanded="false">' + CB.icon("bell") + '</button>' +
      '<div class="dropdown"><button class="btn btn-icon btn-ghost" data-dropdown-trigger aria-label="Open account menu" aria-expanded="false"><span class="avatar avatar-sm avatar-blue" data-user-initials dir="ltr">' + CB.escapeHTML(CB.initials(user.name)) + '</span></button><div class="dropdown-menu"><div class="dropdown-header"><strong data-user-name dir="auto">' + CB.escapeHTML(user.name) + '</strong><small data-user-email dir="ltr">' + CB.escapeHTML(user.email) + '</small></div><a href="' + CB.url("profile.html") + '">' + CB.icon("user") + 'Profile & settings</a><a href="' + CB.url("portfolio.html") + '">' + CB.icon("folder") + 'My portfolio</a><div class="dropdown-divider"></div><button data-action="logout">' + CB.icon("logout") + 'Log out of demo</button></div></div>' +
      '</div></header>';
  }
  function authHeader() {
    return '<header class="auth-topbar">' + brand() + '<div class="button-row">' + languageButton() + themeButton() + '<a class="btn btn-sm btn-secondary" href="' + CB.url("index.html") + '">' + CB.icon("arrow-left", "icon-sm") + '<span>Back to home</span></a></div></header>';
  }
  function onboardingHeader() {
    return '<header class="onboarding-header"><div class="container">' + brand() + '<div class="button-row">' + languageButton() + themeButton() + '<a class="btn btn-sm btn-ghost" href="' + CB.url("index.html") + '">Save & exit</a></div></div></header>';
  }

  function syncThemeButtons() {
    var dark = CBTheme.get() === "dark";
    document.querySelectorAll("[data-action='toggle-theme']").forEach(function (button) {
      var label = "Switch to " + (dark ? "light" : "dark") + " theme";
      button.setAttribute("aria-label", label);
      button.title = label;
      var holder = button.querySelector("[data-theme-icon]");
      if (holder) holder.innerHTML = CB.icon(dark ? "sun" : "moon");
    });
  }
  function syncUser() {
    var user = CBStore.getState().user;
    document.querySelectorAll("[data-user-name]").forEach(function (element) { element.textContent = user.name; element.dir = "auto"; });
    document.querySelectorAll("[data-user-email]").forEach(function (element) { element.textContent = user.email; element.dir = "ltr"; });
    document.querySelectorAll("[data-user-faculty]").forEach(function (element) {
      element.textContent = user.faculty || (window.CBLang ? CBLang.t("Faculty not set") : "Faculty not set");
      element.dir = user.faculty ? "auto" : (window.CBLang ? CBLang.direction() : "ltr");
      if (user.userContent && user.faculty) element.setAttribute("data-i18n-ignore", ""); else element.removeAttribute("data-i18n-ignore");
    });
    document.querySelectorAll("[data-user-speciality]").forEach(function (element) {
      element.textContent = user.speciality || (window.CBLang ? CBLang.t("Speciality not set") : "Speciality not set");
      element.dir = user.speciality ? "auto" : (window.CBLang ? CBLang.direction() : "ltr");
      if (user.userContent && user.speciality) element.setAttribute("data-i18n-ignore", ""); else element.removeAttribute("data-i18n-ignore");
    });
    document.querySelectorAll("[data-user-initials]").forEach(function (element) { element.textContent = CB.initials(user.name); element.dir = "ltr"; });
  }
  function syncNotificationDot() {
    var unread = CBStore.getState().notifications.some(function (item) { return !item.read; });
    document.querySelectorAll(".notification-trigger").forEach(function (button) { button.classList.toggle("has-unread", unread); });
  }
  function closeDropdowns(except) {
    document.querySelectorAll(".dropdown.open").forEach(function (dropdown) {
      if (dropdown === except) return;
      dropdown.classList.remove("open");
      var trigger = dropdown.querySelector("[data-dropdown-trigger]");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    });
  }
  function closeNotifications() {
    var panel = document.querySelector(".notification-panel");
    if (panel) panel.remove();
    document.querySelectorAll("[data-action='toggle-notifications']").forEach(function (button) { button.setAttribute("aria-expanded", "false"); });
  }
  function notificationPanel() {
    closeNotifications();
    var notifications = CBStore.getState().notifications;
    var panel = document.createElement("section");
    panel.className = "notification-panel";
    panel.setAttribute("aria-label", "Notifications");
    panel.innerHTML = '<div class="notification-head"><h2>Notifications</h2><button class="btn-link small" data-action="mark-notifications-read">Mark all read</button></div><div class="notification-list">' +
      (notifications.length ? notifications.map(function (item) {
        return '<button class="notification-item ' + (item.read ? "" : "unread") + '" data-notification-id="' + CB.escapeHTML(item.id) + '"><span class="list-row-icon">' + CB.icon(item.icon || "bell", "icon-sm") + '</span><span><strong>' + CB.escapeHTML(item.title) + '</strong><small>' + CB.escapeHTML(item.text) + '</small><small>' + CB.relativeDate(item.date) + '</small></span></button>';
      }).join("") : CB.emptyState("You’re all caught up", "New demo activity will appear here.", "", "check-circle")) + '</div>';
    document.body.appendChild(panel);
    document.querySelectorAll("[data-action='toggle-notifications']").forEach(function (button) { button.setAttribute("aria-expanded", "true"); });
    var firstItem = panel.querySelector(".notification-item") || panel.querySelector("button");
    if (firstItem) firstItem.focus({ preventScroll: true });
  }

  function openSearch() {
    if (document.querySelector(".modal-backdrop")) return;
    var pages = [
      { title: "Student dashboard", subtitle: "Progress and next actions", icon: "grid", href: CB.url("dashboard.html") },
      { title: "Career paths", subtitle: "Explore all ten pathways", icon: "map", href: CB.url("paths.html") },
      { title: "Course catalogue", subtitle: "Browse guided learning", icon: "book", href: CB.url("courses.html") },
      { title: "Placement test", subtitle: "Four skill assessments", icon: "target", href: CB.url("placement-test.html") },
      { title: "My portfolio", subtitle: "Projects, skills and evidence", icon: "folder", href: CB.url("portfolio.html") },
      { title: "CV builder", subtitle: "Edit, preview and print", icon: "file-text", href: CB.url("cv-builder.html") },
      { title: "Profile & settings", subtitle: "Personal data and preferences", icon: "settings", href: CB.url("profile.html") },
      { title: "Admin demo", subtitle: "Local management interface", icon: "shield", href: CB.url("admin.html") },
      { title: "Instructor demo", subtitle: "Progress and feedback", icon: "presentation", href: CB.url("instructor.html") }
    ].concat(CBData.paths.map(function (item) { return { title: item.title, subtitle: item.category + " · " + item.level + " path", keywords: [item.description].concat(item.skills), icon: item.icon, href: CB.url("path-details.html?id=" + item.id) }; }));
    function resultHTML(items) {
      return items.length ? items.slice(0, 8).map(function (item) {
        return '<a class="command-result" href="' + item.href + '"><span class="list-row-icon">' + CB.icon(item.icon, "icon-sm") + '</span><span><strong>' + CB.escapeHTML(item.title) + '</strong><small>' + CB.escapeHTML(item.subtitle) + '</small></span>' + CB.icon("arrow-up-right", "icon-sm") + '</a>';
      }).join("") : CB.emptyState("No matches", "Try a path name such as “design” or a page such as “portfolio”.", "", "search");
    }
    CB.modal({
      title: "Search CareerBridge", subtitle: "Jump to a page or explore a learning path", size: "modal-lg",
      body: '<div class="search-box mb-3">' + CB.icon("search") + '<input class="input" id="command-search-input" type="search" placeholder="Search pages and career paths…" autocomplete="off" aria-label="Search pages and career paths"></div><div class="command-results" id="command-results">' + resultHTML(pages) + '</div>',
      onOpen: function (element) {
        var input = element.querySelector("#command-search-input");
        var results = element.querySelector("#command-results");
        input.addEventListener("input", CB.debounce(function () {
          var query = input.value.trim().toLowerCase();
          var filtered = pages.filter(function (item) {
            var haystack = window.CBLang ? CBLang.searchText([item.title, item.subtitle].concat(item.keywords || [])) : [item.title, item.subtitle].concat(item.keywords || []).join(" ");
            return haystack.toLowerCase().indexOf(query) !== -1;
          });
          results.innerHTML = resultHTML(filtered);
        }, 100));
        input.addEventListener("keydown", function (event) {
          if (event.key === "Enter") {
            var first = results.querySelector("a");
            if (first) { event.preventDefault(); window.location.href = first.href; }
          }
        });
      }
    });
  }

  function initialize() {
    var body = document.body;
    var layout = body.dataset.layout || "public";
    var page = body.dataset.page || "";
    var header = document.getElementById("app-header");
    var footer = document.getElementById("app-footer");
    var titles = { dashboard: "Student dashboard", paths: "Career paths", "path-details": "Path details", courses: "Course catalogue", lesson: "Learning workspace", "placement-test": "Skill assessment", results: "Assessment results", portfolio: "My portfolio", "cv-builder": "CV builder", profile: "Profile & settings", admin: "Admin demonstration", instructor: "Instructor demonstration" };
    if (header) {
      if (layout === "app") header.innerHTML = appHeader(page, body.dataset.title || titles[page]);
      else if (layout === "auth") header.innerHTML = authHeader();
      else if (layout === "onboarding") header.innerHTML = onboardingHeader();
      else header.innerHTML = publicHeader(page);
    }
    if (footer && layout === "public") footer.innerHTML = publicFooter();
    if (!document.querySelector(".skip-link")) {
      body.insertAdjacentHTML("afterbegin", '<a class="skip-link" href="#main-content">Skip to main content</a>');
    }
    CB.hydrateIcons(document);
    syncThemeButtons();
    syncUser();
    syncNotificationDot();

    var publicHeaderElement = document.querySelector(".public-header");
    if (publicHeaderElement) {
      var onScroll = function () { publicHeaderElement.classList.toggle("scrolled", window.scrollY > 8); };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-dropdown-trigger]");
    if (trigger) {
      event.preventDefault();
      var dropdown = trigger.closest(".dropdown");
      var willOpen = !dropdown.classList.contains("open");
      closeDropdowns(dropdown);
      closeNotifications();
      dropdown.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
      return;
    }
    if (!event.target.closest(".dropdown")) closeDropdowns();
    if (!event.target.closest(".notification-panel") && !event.target.closest("[data-action='toggle-notifications']")) closeNotifications();

    var actionElement = event.target.closest("[data-action]");
    if (!actionElement) {
      var notification = event.target.closest("[data-notification-id]");
      if (notification) {
        var id = notification.dataset.notificationId;
        var item = CBStore.getState().notifications.find(function (entry) { return entry.id === id; });
        CBStore.update(function (state) {
          var target = state.notifications.find(function (entry) { return entry.id === id; });
          if (target) target.read = true;
        });
        syncNotificationDot();
        if (item && item.link) window.location.href = CB.url(item.link);
      }
      return;
    }
    var action = actionElement.dataset.action;
    if (action === "toggle-language" && window.CBLang) {
      var nextLanguage = CBLang.get() === "ar" ? "en" : "ar";
      CBLang.set(nextLanguage);
      try { sessionStorage.setItem(CBLang.focusKey, "true"); } catch (error) { /* Focus restoration is optional. */ }
      window.location.reload();
      return;
    }
    if (action === "toggle-theme") { CBTheme.toggle(); syncThemeButtons(); }
    if (action === "toggle-mobile") {
      var menu = document.getElementById("mobile-menu");
      var open = menu.classList.toggle("open");
      actionElement.setAttribute("aria-expanded", String(open));
      actionElement.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      actionElement.innerHTML = CB.icon(open ? "x" : "menu");
    }
    if (action === "toggle-sidebar") {
      var sidebarOpen = document.body.classList.toggle("sidebar-open");
      actionElement.setAttribute("aria-expanded", String(sidebarOpen));
      if (sidebarOpen) {
        var firstLink = document.querySelector(".app-sidebar a");
        if (firstLink) firstLink.focus();
      }
    }
    if (action === "close-sidebar") {
      document.body.classList.remove("sidebar-open");
      document.querySelectorAll("[data-action='toggle-sidebar']").forEach(function (button) { button.setAttribute("aria-expanded", "false"); });
    }
    if (action === "open-search") { closeNotifications(); openSearch(); }
    if (action === "toggle-notifications") {
      var exists = document.querySelector(".notification-panel");
      closeDropdowns();
      if (exists) closeNotifications(); else notificationPanel();
    }
    if (action === "mark-notifications-read") {
      CBStore.update(function (state) { state.notifications.forEach(function (item) { item.read = true; }); });
      syncNotificationDot();
      notificationPanel();
      CB.toast("Notifications updated", "All demo notifications are marked as read.");
    }
    if (action === "logout") {
      CB.confirm({ title: "Log out of the demo?", message: "Your local learning data will remain in this browser. No real account session exists.", confirmLabel: "Log out", onConfirm: function () {
        CBStore.clearSession();
        window.location.href = CB.url("index.html");
      } });
    }
  });

  document.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    }
    if (event.key === "Escape") {
      var openDropdown = document.querySelector(".dropdown.open");
      var restoreDropdownFocus = openDropdown && openDropdown.contains(document.activeElement);
      closeDropdowns();
      if (restoreDropdownFocus) openDropdown.querySelector("[data-dropdown-trigger]").focus();

      var notifications = document.querySelector(".notification-panel");
      var restoreNotificationFocus = notifications && notifications.contains(document.activeElement);
      closeNotifications();
      if (restoreNotificationFocus) {
        var notificationTrigger = document.querySelector("[data-action='toggle-notifications']");
        if (notificationTrigger) notificationTrigger.focus();
      }

      var sidebar = document.getElementById("app-sidebar");
      var restoreSidebarFocus = document.body.classList.contains("sidebar-open") && sidebar && sidebar.contains(document.activeElement);
      document.body.classList.remove("sidebar-open");
      document.querySelectorAll("[data-action='toggle-sidebar']").forEach(function (button) { button.setAttribute("aria-expanded", "false"); });
      if (restoreSidebarFocus) {
        var sidebarTrigger = document.querySelector("[data-action='toggle-sidebar']");
        if (sidebarTrigger) sidebarTrigger.focus();
      }

      var menu = document.getElementById("mobile-menu");
      if (menu) {
        var restoreMobileFocus = menu.classList.contains("open") && menu.contains(document.activeElement);
        menu.classList.remove("open");
        var mobileTrigger = document.querySelector("[data-action='toggle-mobile']");
        if (mobileTrigger) {
          mobileTrigger.setAttribute("aria-expanded", "false");
          mobileTrigger.setAttribute("aria-label", "Open navigation");
          mobileTrigger.innerHTML = CB.icon("menu");
        }
        if (restoreMobileFocus && mobileTrigger) mobileTrigger.focus();
      }
    }
  });
  document.addEventListener("cb:theme", syncThemeButtons);
  document.addEventListener("cb:state", function () { syncUser(); syncNotificationDot(); });
  document.addEventListener("DOMContentLoaded", initialize);
}());
