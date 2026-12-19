/* Simulated authentication, onboarding and profile settings. No password is ever persisted. */
(function () {
  "use strict";
  var DRAFT_KEY = "careerbridge.onboarding.draft";

  function fieldError(input, message) {
    var field = input.closest(".field");
    if (!field) return;
    input.setAttribute("aria-invalid", message ? "true" : "false");
    var error = field.querySelector(".field-error");
    if (error) error.textContent = message || "";
  }
  function validEmail(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); }
  function nameFromEmail(email) {
    var part = email.split("@")[0].replace(/[._-]+/g, " ").trim();
    return part ? part.replace(/\b\w/g, function (letter) { return letter.toUpperCase(); }) : "Demo Student";
  }
  function readDraft() {
    try { return JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null"); } catch (error) { return null; }
  }
  function writeDraft(value) {
    try {
      if (value) sessionStorage.setItem(DRAFT_KEY, JSON.stringify(value));
      else sessionStorage.removeItem(DRAFT_KEY);
    } catch (error) { /* The form still works when session storage is blocked. */ }
  }

  function initPasswordToggles() {
    document.querySelectorAll("[data-password-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        var input = document.getElementById(button.dataset.passwordToggle);
        if (!input) return;
        var show = input.type === "password";
        input.type = show ? "text" : "password";
        button.innerHTML = CB.icon(show ? "eye-off" : "eye", "icon-sm");
        button.setAttribute("aria-label", show ? "Hide password" : "Show password");
        button.setAttribute("aria-pressed", String(show));
      });
    });
  }

  function initLogin() {
    var form = document.getElementById("login-form");
    if (!form) return;
    initPasswordToggles();
    var email = form.elements.email;
    var password = form.elements.password;
    var errorBox = document.getElementById("login-error");
    var demoButton = document.getElementById("fill-demo-login");
    if (demoButton) demoButton.addEventListener("click", function () {
      email.value = "demo@careerbridge.test";
      password.value = "demo123";
      fieldError(email, "");
      fieldError(password, "");
      errorBox.hidden = true;
      CB.toast("Demo credentials filled", "Select ‘Log in to demo’ to continue. No credential check occurs.");
      password.focus();
    });
    [email, password].forEach(function (input) { input.addEventListener("input", function () { fieldError(input, ""); errorBox.hidden = true; }); });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var valid = true;
      if (!validEmail(email.value.trim())) { fieldError(email, "Enter a valid email address."); valid = false; }
      if (password.value.length < 6) { fieldError(password, "For this simulation, enter at least 6 characters."); valid = false; }
      if (!valid) { errorBox.hidden = false; errorBox.textContent = "Check the highlighted fields and try again."; return; }
      var normalized = email.value.trim().toLowerCase();
      var profile = CBStore.getState().registeredProfiles.find(function (item) { return item.email.toLowerCase() === normalized; });
      CBStore.update(function (state) {
        state.user.email = normalized;
        state.user.name = profile ? profile.name : (/^demo@/i.test(normalized) ? state.user.name : nameFromEmail(normalized));
      });
      CBStore.setSession({ email: normalized, name: CBStore.getState().user.name, demo: true, remember: form.elements.remember.checked, loginAt: new Date().toISOString() }, form.elements.remember.checked);
      window.location.href = CB.url("dashboard.html");
    });
  }

  function passwordScore(value) {
    var score = 0;
    if (value.length >= 8) score++;
    if (value.length >= 12) score++;
    if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;
    return Math.min(4, score);
  }
  function initRegister() {
    var form = document.getElementById("register-form");
    if (!form) return;
    initPasswordToggles();
    var password = form.elements.password;
    var strength = document.getElementById("password-strength-bar");
    var strengthText = document.getElementById("password-strength-text");
    password.addEventListener("input", function () {
      var score = passwordScore(password.value);
      var labels = ["Too short", "Weak", "Fair", "Good", "Strong"];
      var colors = ["var(--danger)", "var(--danger)", "var(--warning)", "var(--blue)", "var(--success)"];
      strength.style.width = (password.value ? Math.max(8, score * 25) : 0) + "%";
      strength.style.background = colors[score];
      strengthText.textContent = password.value ? labels[score] + " · use 12+ characters for a better habit" : "Use 8+ characters; nothing is stored.";
    });
    form.addEventListener("input", function (event) { if (event.target.name) fieldError(event.target, ""); });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim().toLowerCase();
      var pass = String(data.get("password") || "");
      var confirm = String(data.get("confirm") || "");
      var valid = true;
      if (name.length < 2) { fieldError(form.elements.name, "Enter your full name."); valid = false; }
      if (!validEmail(email)) { fieldError(form.elements.email, "Enter a valid email address."); valid = false; }
      if (pass.length < 8) { fieldError(password, "Use at least 8 characters for this demo."); valid = false; }
      if (pass !== confirm) { fieldError(form.elements.confirm, "The passwords do not match."); valid = false; }
      if (!form.elements.terms.checked) { fieldError(form.elements.terms, "Accept the demonstration terms to continue."); valid = false; }
      var duplicate = CBStore.getState().registeredProfiles.some(function (item) { return item.email.toLowerCase() === email; });
      if (duplicate) { fieldError(form.elements.email, "This email already exists in the local demo. Try logging in or use another address."); valid = false; }
      if (!valid) { CB.toast("Check your registration", "Some fields need your attention.", "error"); return; }
      CBStore.update(function (state) {
        state.registeredProfiles.push({ name: name, email: email });
        state.user = {
          name: name, email: email, university: String(data.get("university") || ""), faculty: String(data.get("faculty") || ""), speciality: "", graduationYear: "",
          interests: [], goal: "", experience: "beginner", bio: "", phone: "", location: "", website: "", userContent: true
        };
        state.enrolled = [];
        state.savedPaths = [];
        state.progress = {};
        state.lessonDrafts = {};
        state.lessonQuizzes = {};
        state.quizScores = [];
        state.assessments = [];
        state.activities = [];
        state.projects = [];
        state.skills = [];
        state.certificates = [];
        state.portfolio = { about: "", visibility: "private" };
        state.cv = { template: "modern", fullName: name, title: "", email: email, phone: "", location: "", website: "", summary: "", education: [], skills: [], languages: [], projectIds: [], certificateIds: [] };
      });
      CBStore.setSession({ email: email, name: name, demo: true, loginAt: new Date().toISOString() }, false);
      window.location.href = CB.url("onboarding.html");
    });
  }

  function initOnboarding() {
    var form = document.getElementById("onboarding-form");
    if (!form) return;
    var step = 1;
    var total = 3;
    var panels = Array.from(form.querySelectorAll("[data-step-panel]"));
    var steps = Array.from(document.querySelectorAll("[data-step-indicator]"));
    var draft = readDraft();
    var state = CBStore.getState();
    var defaults = {
      university: state.user.university || "", faculty: state.user.faculty || "", speciality: state.user.speciality || "", graduationYear: state.user.graduationYear || "",
      goal: state.user.goal || "", experience: state.user.experience || "beginner", interests: state.user.interests || []
    };
    var values = Object.assign(defaults, draft || {});
    Object.keys(values).forEach(function (key) {
      if (key === "interests") {
        form.querySelectorAll("input[name='interests']").forEach(function (input) { input.checked = values.interests.indexOf(input.value) !== -1; });
      } else if (form.elements[key]) form.elements[key].value = values[key];
    });
    function saveDraft() {
      var data = new FormData(form);
      writeDraft({ university: data.get("university"), faculty: data.get("faculty"), speciality: data.get("speciality"), graduationYear: data.get("graduationYear"), goal: data.get("goal"), experience: data.get("experience"), interests: data.getAll("interests") });
    }
    function render() {
      panels.forEach(function (panel) { panel.hidden = Number(panel.dataset.stepPanel) !== step; });
      steps.forEach(function (indicator) {
        var number = Number(indicator.dataset.stepIndicator);
        indicator.classList.toggle("active", number === step);
        indicator.classList.toggle("complete", number < step);
        if (number < step) indicator.querySelector(".onboarding-step-number").innerHTML = CB.icon("check", "icon-sm");
        else indicator.querySelector(".onboarding-step-number").textContent = number;
      });
      var titles = ["First, tell us about your studies", "What would you like to explore?", "Set your direction"];
      var subtitles = ["Your faculty guides recommendations, but never limits your options.", "Choose any interests—even outside your original faculty.", "A goal helps us order your demo recommendations."];
      document.getElementById("onboarding-title").textContent = titles[step - 1];
      document.getElementById("onboarding-subtitle").textContent = subtitles[step - 1];
      document.getElementById("onboarding-back").hidden = step === 1;
      document.getElementById("onboarding-next").innerHTML = (step === total ? "Continue to placement test " : "Continue ") + CB.icon("arrow-right", "icon-sm");
      var heading = document.getElementById("onboarding-title");
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
      saveDraft();
    }
    function validateStep() {
      var panel = panels[step - 1];
      var inputs = Array.from(panel.querySelectorAll("input, select, textarea"));
      var valid = true;
      inputs.forEach(function (input) {
        fieldError(input, "");
        if (!input.checkValidity()) { fieldError(input, input.validationMessage); valid = false; }
      });
      if (step === 2 && !form.querySelector("input[name='interests']:checked")) {
        var interestError = document.getElementById("interests-error");
        interestError.textContent = "Choose at least one interest. You can change it later.";
        valid = false;
      }
      if (!valid) {
        var firstInvalid = panel.querySelector("[aria-invalid='true']") || panel.querySelector("input, select, textarea");
        if (firstInvalid) firstInvalid.focus();
        CB.toast("Complete this step", "Check the highlighted information before continuing.", "error");
      }
      return valid;
    }
    form.addEventListener("input", function (event) {
      fieldError(event.target, "");
      if (event.target.name === "interests") document.getElementById("interests-error").textContent = "";
      saveDraft();
    });
    form.addEventListener("change", saveDraft);
    document.getElementById("onboarding-next").addEventListener("click", function () {
      if (!validateStep()) return;
      if (step < total) { step++; render(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      var data = new FormData(form);
      CBStore.update(function (next) {
        next.user.university = String(data.get("university") || "").trim();
        next.user.faculty = String(data.get("faculty") || "");
        next.user.speciality = String(data.get("speciality") || "").trim();
        next.user.graduationYear = String(data.get("graduationYear") || "");
        next.user.interests = data.getAll("interests");
        next.user.goal = String(data.get("goal") || "").trim();
        next.user.experience = String(data.get("experience") || "beginner");
        next.user.userContent = true;
        next.activities.unshift({ id: "activity-" + Date.now(), type: "profile", text: "Completed career onboarding", detail: next.user.faculty + " · Interests saved locally", date: new Date().toISOString() });
      });
      CBStore.setSession({ email: CBStore.getState().user.email, name: CBStore.getState().user.name, demo: true, onboarding: true }, false);
      writeDraft(null);
      window.location.href = CB.url("placement-test.html?from=onboarding");
    });
    document.getElementById("onboarding-back").addEventListener("click", function () { if (step > 1) { step--; render(); } });
    var skip = document.getElementById("onboarding-skip");
    if (skip) skip.addEventListener("click", function () {
      CB.confirm({ title: "Skip onboarding for now?", message: "Your current entries are saved as a temporary draft in this tab. You can complete your profile later.", confirmLabel: "Go to dashboard", onConfirm: function () { saveDraft(); window.location.href = CB.url("dashboard.html"); } });
    });
    render();
  }

  function completeness(user) {
    var checks = [user.name, user.email, user.university, user.faculty, user.speciality, user.graduationYear, user.bio, user.goal, user.interests && user.interests.length];
    var complete = checks.filter(Boolean).length;
    return Math.round(complete / checks.length * 100);
  }
  function initProfile() {
    var form = document.getElementById("profile-form");
    if (!form) return;
    var state = CBStore.getState();
    var user = state.user;
    ["name", "email", "university", "faculty", "speciality", "graduationYear", "bio", "phone", "location", "website", "goal"].forEach(function (key) { if (form.elements[key]) form.elements[key].value = user[key] || ""; });
    form.querySelectorAll("input[name='interests']").forEach(function (input) { input.checked = (user.interests || []).indexOf(input.value) !== -1; });
    function renderCompletion() {
      var data = new FormData(form);
      var candidate = Object.assign({}, user, { name: data.get("name"), email: data.get("email"), university: data.get("university"), faculty: data.get("faculty"), speciality: data.get("speciality"), graduationYear: data.get("graduationYear"), bio: data.get("bio"), goal: data.get("goal"), interests: data.getAll("interests") });
      var percent = completeness(candidate);
      var holder = document.getElementById("profile-completion-ring");
      holder.innerHTML = CB.progressRing(percent, "Profile completeness", "complete");
      document.getElementById("profile-completion-text").textContent = percent === 100 ? "Your profile is complete." : "Add the remaining details to strengthen recommendations.";
      document.getElementById("profile-avatar").textContent = CB.initials(String(data.get("name") || "CB"));
      document.getElementById("profile-display-name").textContent = String(data.get("name") || "Your name");
    }
    form.addEventListener("input", function (event) { fieldError(event.target, ""); renderCompletion(); });
    form.addEventListener("change", renderCompletion);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var valid = true;
      if (String(data.get("name") || "").trim().length < 2) { fieldError(form.elements.name, "Enter your full name."); valid = false; }
      if (!validEmail(String(data.get("email") || "").trim())) { fieldError(form.elements.email, "Enter a valid email address."); valid = false; }
      var website = String(data.get("website") || "").trim();
      if (website && !CB.validURL(website)) { fieldError(form.elements.website, "Use a complete http:// or https:// URL."); valid = false; }
      if (!valid) { CB.toast("Profile not saved", "Check the highlighted fields.", "error"); return; }
      CBStore.update(function (next) {
        ["name", "university", "faculty", "speciality", "graduationYear", "bio", "phone", "location", "website", "goal"].forEach(function (key) { next.user[key] = String(data.get(key) || "").trim(); });
        next.user.email = String(data.get("email") || "").trim().toLowerCase();
        next.user.interests = data.getAll("interests");
        next.user.userContent = true;
        next.activities.unshift({ id: "activity-" + Date.now(), type: "profile", text: "Updated profile information", detail: "Saved only in this browser", date: new Date().toISOString() });
      });
      var session = CBStore.getSession();
      if (session) CBStore.setSession(Object.assign(session, { name: CBStore.getState().user.name, email: CBStore.getState().user.email }), Boolean(CBStore.getSession().remember));
      renderCompletion();
      CB.toast("Profile saved", "Your demo information is persisted in LocalStorage.");
    });
    var preferences = document.getElementById("preferences-form");
    if (preferences) {
      preferences.elements.emailUpdates.checked = state.preferences.emailUpdates;
      preferences.elements.projectFeedback.checked = state.preferences.projectFeedback;
      preferences.elements.weeklyDigest.checked = state.preferences.weeklyDigest;
      preferences.elements.theme.value = CBTheme.get();
      preferences.addEventListener("submit", function (event) {
        event.preventDefault();
        var data = new FormData(preferences);
        CBTheme.set(String(data.get("theme")));
        CBStore.update(function (next) { next.preferences = { emailUpdates: data.get("emailUpdates") === "on", projectFeedback: data.get("projectFeedback") === "on", weeklyDigest: data.get("weeklyDigest") === "on" }; });
        CB.toast("Preferences saved", "Theme and demo notification choices were updated.");
      });
    }
    var visibility = document.getElementById("profile-visibility");
    if (visibility) {
      visibility.checked = state.portfolio.visibility === "public";
      visibility.addEventListener("change", function () {
        CBStore.update(function (next) { next.portfolio.visibility = visibility.checked ? "public" : "private"; });
        CB.toast("Portfolio visibility updated", visibility.checked ? "Public preview enabled in this demo. No web hosting occurs." : "Portfolio is private by default.");
      });
    }
    var exportButton = document.getElementById("export-data");
    if (exportButton) exportButton.addEventListener("click", function () {
      CB.download("careerbridge-local-demo-data.json", JSON.stringify(CBStore.getState(), null, 2));
      CB.toast("Export started", "Your local demo data was downloaded as JSON. No password is included.");
    });
    var resetButton = document.getElementById("reset-demo");
    if (resetButton) resetButton.addEventListener("click", function () {
      CB.confirm({ title: "Reset all demonstration data?", message: "This permanently removes local edits, progress, portfolio items and registered demo profiles from this browser. It cannot be undone.", confirmLabel: "Reset everything", danger: true, onConfirm: function () {
        CBStore.reset();
        writeDraft(null);
        window.location.reload();
      } });
    });
    renderCompletion();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLogin();
    initRegister();
    initOnboarding();
    initProfile();
  });
}());
