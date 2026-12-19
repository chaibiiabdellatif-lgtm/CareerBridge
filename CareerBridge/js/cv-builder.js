/* Live CV editor, three templates, local persistence and browser print-to-PDF. */
(function () {
  "use strict";

  function initialize() {
    var root = document.getElementById("cv-builder-root");
    if (!root) return;
    var state = CBStore.getState();
    var cv = CBStore.clone(state.cv);
    var saveTimer = null;

    function setSaveStatus(text) {
      var status = document.getElementById("cv-save-status");
      if (status) status.textContent = text;
    }
    function validate(show) {
      var valid = true;
      var name = root.querySelector("[data-cv-field='fullName']");
      var email = root.querySelector("[data-cv-field='email']");
      var website = root.querySelector("[data-cv-field='website']");
      [name, email, website].forEach(function (input) {
        if (!input) return;
        input.removeAttribute("aria-invalid");
        var error = input.closest(".field").querySelector(".field-error");
        if (error) error.textContent = "";
      });
      function fail(input, message) {
        if (!input) return;
        valid = false;
        input.setAttribute("aria-invalid", "true");
        var error = input.closest(".field").querySelector(".field-error");
        if (error) error.textContent = message;
      }
      if (!cv.fullName || cv.fullName.trim().length < 2) fail(name, "Enter your full name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cv.email || "")) fail(email, "Enter a valid email address.");
      if (cv.website && !CB.validURL(cv.website)) fail(website, "Use a complete http:// or https:// URL.");
      if (!valid && show) {
        CB.toast("CV needs attention", "Check the highlighted contact fields before saving or printing.", "error");
        var first = root.querySelector("[aria-invalid='true']");
        if (first) first.focus();
      }
      return valid;
    }
    function saveNow(showToast) {
      clearTimeout(saveTimer);
      if (showToast && !validate(true)) return false;
      CBStore.update(function (next) { next.cv = CBStore.clone(cv); });
      setSaveStatus("All changes saved in this browser");
      if (showToast) CB.toast("CV saved", "Your editor and live preview are persisted in LocalStorage.");
      return true;
    }
    function scheduleSave() {
      setSaveStatus("Unsaved changes…");
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () { saveNow(false); }, 700);
    }
    function selectedItems(items, ids) { return items.filter(function (item) { return ids.indexOf(item.id) !== -1; }); }
    function cvValue(value, fallback, record, direction) {
      var hasValue = value != null && value !== "";
      var text = hasValue ? value : (fallback || "");
      var protect = (cv.userContent || (record && record.userContent)) && hasValue;
      var dir = direction || (protect ? "auto" : "");
      return '<span' + (protect ? ' data-i18n-ignore' : "") + (dir ? ' dir="' + dir + '"' : "") + '>' + CB.escapeHTML(text) + '</span>';
    }
    function previewHTML() {
      var projects = selectedItems(state.projects, cv.projectIds || []);
      var certificates = selectedItems(state.certificates, cv.certificateIds || []);
      var contact = [cv.email, cv.phone, cv.location, cv.website].filter(Boolean);
      return '<header class="cv-header"><h1>' + cvValue(cv.fullName, "Your name") + '</h1><div class="cv-title">' + cvValue(cv.title, "Your professional direction") + '</div><div class="cv-contact">' + contact.map(function (entry) { var direction = /^(?:https?:\/\/|[^\s@]+@[^\s@]+|\+?\d)/.test(entry) ? "ltr" : "auto"; return '<span dir="' + direction + '">' + cvValue(entry, "", null, direction) + '</span>'; }).join("") + '</div></header>' +
        (cv.summary ? '<section class="cv-section"><h2 class="cv-section-title">Professional summary</h2><p class="cv-summary">' + cvValue(cv.summary, "") + '</p></section>' : "") +
        (cv.education && cv.education.length ? '<section class="cv-section"><h2 class="cv-section-title">Education</h2>' + cv.education.map(function (edu) {
          return '<div class="cv-entry"><div class="cv-entry-head"><h3>' + cvValue(edu.degree, "Qualification") + '</h3><span class="cv-entry-date" dir="ltr">' + cvValue([edu.start, edu.end].filter(Boolean).join(" — "), "", null, "ltr") + '</span></div><div class="cv-entry-subtitle">' + cvValue(edu.school, "Institution") + '</div>' + (edu.description ? '<p>' + cvValue(edu.description, "") + '</p>' : "") + '</div>';
        }).join("") + '</section>' : "") +
        (cv.skills && cv.skills.length ? '<section class="cv-section"><h2 class="cv-section-title">Skills</h2><ul class="cv-list">' + cv.skills.map(function (skill) { return '<li>' + cvValue(skill, "") + '</li>'; }).join("") + '</ul></section>' : "") +
        (cv.languages && cv.languages.length ? '<section class="cv-section"><h2 class="cv-section-title">Languages</h2><ul class="cv-list">' + cv.languages.map(function (language) { return '<li>' + cvValue(language.name, "Language") + (language.level ? " — <span>" + CB.escapeHTML(language.level) + "</span>" : "") + '</li>'; }).join("") + '</ul></section>' : "") +
        (projects.length ? '<section class="cv-section"><h2 class="cv-section-title">Selected projects</h2>' + projects.map(function (project) {
          return '<div class="cv-entry"><div class="cv-entry-head"><h3>' + cvValue(project.title, "", project) + '</h3><span class="cv-entry-date">' + CB.escapeHTML(project.status) + '</span></div><div class="cv-entry-subtitle">' + cvValue(project.course, "Independent practice", project) + '</div><p>' + cvValue(project.description, "", project) + '</p>' + (project.technologies.length ? '<p><strong>Methods:</strong> ' + cvValue(project.technologies.join(" · "), "", project) + '</p>' : "") + '</div>';
        }).join("") + '</section>' : "") +
        (certificates.length ? '<section class="cv-section"><h2 class="cv-section-title">Certificates & learning</h2>' + certificates.map(function (certificate) {
          return '<div class="cv-entry"><div class="cv-entry-head"><h3>' + cvValue(certificate.title, "", certificate) + '</h3><span class="cv-entry-date">' + CB.formatDate(certificate.date, { month: "short", year: "numeric" }) + '</span></div><div class="cv-entry-subtitle">' + cvValue(certificate.issuer, "", certificate) + '</div><p><span>Demo entry</span> · ' + cvValue(certificate.code, "", certificate) + '</p></div>';
        }).join("") + '</section>' : "");
    }
    function renderPreview() {
      var paper = document.getElementById("cv-paper");
      if (!paper) return;
      paper.className = "cv-paper template-" + (cv.template || "modern");
      paper.innerHTML = previewHTML();
      document.querySelectorAll("[data-cv-template]").forEach(function (button) {
        var active = button.dataset.cvTemplate === cv.template;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    }
    function educationHTML() {
      return (cv.education || []).map(function (edu, index) {
        var id = "education-" + index + "-";
        function field(name, label, value, placeholder) {
          return '<div class="field"><label for="' + id + name + '">' + label + '</label><input class="input" id="' + id + name + '" data-edu-index="' + index + '" data-edu-field="' + name + '" dir="auto" value="' + CB.escapeHTML(value) + '" placeholder="' + placeholder + '"></div>';
        }
        return '<div class="cv-repeat-item"><button type="button" class="btn btn-icon btn-sm btn-ghost" data-remove-education="' + index + '" aria-label="Remove education ' + (index + 1) + '">' + CB.icon("trash", "icon-sm") + '</button><div class="form-grid">' +
          field("degree", "Qualification", edu.degree, "Degree or diploma") +
          field("school", "Institution", edu.school, "University or school") +
          field("start", "Start year", edu.start, "2023") +
          field("end", "End year", edu.end, "2027 or Present") +
          '<div class="field span-2" style="padding-right:0"><label for="' + id + 'description">Additional detail</label><textarea class="textarea" id="' + id + 'description" data-edu-index="' + index + '" data-edu-field="description" dir="auto" rows="2">' + CB.escapeHTML(edu.description) + '</textarea></div></div></div>';
      }).join("");
    }
    function languagesHTML() {
      return (cv.languages || []).map(function (language, index) {
        var nameId = "language-" + index + "-name";
        var levelId = "language-" + index + "-level";
        return '<div class="cv-repeat-item"><button type="button" class="btn btn-icon btn-sm btn-ghost" data-remove-language="' + index + '" aria-label="Remove language ' + (index + 1) + '">' + CB.icon("trash", "icon-sm") + '</button><div class="form-grid"><div class="field"><label for="' + nameId + '">Language</label><input class="input" id="' + nameId + '" data-lang-index="' + index + '" data-lang-field="name" dir="auto" value="' + CB.escapeHTML(language.name) + '" placeholder="English"></div><div class="field"><label for="' + levelId + '">Level</label><select class="select" id="' + levelId + '" data-lang-index="' + index + '" data-lang-field="level">' + ["Native", "Professional", "Intermediate", "Basic"].map(function (level) { return '<option ' + (language.level === level ? "selected" : "") + '>' + level + '</option>'; }).join("") + '</select></div></div></div>';
      }).join("");
    }
    function renderEditor() {
      root.innerHTML = '<div class="cv-toolbar"><div class="cv-toolbar-group"><span class="small muted">Template</span><div class="segmented" role="group" aria-label="CV template">' + [["modern", "Modern"], ["classic", "Classic"], ["compact", "Compact"]].map(function (template) { return '<button type="button" data-cv-template="' + template[0] + '" class="' + (cv.template === template[0] ? "active" : "") + '" aria-pressed="' + (cv.template === template[0]) + '">' + template[1] + '</button>'; }).join("") + '</div></div><div class="cv-toolbar-group"><span class="tiny muted" id="cv-save-status" role="status">All changes saved in this browser</span><button type="button" class="btn btn-sm btn-secondary" data-cv-action="save">' + CB.icon("save", "icon-sm") + 'Save</button><button type="button" class="btn btn-sm btn-secondary" data-cv-action="print">' + CB.icon("printer", "icon-sm") + 'Print</button><button type="button" class="btn btn-sm btn-primary" data-cv-action="export-pdf">' + CB.icon("download", "icon-sm") + 'Export PDF</button></div></div>' +
        '<div class="notice notice-warning mb-3">' + CB.icon("info") + '<div><strong>Browser print-to-PDF:</strong> Export PDF opens your browser’s print dialog. Choose “Save as PDF” as the destination. No file is uploaded and no external PDF service is used.</div></div><div class="cv-workspace"><form class="cv-editor" id="cv-editor-form"><section class="form-section"><div class="form-section-head"><h2>Personal information</h2><p>Use contact details you are comfortable including in a printed CV.</p></div><div class="form-grid"><div class="field"><label for="cv-fullName">Full name *</label><input class="input" id="cv-fullName" data-cv-field="fullName" dir="auto" required value="' + CB.escapeHTML(cv.fullName) + '"><span class="field-error"></span></div><div class="field"><label for="cv-title">Professional title</label><input class="input" id="cv-title" data-cv-field="title" dir="auto" value="' + CB.escapeHTML(cv.title) + '" placeholder="Aspiring Front-end Developer"></div><div class="field"><label for="cv-email">Email *</label><input class="input" id="cv-email" type="email" data-cv-field="email" dir="ltr" required value="' + CB.escapeHTML(cv.email) + '"><span class="field-error"></span></div><div class="field"><label for="cv-phone">Phone</label><input class="input" id="cv-phone" type="tel" data-cv-field="phone" dir="ltr" value="' + CB.escapeHTML(cv.phone) + '"></div><div class="field"><label for="cv-location">Location</label><input class="input" id="cv-location" data-cv-field="location" dir="auto" value="' + CB.escapeHTML(cv.location) + '"></div><div class="field"><label for="cv-website">Portfolio / website</label><input class="input" id="cv-website" type="url" data-cv-field="website" dir="ltr" value="' + CB.escapeHTML(cv.website) + '" placeholder="https://…"><span class="field-error"></span></div></div></section>' +
        '<section class="form-section"><div class="form-section-head"><h2>Professional summary</h2><p>Specific, truthful and tailored to your next step</p></div><div class="field"><label for="cv-summary">Summary</label><textarea class="textarea" id="cv-summary" data-cv-field="summary" dir="auto" rows="5" maxlength="700">' + CB.escapeHTML(cv.summary) + '</textarea><span class="field-hint"><span id="cv-summary-count">' + (cv.summary || "").length + '</span> / 700 characters</span></div></section>' +
        '<section class="form-section"><div class="form-section-head spread"><div><h2>Education</h2><p>Do not mark an unfinished degree as completed</p></div><button type="button" class="btn btn-sm btn-secondary" data-cv-action="add-education">' + CB.icon("plus", "icon-sm") + 'Add</button></div><div id="cv-education-list">' + educationHTML() + '</div></section>' +
        '<section class="form-section"><div class="form-section-head"><h2>Skills</h2><p>Separate skills with commas</p></div><div class="field"><label for="cv-skills">Skills list</label><textarea class="textarea" id="cv-skills" data-cv-field="skills" dir="auto" rows="3">' + CB.escapeHTML((cv.skills || []).join(", ")) + '</textarea></div><button type="button" class="btn btn-sm btn-ghost" data-cv-action="import-portfolio">' + CB.icon("download", "icon-sm") + 'Import current portfolio selections</button></section>' +
        '<section class="form-section"><div class="form-section-head spread"><div><h2>Languages</h2><p>Use a consistent, honest proficiency scale</p></div><button type="button" class="btn btn-sm btn-secondary" data-cv-action="add-language">' + CB.icon("plus", "icon-sm") + 'Add</button></div><div id="cv-language-list">' + languagesHTML() + '</div></section>' +
        '<section class="form-section"><div class="form-section-head"><h2>Portfolio projects</h2><p>Select evidence to include; project status remains visible</p></div><div class="cv-check-list">' + (state.projects.length ? state.projects.map(function (project) { return '<label class="cv-check-item"><input type="checkbox" data-cv-project="' + project.id + '" ' + ((cv.projectIds || []).indexOf(project.id) !== -1 ? "checked" : "") + '><span><strong>' + CB.escapeHTML(project.title) + '</strong><br><span class="muted">' + CB.escapeHTML(project.status + " · " + project.course) + '</span></span></label>'; }).join("") : '<p class="muted small">No portfolio projects yet. <a class="btn-link" href="' + CB.url("portfolio.html") + '">Add a project</a></p>') + '</div></section>' +
        '<section class="form-section"><div class="form-section-head"><h2>Certificates</h2><p>Only completed credentials—not started courses</p></div><div class="cv-check-list">' + (state.certificates.length ? state.certificates.map(function (certificate) { return '<label class="cv-check-item"><input type="checkbox" data-cv-certificate="' + certificate.id + '" ' + ((cv.certificateIds || []).indexOf(certificate.id) !== -1 ? "checked" : "") + '><span><strong>' + CB.escapeHTML(certificate.title) + '</strong><br><span class="muted">' + CB.escapeHTML(certificate.issuer + " · " + CB.formatDate(certificate.date)) + '</span></span></label>'; }).join("") : '<p class="muted small">No certificates available.</p>') + '</div></section><button type="submit" class="btn btn-primary w-full mt-3">' + CB.icon("save", "icon-sm") + 'Save CV changes</button></form>' +
        '<aside class="cv-preview-panel"><div class="cv-preview-label"><span>Live A4 preview</span><span>' + CB.escapeHTML((cv.template || "modern") + " template") + '</span></div><div id="cv-print-area"><div class="cv-paper" id="cv-paper"></div></div><p class="tiny muted mt-2">Print output includes only this CV. Browser headers, footers and margins can be adjusted in the print dialog.</p></aside></div>';
      renderPreview();
    }
    function refreshRepeatable() {
      var education = document.getElementById("cv-education-list");
      var languages = document.getElementById("cv-language-list");
      if (education) education.innerHTML = educationHTML();
      if (languages) languages.innerHTML = languagesHTML();
      renderPreview();
      scheduleSave();
    }
    function handleField(target) {
      if (target.dataset.cvField || target.dataset.eduField || target.dataset.langField) cv.userContent = true;
      if (target.dataset.cvField) {
        var field = target.dataset.cvField;
        cv[field] = field === "skills" ? target.value.split(",").map(function (entry) { return entry.trim(); }).filter(Boolean) : target.value;
        if (field === "summary") {
          var count = document.getElementById("cv-summary-count");
          if (count) count.textContent = target.value.length;
        }
        target.removeAttribute("aria-invalid");
        var error = target.closest(".field") ? target.closest(".field").querySelector(".field-error") : null;
        if (error) error.textContent = "";
        renderPreview(); scheduleSave(); return;
      }
      if (target.dataset.eduField) {
        var edu = cv.education[Number(target.dataset.eduIndex)];
        if (edu) edu[target.dataset.eduField] = target.value;
        renderPreview(); scheduleSave(); return;
      }
      if (target.dataset.langField) {
        var language = cv.languages[Number(target.dataset.langIndex)];
        if (language) language[target.dataset.langField] = target.value;
        renderPreview(); scheduleSave();
      }
    }
    function attemptPrint(pdf) {
      if (!saveNow(true)) return;
      CB.toast(pdf ? "Choose ‘Save as PDF’" : "Print dialog opening", pdf ? "Select Save as PDF as the destination in your browser." : "Only the CV preview will be included.");
      setTimeout(function () { window.print(); }, 350);
    }

    root.addEventListener("input", function (event) { handleField(event.target); });
    root.addEventListener("change", function (event) {
      var target = event.target;
      if (target.dataset.cvProject) {
        var projectId = target.dataset.cvProject;
        cv.projectIds = target.checked ? Array.from(new Set((cv.projectIds || []).concat(projectId))) : (cv.projectIds || []).filter(function (id) { return id !== projectId; });
        renderPreview(); scheduleSave(); return;
      }
      if (target.dataset.cvCertificate) {
        var certificateId = target.dataset.cvCertificate;
        cv.certificateIds = target.checked ? Array.from(new Set((cv.certificateIds || []).concat(certificateId))) : (cv.certificateIds || []).filter(function (id) { return id !== certificateId; });
        renderPreview(); scheduleSave(); return;
      }
      if (target.tagName === "SELECT") handleField(target);
    });
    root.addEventListener("submit", function (event) {
      if (event.target.id === "cv-editor-form") { event.preventDefault(); saveNow(true); }
    });
    root.addEventListener("click", function (event) {
      var template = event.target.closest("[data-cv-template]");
      if (template) { cv.template = template.dataset.cvTemplate; renderPreview(); scheduleSave(); return; }
      var removeEdu = event.target.closest("[data-remove-education]");
      if (removeEdu) {
        var eduIndex = Number(removeEdu.dataset.removeEducation);
        CB.confirm({ title: "Remove this education entry?", message: "The entry will be removed from your editor and live CV preview.", confirmLabel: "Remove", danger: true, onConfirm: function () { cv.education.splice(eduIndex, 1); refreshRepeatable(); } });
        return;
      }
      var removeLang = event.target.closest("[data-remove-language]");
      if (removeLang) {
        var langIndex = Number(removeLang.dataset.removeLanguage);
        cv.languages.splice(langIndex, 1); refreshRepeatable(); return;
      }
      var action = event.target.closest("[data-cv-action]");
      if (!action) return;
      var name = action.dataset.cvAction;
      if (name === "save") saveNow(true);
      if (name === "print") attemptPrint(false);
      if (name === "export-pdf") attemptPrint(true);
      if (name === "add-education") { cv.education.push({ id: "edu-" + Date.now(), degree: "", school: "", start: "", end: "", description: "" }); refreshRepeatable(); var inputs = root.querySelectorAll("[data-edu-field='degree']"); if (inputs.length) inputs[inputs.length - 1].focus(); }
      if (name === "add-language") { cv.languages.push({ id: "lang-" + Date.now(), name: "", level: "Intermediate" }); refreshRepeatable(); var langInputs = root.querySelectorAll("[data-lang-field='name']"); if (langInputs.length) langInputs[langInputs.length - 1].focus(); }
      if (name === "import-portfolio") {
        cv.userContent = true;
        cv.projectIds = state.projects.map(function (project) { return project.id; });
        cv.certificateIds = state.certificates.map(function (certificate) { return certificate.id; });
        cv.skills = Array.from(new Set((cv.skills || []).concat(state.skills.map(function (skill) { return skill.name; }))));
        renderEditor(); saveNow(false); CB.toast("Portfolio imported", "Current projects, certificates and skills are selected in your CV.");
      }
    });
    window.addEventListener("beforeprint", function () { saveNow(false); });
    renderEditor();
  }
  document.addEventListener("DOMContentLoaded", initialize);
}());
