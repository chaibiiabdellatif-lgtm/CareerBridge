/* Portfolio CRUD, privacy controls and accessible preview. All changes are local demo data. */
(function () {
  "use strict";

  function initialize() {
    var root = document.getElementById("portfolio-root");
    if (!root) return;

    function completeness(state) {
      var score = 0;
      if (state.portfolio.about.trim()) score += 25;
      if (state.projects.length) score += 25;
      if (state.skills.length) score += 20;
      if (state.certificates.length) score += 15;
      if (state.enrolled.length) score += 15;
      return score;
    }
    function markUserElement(element) {
      if (!element) return;
      element.setAttribute("data-i18n-ignore", "");
      element.setAttribute("dir", "auto");
    }
    function markUserParagraphs(scope) {
      scope.querySelectorAll("p").forEach(function (paragraph) {
        Array.from(paragraph.childNodes).forEach(function (node) {
          if (node.nodeType !== Node.TEXT_NODE || !node.nodeValue.trim()) return;
          var span = document.createElement("span");
          markUserElement(span);
          paragraph.replaceChild(span, node);
          span.appendChild(node);
        });
      });
    }
    function protectUserContent(scope, state) {
      scope.querySelectorAll("[data-edit-project]").forEach(function (button) {
        var project = state.projects.find(function (entry) { return entry.id === button.dataset.editProject; });
        if (!project || !project.userContent) return;
        var article = button.closest(".portfolio-project");
        if (!article) return;
        article.querySelectorAll("h3, .tag, .badge-blue").forEach(markUserElement);
        markUserParagraphs(article);
        var editLabel = (window.CBLang && CBLang.get() === "ar" ? "تعديل " : "Edit ") + project.title;
        var deleteLabel = (window.CBLang && CBLang.get() === "ar" ? "حذف " : "Delete ") + project.title;
        button.setAttribute("aria-label", editLabel); button.setAttribute("data-i18n-ignore", "");
        var deleteButton = article.querySelector("[data-delete-project]");
        if (deleteButton) { deleteButton.setAttribute("aria-label", deleteLabel); deleteButton.setAttribute("data-i18n-ignore", ""); }
      });
      scope.querySelectorAll("[data-preview-project]").forEach(function (article) {
        var project = state.projects.find(function (entry) { return entry.id === article.dataset.previewProject; });
        if (!project || !project.userContent) return;
        article.querySelectorAll("h3, .tag").forEach(markUserElement);
        markUserParagraphs(article);
      });
      scope.querySelectorAll("[data-edit-skill]").forEach(function (button) {
        var skill = state.skills.find(function (entry) { return entry.id === button.dataset.editSkill; });
        if (!skill || !skill.userContent) return;
        var row = button.closest(".skill-pill");
        if (row) row.querySelectorAll("strong, small").forEach(markUserElement);
        var editLabel = (window.CBLang && CBLang.get() === "ar" ? "تعديل " : "Edit ") + skill.name;
        var deleteLabel = (window.CBLang && CBLang.get() === "ar" ? "حذف " : "Delete ") + skill.name;
        button.setAttribute("aria-label", editLabel); button.setAttribute("data-i18n-ignore", "");
        var deleteButton = row ? row.querySelector("[data-delete-skill]") : null;
        if (deleteButton) { deleteButton.setAttribute("aria-label", deleteLabel); deleteButton.setAttribute("data-i18n-ignore", ""); }
      });
      scope.querySelectorAll("[data-preview-skill]").forEach(function (tag) {
        var skill = state.skills.find(function (entry) { return entry.id === tag.dataset.previewSkill; });
        if (skill && skill.userContent) markUserElement(tag);
      });
      scope.querySelectorAll("[data-delete-certificate]").forEach(function (button) {
        var certificate = state.certificates.find(function (entry) { return entry.id === button.dataset.deleteCertificate; });
        if (!certificate || !certificate.userContent) return;
        var row = button.closest(".credential-row");
        if (row) row.querySelectorAll("strong, small:not(.mono)").forEach(markUserElement);
        button.setAttribute("aria-label", (window.CBLang && CBLang.get() === "ar" ? "حذف " : "Delete ") + certificate.title);
        button.setAttribute("data-i18n-ignore", "");
      });
      scope.querySelectorAll("[data-preview-certificate]").forEach(function (paragraph) {
        var certificate = state.certificates.find(function (entry) { return entry.id === paragraph.dataset.previewCertificate; });
        if (!certificate || !certificate.userContent) return;
        paragraph.querySelectorAll("strong, [data-certificate-issuer]").forEach(markUserElement);
      });
      if (state.portfolio.userContent) scope.querySelectorAll("[data-portfolio-about]").forEach(markUserElement);
      if (state.user.userContent) scope.querySelectorAll("[data-profile-value]").forEach(markUserElement);
    }

    function projectForm(project) {
      var item = project || { title: "", problem: "", description: "", technologies: [], link: "", status: "In review", course: "", result: "", featured: false };
      return '<form id="portfolio-project-form"><div class="form-grid"><div class="field span-2"><label for="project-title">Project title *</label><input class="input" id="project-title" name="title" required maxlength="90" value="' + CB.escapeHTML(item.title) + '"><span class="field-error"></span></div><div class="field span-2"><label for="project-problem">Problem or goal</label><textarea class="textarea" id="project-problem" name="problem" maxlength="400" placeholder="What needed to be solved?">' + CB.escapeHTML(item.problem) + '</textarea></div><div class="field span-2"><label for="project-description">Description and your contribution *</label><textarea class="textarea" id="project-description" name="description" required minlength="20" maxlength="900" placeholder="Explain what you personally did and why.">' + CB.escapeHTML(item.description) + '</textarea><span class="field-hint">Minimum 20 characters. Label practice work honestly.</span><span class="field-error"></span></div><div class="field"><label for="project-course">Related course</label><input class="input" id="project-course" name="course" maxlength="90" value="' + CB.escapeHTML(item.course) + '" placeholder="e.g. Web Development"></div><div class="field"><label for="project-status">Status</label><select class="select" id="project-status" name="status"><option ' + (item.status === "Completed" ? "selected" : "") + '>Completed</option><option ' + (item.status === "In review" ? "selected" : "") + '>In review</option><option ' + (item.status === "In progress" ? "selected" : "") + '>In progress</option></select></div><div class="field span-2"><label for="project-technologies">Technologies or methods</label><input class="input" id="project-technologies" name="technologies" value="' + CB.escapeHTML(item.technologies.join(", ")) + '" placeholder="HTML, CSS, User research"><span class="field-hint">Separate entries with commas.</span></div><div class="field span-2"><label for="project-link">External evidence link</label><input class="input" id="project-link" name="link" type="url" value="' + CB.escapeHTML(item.link) + '" placeholder="https://example.com/your-project"><span class="field-hint">Optional. Only valid http:// or https:// links are accepted.</span><span class="field-error"></span></div><div class="field span-2"><label for="project-result">Result or lesson learned</label><textarea class="textarea" id="project-result" name="result" maxlength="500">' + CB.escapeHTML(item.result) + '</textarea></div></div><div class="modal-footer" style="margin:20px -24px -24px"><button type="button" class="btn btn-secondary" data-modal-close>Cancel</button><button type="submit" class="btn btn-primary">' + CB.icon("save", "icon-sm") + (project ? "Save changes" : "Add project") + '</button></div></form>';
    }
    function openProject(id) {
      var state = CBStore.getState();
      var project = id ? state.projects.find(function (entry) { return entry.id === id; }) : null;
      if (id && !project) return;
      CB.modal({
        title: project ? "Edit project" : "Add a portfolio project", subtitle: "Describe real or clearly labelled practice work", size: "modal-lg", body: projectForm(project),
        onOpen: function (element, close) {
          var form = element.querySelector("#portfolio-project-form");
          form.addEventListener("submit", function (event) {
            event.preventDefault();
            var data = new FormData(form);
            var title = String(data.get("title") || "").trim();
            var description = String(data.get("description") || "").trim();
            var link = String(data.get("link") || "").trim();
            var valid = true;
            var titleInput = form.elements.title;
            var descriptionInput = form.elements.description;
            var linkInput = form.elements.link;
            [titleInput, descriptionInput, linkInput].forEach(function (input) { input.removeAttribute("aria-invalid"); var error = input.closest(".field").querySelector(".field-error"); if (error) error.textContent = ""; });
            if (title.length < 2) { titleInput.setAttribute("aria-invalid", "true"); titleInput.closest(".field").querySelector(".field-error").textContent = "Enter a project title."; valid = false; }
            if (description.length < 20) { descriptionInput.setAttribute("aria-invalid", "true"); descriptionInput.closest(".field").querySelector(".field-error").textContent = "Add at least 20 characters describing your contribution."; valid = false; }
            if (link && !CB.validURL(link)) { linkInput.setAttribute("aria-invalid", "true"); linkInput.closest(".field").querySelector(".field-error").textContent = "Enter a complete http:// or https:// URL."; valid = false; }
            if (!valid) return;
            CBStore.update(function (next) {
              var record = {
                title: title, problem: String(data.get("problem") || "").trim(), description: description,
                technologies: String(data.get("technologies") || "").split(",").map(function (entry) { return entry.trim(); }).filter(Boolean),
                link: link, status: String(data.get("status")), course: String(data.get("course") || "Independent practice").trim(), result: String(data.get("result") || "").trim(), userContent: true
              };
              if (project) {
                var index = next.projects.findIndex(function (entry) { return entry.id === project.id; });
                next.projects[index] = Object.assign(next.projects[index], record);
              } else {
                record.id = "project-" + Date.now();
                record.featured = next.projects.length === 0;
                next.projects.unshift(record);
              }
              next.activities.unshift({ id: "activity-" + Date.now(), type: "portfolio", text: (project ? "Updated " : "Added ") + title + " to portfolio", detail: "Portfolio evidence · Saved locally", date: new Date().toISOString(), userContent: true });
            });
            close();
            render();
            CB.toast(project ? "Project updated" : "Project added", "Your portfolio preview now includes the change.");
          });
        }
      });
    }
    function openSkill(id) {
      var state = CBStore.getState();
      var skill = id ? state.skills.find(function (entry) { return entry.id === id; }) : null;
      var item = skill || { name: "", level: "Beginner", evidence: "" };
      CB.modal({ title: skill ? "Edit skill" : "Add a skill", subtitle: "Pair each skill with honest supporting evidence", body: '<form id="skill-form"><div class="field"><label for="skill-name">Skill name *</label><input class="input" id="skill-name" name="name" required maxlength="70" value="' + CB.escapeHTML(item.name) + '"></div><div class="field"><label for="skill-level">Current demo level</label><select class="select" id="skill-level" name="level">' + ["Beginner", "Developing", "Intermediate", "Advanced"].map(function (level) { return '<option ' + (item.level === level ? "selected" : "") + '>' + level + '</option>'; }).join("") + '</select></div><div class="field"><label for="skill-evidence">Supporting evidence</label><input class="input" id="skill-evidence" name="evidence" maxlength="140" value="' + CB.escapeHTML(item.evidence) + '" placeholder="Project, course or practice activity"></div><div class="modal-footer" style="margin:20px -24px -24px"><button type="button" class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" type="submit">Save skill</button></div></form>', onOpen: function (element, close) {
        var form = element.querySelector("#skill-form");
        form.addEventListener("submit", function (event) {
          event.preventDefault();
          var data = new FormData(form);
          var name = String(data.get("name") || "").trim();
          if (name.length < 2) { CB.toast("Skill name required", "Enter at least two characters.", "error"); return; }
          CBStore.update(function (next) {
            if (skill) {
              var target = next.skills.find(function (entry) { return entry.id === skill.id; });
              Object.assign(target, { name: name, level: data.get("level"), evidence: String(data.get("evidence") || "").trim(), userContent: true });
            } else next.skills.push({ id: "skill-" + Date.now(), name: name, level: data.get("level"), evidence: String(data.get("evidence") || "").trim(), userContent: true });
          });
          close(); render(); CB.toast(skill ? "Skill updated" : "Skill added", "The change is saved in this browser.");
        });
      } });
    }
    function openCertificate() {
      CB.modal({ title: "Add a demo certificate", subtitle: "For evaluation only—not an accredited credential", body: '<div class="notice notice-warning mb-3">' + CB.icon("alert") + '<div>Only add a certificate you actually earned, or clearly label this entry as demonstration content.</div></div><form id="certificate-form"><div class="field"><label for="certificate-title">Certificate title *</label><input class="input" id="certificate-title" name="title" required maxlength="110"></div><div class="field"><label for="certificate-issuer">Issuer *</label><input class="input" id="certificate-issuer" name="issuer" required maxlength="100" value="CareerBridge Demo"></div><div class="form-grid"><div class="field"><label for="certificate-date">Completion date *</label><input class="input" id="certificate-date" name="date" type="date" required value="' + new Date().toISOString().slice(0, 10) + '"></div><div class="field"><label for="certificate-code">Demo code</label><input class="input" id="certificate-code" name="code" maxlength="40" value="CB-DEMO-' + String(Date.now()).slice(-6) + '"></div></div><div class="modal-footer" style="margin:20px -24px -24px"><button type="button" class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" type="submit">Add certificate</button></div></form>', onOpen: function (element, close) {
        var form = element.querySelector("#certificate-form");
        form.addEventListener("submit", function (event) {
          event.preventDefault();
          if (!form.checkValidity()) { form.reportValidity(); return; }
          var data = new FormData(form);
          CBStore.update(function (next) { next.certificates.unshift({ id: "cert-" + Date.now(), title: String(data.get("title")).trim(), issuer: String(data.get("issuer")).trim(), date: String(data.get("date")), code: String(data.get("code") || "CB-DEMO").trim(), courseId: "", userContent: true }); });
          close(); render(); CB.toast("Demo certificate added", "It is labelled as local demonstration data.");
        });
      } });
    }
    function openAbout() {
      var state = CBStore.getState();
      CB.modal({ title: "Edit professional introduction", subtitle: "A concise, truthful summary for your portfolio", body: '<form id="about-form"><div class="field"><label for="about-input">About me</label><textarea class="textarea" id="about-input" name="about" rows="7" maxlength="900" placeholder="Your interests, current learning and the value you want to create…">' + CB.escapeHTML(state.portfolio.about) + '</textarea><span class="field-hint">Maximum 900 characters. Avoid claiming unfinished qualifications.</span></div><div class="modal-footer" style="margin:20px -24px -24px"><button type="button" class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" type="submit">Save introduction</button></div></form>', onOpen: function (element, close) {
        element.querySelector("#about-form").addEventListener("submit", function (event) {
          event.preventDefault();
          var about = element.querySelector("#about-input").value.trim();
          CBStore.update(function (next) { next.portfolio.about = about; next.portfolio.userContent = true; next.user.bio = about; next.user.userContent = true; });
          close(); render(); CB.toast("Introduction saved", "Your portfolio and profile now use the same summary.");
        });
      } });
    }
    function previewHTML(state) {
      var user = state.user;
      return '<article class="portfolio-preview"><header class="preview-head"><span class="badge badge-blue">' + (state.portfolio.visibility === "public" ? "Public demo preview" : "Private preview") + '</span><h1 data-user-name dir="auto">' + CB.escapeHTML(user.name) + '</h1><p data-profile-value dir="auto">' + CB.escapeHTML(user.faculty || "Independent learner") + ' · ' + CB.escapeHTML(user.location || "Location not provided") + '</p><p data-portfolio-about>' + CB.escapeHTML(state.portfolio.about || "No professional introduction has been added yet.") + '</p></header><section><h2>Skills</h2><div class="tag-list">' + (state.skills.length ? state.skills.map(function (skill) { return '<span class="tag" data-preview-skill="' + skill.id + '">' + CB.escapeHTML(skill.name) + ' · ' + CB.escapeHTML(skill.level) + '</span>'; }).join("") : '<span class="muted">No skills added.</span>') + '</div></section><section><h2>Projects</h2>' + (state.projects.length ? state.projects.map(function (project) { return '<div class="preview-project" data-preview-project="' + project.id + '"><h3>' + CB.escapeHTML(project.title) + '</h3><p>' + CB.escapeHTML(project.description) + '</p><div class="tag-list">' + project.technologies.map(function (tech) { return '<span class="tag">' + CB.escapeHTML(tech) + '</span>'; }).join("") + '</div>' + (project.link && CB.validURL(project.link) ? '<a class="btn-link small mt-2" href="' + CB.escapeHTML(project.link) + '" target="_blank" rel="noopener noreferrer">View external evidence ' + CB.icon("external", "icon-sm") + '</a>' : "") + '</div>'; }).join("") : '<p class="muted">No projects added.</p>') + '</section><section><h2>Learning & certificates</h2>' + state.certificates.map(function (certificate) { return '<p data-preview-certificate="' + certificate.id + '"><strong>' + CB.escapeHTML(certificate.title) + '</strong><br><span class="muted"><span data-certificate-issuer>' + CB.escapeHTML(certificate.issuer) + '</span> · ' + CB.formatDate(certificate.date) + ' · Demo entry</span></p>'; }).join("") + '</section><footer class="tiny muted mt-3">Generated locally by CareerBridge. No remote portfolio is published.</footer></article>';
    }
    function preview() {
      var state = CBStore.getState();
      CB.modal({ title: "Portfolio preview", subtitle: state.portfolio.visibility === "public" ? "Public mode is simulated; nothing is hosted remotely" : "Private by default—only you can see this local preview", size: "modal-xl", body: (state.portfolio.visibility === "private" ? '<div class="notice mb-3">' + CB.icon("lock") + '<div><strong>Private preview.</strong> Enable public mode to simulate sharing. Static files cannot provide real access control.</div></div>' : '<div class="notice notice-warning mb-3">' + CB.icon("info") + '<div><strong>Demo public mode.</strong> This does not publish a website or make private data secure.</div></div>') + previewHTML(state), footer: '<button class="btn btn-secondary" data-modal-close>Close preview</button><button class="btn btn-primary" id="modal-export-portfolio">' + CB.icon("download", "icon-sm") + 'Export local data</button>', onOpen: function (element) {
        protectUserContent(element, state);
        element.querySelector("#modal-export-portfolio").addEventListener("click", exportPortfolio);
      } });
    }
    function exportPortfolio() {
      var state = CBStore.getState();
      var payload = { demo: true, exportedAt: new Date().toISOString(), profile: state.user, about: state.portfolio.about, visibility: state.portfolio.visibility, skills: state.skills, projects: state.projects, certificates: state.certificates };
      CB.download("careerbridge-portfolio-demo.json", JSON.stringify(payload, null, 2));
      CB.toast("Portfolio exported", "The JSON file contains demo data only; no password is included.");
    }

    function render() {
      var state = CBStore.getState();
      var user = state.user;
      var percent = completeness(state);
      var currentTitle = state.enrolled.length && CBData.getPath(state.enrolled[0]) ? state.enrolled[0].replace(/-/g, " ").replace(/\b\w/g, function (letter) { return letter.toUpperCase(); }) + " learner" : "Career explorer";
      root.innerHTML = '<section class="portfolio-hero"><div class="spread"><div class="portfolio-identity"><span class="avatar avatar-xl avatar-blue">' + CB.escapeHTML(CB.initials(user.name)) + '</span><div><div class="cluster mb-2"><span class="badge ' + (state.portfolio.visibility === "public" ? "badge-success" : "badge-secondary") + '">' + CB.icon(state.portfolio.visibility === "public" ? "globe" : "lock", "icon-sm") + (state.portfolio.visibility === "public" ? "Public demo" : "Private by default") + '</span><span class="badge">Local demo portfolio</span></div><h1 data-user-name dir="auto">' + CB.escapeHTML(user.name) + '</h1><div class="meta"><span>' + CB.icon("briefcase") + CB.escapeHTML(currentTitle) + '</span><span data-profile-value dir="auto">' + CB.icon("map-pin") + CB.escapeHTML(user.location || "Location not set") + '</span></div><p data-portfolio-about>' + CB.escapeHTML(state.portfolio.about || "Add a professional introduction to help reviewers understand your direction.") + '</p></div></div><div class="portfolio-actions"><button class="btn btn-primary" data-portfolio-action="add-project">' + CB.icon("plus", "icon-sm") + 'Add project</button><button class="btn btn-secondary" data-portfolio-action="edit-about">' + CB.icon("edit", "icon-sm") + 'Edit about</button><button class="btn btn-secondary" data-portfolio-action="preview">' + CB.icon("eye", "icon-sm") + 'Preview</button><button class="btn btn-ghost" data-portfolio-action="export">' + CB.icon("download", "icon-sm") + 'Export</button></div><div class="spread mt-3"><div class="setting-row" style="flex:1;border:0;padding:0"><div><strong>Portfolio visibility</strong><small>Private is recommended. Public mode only changes this local demo label.</small></div><label class="switch"><input type="checkbox" id="portfolio-visibility" ' + (state.portfolio.visibility === "public" ? "checked" : "") + ' aria-label="Simulate public portfolio visibility"><span></span></label></div><div style="min-width:180px"><div class="progress-label"><span>Portfolio strength</span><strong>' + percent + '%</strong></div><div class="progress"><i style="width:' + percent + '%"></i></div></div></div></section>' +
        '<div class="portfolio-layout"><div><section class="portfolio-section"><div class="card-head"><div><h2>Featured projects</h2><p>Problem, contribution, tools and evidence—not just screenshots</p></div><button class="btn btn-sm btn-outline-primary" data-portfolio-action="add-project">' + CB.icon("plus", "icon-sm") + 'Add</button></div>' + (state.projects.length ? state.projects.map(function (project) {
          return '<article class="portfolio-project"><div class="spread"><div class="cluster"><span class="badge badge-blue">' + CB.escapeHTML(project.course || "Independent practice") + '</span>' + CB.statusBadge(project.status) + '</div><div class="table-actions"><button class="btn btn-icon btn-sm btn-ghost" data-edit-project="' + project.id + '" aria-label="Edit ' + CB.escapeHTML(project.title) + '">' + CB.icon("edit", "icon-sm") + '</button><button class="btn btn-icon btn-sm btn-ghost" data-delete-project="' + project.id + '" aria-label="Delete ' + CB.escapeHTML(project.title) + '">' + CB.icon("trash", "icon-sm") + '</button></div></div><h3>' + CB.escapeHTML(project.title) + '</h3>' + (project.problem ? '<p><strong class="soft">Problem:</strong> ' + CB.escapeHTML(project.problem) + '</p>' : "") + '<p>' + CB.escapeHTML(project.description) + '</p>' + (project.result ? '<p><strong class="soft">Result:</strong> ' + CB.escapeHTML(project.result) + '</p>' : "") + '<div class="tag-list">' + project.technologies.map(function (tech) { return '<span class="tag">' + CB.escapeHTML(tech) + '</span>'; }).join("") + '</div><div class="portfolio-project-footer"><span class="tiny muted">Practice and contribution labelled by the student</span>' + (project.link && CB.validURL(project.link) ? '<a class="btn-link small" href="' + CB.escapeHTML(project.link) + '" target="_blank" rel="noopener noreferrer">External evidence' + CB.icon("external", "icon-sm") + '</a>' : '<span class="tiny muted">No external link</span>') + '</div></article>';
        }).join("") : CB.emptyState("No projects yet", "Add a practical project with your contribution, methods and an optional evidence link.", '<button class="btn btn-primary" data-portfolio-action="add-project">Add your first project</button>', "folder")) + '</section>' +
        '<section class="portfolio-section"><div class="card-head"><div><h2>Courses & learning</h2><p>Progress labels distinguish started from completed learning</p></div><a class="btn-link small" href="' + CB.url("courses.html") + '">Browse courses</a></div>' + (state.enrolled.length ? state.enrolled.map(function (id) { var item = CBData.getPath(id); if (!item) return ""; var progress = CBData.getProgress(id, state); return '<div class="credential-row"><span class="list-row-icon">' + CB.icon(item.icon, "icon-sm") + '</span><div class="list-row-content"><strong>' + CB.escapeHTML(item.title) + '</strong><small>' + progress.completed + ' of ' + progress.total + ' lessons · ' + progress.status + '</small><div class="progress mt-2"><i style="width:' + progress.percent + '%"></i></div></div><span class="badge">' + progress.percent + '%</span></div>'; }).join("") : '<p class="muted small">No enrolled courses yet. Your learning evidence will appear here.</p>') + '</section></div>' +
        '<aside class="stack"><section class="portfolio-section"><div class="card-head"><div><h2>Skills</h2><p>Self-assessed demo levels</p></div><button class="btn btn-icon btn-sm btn-secondary" data-portfolio-action="add-skill" aria-label="Add skill">' + CB.icon("plus", "icon-sm") + '</button></div>' + (state.skills.length ? state.skills.map(function (skill) { return '<div class="skill-pill"><div><strong>' + CB.escapeHTML(skill.name) + '</strong><small>' + CB.escapeHTML(skill.level) + (skill.evidence ? " · " + CB.escapeHTML(skill.evidence) : "") + '</small></div><div class="table-actions"><button class="btn btn-icon btn-sm btn-ghost" data-edit-skill="' + skill.id + '" aria-label="Edit ' + CB.escapeHTML(skill.name) + '">' + CB.icon("edit", "icon-sm") + '</button><button class="btn btn-icon btn-sm btn-ghost" data-delete-skill="' + skill.id + '" aria-label="Delete ' + CB.escapeHTML(skill.name) + '">' + CB.icon("x", "icon-sm") + '</button></div></div>'; }).join("") : '<p class="muted small">No skills added.</p>') + '</section>' +
        '<section class="portfolio-section"><div class="card-head"><div><h2>Certificates</h2><p>Demo entries, not accredited credentials</p></div><button class="btn btn-icon btn-sm btn-secondary" data-portfolio-action="add-certificate" aria-label="Add certificate">' + CB.icon("plus", "icon-sm") + '</button></div>' + (state.certificates.length ? state.certificates.map(function (certificate) { return '<div class="credential-row"><span class="list-row-icon">' + CB.icon("award", "icon-sm") + '</span><div class="list-row-content"><strong>' + CB.escapeHTML(certificate.title) + '</strong><small>' + CB.escapeHTML(certificate.issuer) + ' · ' + CB.formatDate(certificate.date) + '</small><small class="mono">' + CB.escapeHTML(certificate.code) + '</small></div><button class="btn btn-icon btn-sm btn-ghost" data-delete-certificate="' + certificate.id + '" aria-label="Delete ' + CB.escapeHTML(certificate.title) + '">' + CB.icon("trash", "icon-sm") + '</button></div>'; }).join("") : '<p class="muted small">No certificates added.</p>') + '</section>' +
        '<div class="notice">' + CB.icon("shield") + '<div><strong>Privacy reminder.</strong> LocalStorage is not access control. Do not add sensitive personal data to this static demo.</div></div></aside></div>';
      protectUserContent(root, state);
    }

    root.addEventListener("click", function (event) {
      var action = event.target.closest("[data-portfolio-action]");
      if (action) {
        var name = action.dataset.portfolioAction;
        if (name === "add-project") openProject();
        if (name === "edit-about") openAbout();
        if (name === "preview") preview();
        if (name === "export") exportPortfolio();
        if (name === "add-skill") openSkill();
        if (name === "add-certificate") openCertificate();
        return;
      }
      var editProject = event.target.closest("[data-edit-project]");
      if (editProject) { openProject(editProject.dataset.editProject); return; }
      var deleteProject = event.target.closest("[data-delete-project]");
      if (deleteProject) {
        var project = CBStore.getState().projects.find(function (entry) { return entry.id === deleteProject.dataset.deleteProject; });
        CB.confirm({ title: "Delete this project?", message: CBLang.t("‘{title}’ will be removed from your local portfolio and CV selections.", { title: project ? (project.userContent ? project.title : CBLang.t(project.title)) : CBLang.t("This project") }), confirmLabel: "Delete project", danger: true, onConfirm: function () {
          CBStore.update(function (state) { state.projects = state.projects.filter(function (entry) { return entry.id !== deleteProject.dataset.deleteProject; }); state.cv.projectIds = state.cv.projectIds.filter(function (id) { return id !== deleteProject.dataset.deleteProject; }); });
          render(); CB.toast("Project deleted", "The local portfolio and CV selection were updated.");
        } });
        return;
      }
      var editSkill = event.target.closest("[data-edit-skill]");
      if (editSkill) { openSkill(editSkill.dataset.editSkill); return; }
      var deleteSkill = event.target.closest("[data-delete-skill]");
      if (deleteSkill) {
        CBStore.update(function (state) { state.skills = state.skills.filter(function (entry) { return entry.id !== deleteSkill.dataset.deleteSkill; }); });
        render(); CB.toast("Skill removed", "Your local skills list was updated.");
      }
      var deleteCertificate = event.target.closest("[data-delete-certificate]");
      if (deleteCertificate) {
        CB.confirm({ title: "Delete this demo certificate?", message: "This removes the local entry and its CV selection. It cannot be undone.", confirmLabel: "Delete", danger: true, onConfirm: function () {
          CBStore.update(function (state) { state.certificates = state.certificates.filter(function (entry) { return entry.id !== deleteCertificate.dataset.deleteCertificate; }); state.cv.certificateIds = state.cv.certificateIds.filter(function (id) { return id !== deleteCertificate.dataset.deleteCertificate; }); });
          render(); CB.toast("Certificate removed", "The demo entry was deleted locally.");
        } });
      }
    });
    root.addEventListener("change", function (event) {
      if (event.target.id !== "portfolio-visibility") return;
      var isPublic = event.target.checked;
      CBStore.update(function (state) { state.portfolio.visibility = isPublic ? "public" : "private"; });
      render();
      CB.toast("Visibility updated", isPublic ? "Public mode is simulated only; no remote publishing occurred." : "Private mode restored. LocalStorage still is not security.");
    });
    render();
  }
  document.addEventListener("DOMContentLoaded", initialize);
}());
