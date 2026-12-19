/* Local-only administrator and instructor demonstration workspaces. */
(function () {
  "use strict";

  function logActivity(state, action, actor, userContent) {
    state.activityLog.unshift({ id: "log-" + Date.now() + Math.random(), action: action, actor: actor || "Demo Administrator", date: new Date().toISOString(), userContent: Boolean(userContent) });
    state.activityLog = state.activityLog.slice(0, 40);
  }
  function protectAdminUserContent(scope) {
    var state = CBStore.getState();
    function mark(element) { if (element) { element.setAttribute("data-i18n-ignore", ""); element.setAttribute("dir", "auto"); } }
    scope.querySelectorAll("[data-edit-user]").forEach(function (button) {
      var user = state.adminUsers.find(function (entry) { return entry.id === button.dataset.editUser; });
      if (!user || !user.userContent) return;
      var row = button.closest("tr");
      if (row) row.querySelectorAll(".table-person strong, .table-person small, td:nth-child(4)").forEach(mark);
    });
    scope.querySelectorAll("[data-content-toggle]").forEach(function (button) {
      var key = button.dataset.contentToggle;
      var record = state.adminContent.find(function (entry) { return entry.id === key || (entry.title === button.dataset.contentTitle && entry.type === button.dataset.contentType); });
      if (!record || !record.userContent) return;
      var row = button.closest("tr");
      if (row) mark(row.querySelector(".cell-title"));
    });
    scope.querySelectorAll(".audit-row, .list-row").forEach(function (row) {
      var text = row.querySelector("strong") ? row.querySelector("strong").textContent : "";
      var log = state.activityLog.find(function (entry) { return entry.action === text; });
      if (log && log.userContent) mark(row.querySelector("strong"));
    });
  }

  function barChart(values, labels) {
    var max = Math.max.apply(null, values);
    return '<div class="hero-bars" style="height:190px;gap:12px" role="img" aria-label="Demo weekly active learners: ' + values.join(", ") + '">' + values.map(function (value, index) { return '<i style="height:' + Math.max(8, value / max * 100) + '%" title="' + CB.escapeHTML(labels[index] + ': ' + value) + '"><span class="sr-only">' + CB.escapeHTML(labels[index] + ': ' + value) + '</span></i>'; }).join("") + '</div><div class="spread tiny muted">' + labels.map(function (label) { return '<span>' + CB.escapeHTML(label) + '</span>'; }).join("") + '</div>';
  }
  function downloadSubmissions() {
    CB.download("careerbridge-instructor-feedback-demo.json", JSON.stringify({ demo: true, exportedAt: new Date().toISOString(), submissions: CBStore.getState().submissions }, null, 2));
    CB.toast("Feedback exported", "The local demonstration submissions were downloaded as JSON.");
  }

  function initAdmin() {
    var root = document.getElementById("admin-root");
    if (!root) return;
    var activeTab = "overview";
    var filters = { userQuery: "", role: "All roles", status: "All statuses", contentQuery: "" };
    var titles = { overview: ["Platform overview", "A realistic snapshot of local demonstration data"], users: ["Students & user management", "Create, edit and update local demo accounts"], paths: ["Learning path management", "Review publishing metadata for the static catalogue"], courses: ["Course management", "Manage local course demonstration records"], activity: ["Administrative activity", "An audit-style history of actions in this browser"] };

    function contentStatus(type, title) {
      var record = CBStore.getState().adminContent.find(function (entry) { return entry.type === type && entry.title === title; });
      return record ? record.status : "Published";
    }
    function renderShell() {
      root.innerHTML = '<div class="role-banner">' + CB.icon("alert") + '<div><strong>Administrator demonstration only.</strong> Role labels are stored locally and provide no authentication, authorization or security.</div></div><div class="page-heading"><div><span class="eyebrow">Admin workspace</span><h1 id="admin-heading">' + titles[activeTab][0] + '</h1><p id="admin-subheading">' + titles[activeTab][1] + '</p></div><div class="page-heading-actions"><button class="btn btn-secondary" data-admin-action="export-report">' + CB.icon("download", "icon-sm") + 'Export report</button><button class="btn btn-primary" data-admin-action="add-user">' + CB.icon("user-plus", "icon-sm") + 'Add user</button></div></div><div class="tabs admin-tabs" role="tablist" aria-label="Admin sections">' + [["overview", "Overview"], ["users", "Students & users"], ["paths", "Learning paths"], ["courses", "Courses"], ["activity", "Activity log"]].map(function (tab) { return '<button class="tab ' + (activeTab === tab[0] ? "active" : "") + '" role="tab" id="admin-tab-' + tab[0] + '" aria-controls="admin-content" data-admin-tab="' + tab[0] + '" aria-selected="' + (activeTab === tab[0]) + '">' + tab[1] + '</button>'; }).join("") + '</div><div id="admin-content"></div>';
      renderContent();
    }
    function statsHTML() {
      var state = CBStore.getState();
      var pending = state.submissions.filter(function (item) { return item.status === "Pending"; }).length;
      var published = CBData.paths.filter(function (item) { return contentStatus("Path", item.title) === "Published"; }).length;
      return '<div class="admin-stat-grid"><div class="stat-card"><div class="stat-card-top"><span class="stat-card-icon">' + CB.icon("users") + '</span><span class="badge badge-success">Demo</span></div><div class="stat-card-value"><strong>' + state.adminUsers.length + '</strong><span>local records</span></div><p>Total demo users</p></div><div class="stat-card"><div class="stat-card-top"><span class="stat-card-icon purple">' + CB.icon("map") + '</span><span class="badge">Catalogue</span></div><div class="stat-card-value"><strong>' + published + '</strong><span>of ' + CBData.paths.length + '</span></div><p>Paths marked published</p></div><div class="stat-card"><div class="stat-card-top"><span class="stat-card-icon green">' + CB.icon("book") + '</span><span class="badge">Static</span></div><div class="stat-card-value"><strong>' + CBData.paths.length + '</strong><span>courses</span></div><p>Available learning tracks</p></div><div class="stat-card"><div class="stat-card-top"><span class="stat-card-icon orange">' + CB.icon("clipboard") + '</span><span class="badge badge-warning">Review</span></div><div class="stat-card-value"><strong>' + pending + '</strong><span>pending</span></div><p>Project submissions</p></div></div>';
    }
    function overviewHTML() {
      var state = CBStore.getState();
      return statsHTML() + '<div class="admin-grid"><div class="stack"><section class="dashboard-card"><div class="card-head"><div><h2>Weekly active learners</h2><p>Illustrative demo numbers—not real platform analytics</p></div><span class="badge badge-blue">Last 7 days</span></div><div class="chart-wrap">' + barChart([42, 68, 55, 90, 76, 112, 98], ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]) + '</div></section><section class="dashboard-card"><div class="card-head"><div><h2>Recent user records</h2><p>Local demo accounts only</p></div><button class="btn-link" data-admin-tab="users">View all</button></div><div class="table-wrap"><table class="table"><thead><tr><th>User</th><th>Role</th><th>Status</th><th>Joined</th></tr></thead><tbody>' + state.adminUsers.slice(0, 5).map(function (user) { return '<tr><td><div class="table-person"><span class="avatar avatar-sm avatar-blue">' + CB.escapeHTML(CB.initials(user.name)) + '</span><div><strong data-user-name dir="auto">' + CB.escapeHTML(user.name) + '</strong><small data-user-email dir="ltr">' + CB.escapeHTML(user.email) + '</small></div></div></td><td>' + CB.escapeHTML(user.role) + '</td><td>' + CB.statusBadge(user.status) + '</td><td>' + CB.formatDate(user.joined) + '</td></tr>'; }).join("") + '</tbody></table></div></section></div><aside class="stack"><section class="dashboard-card"><div class="card-head"><div><h2>Content health</h2><p>Local publishing metadata</p></div></div>' + [["Published paths", CBData.paths.filter(function (item) { return contentStatus("Path", item.title) === "Published"; }).length, 82], ["Draft content", state.adminContent.filter(function (item) { return item.status === "Draft"; }).length, 18], ["Pending reviews", state.submissions.filter(function (item) { return item.status === "Pending"; }).length, 36]].map(function (row) { return '<div class="mb-3"><div class="progress-label"><span>' + row[0] + '</span><strong>' + row[1] + '</strong></div><div class="progress"><i style="width:' + row[2] + '%"></i></div></div>'; }).join("") + '</section><section class="dashboard-card"><div class="card-head"><div><h2>Latest activity</h2><p>Audit-style demo log</p></div><button class="btn-link" data-admin-tab="activity">View log</button></div>' + state.activityLog.slice(0, 4).map(function (log) { return '<div class="list-row"><span class="activity-dot"></span><div class="list-row-content"><strong>' + CB.escapeHTML(log.action) + '</strong><small>' + CB.escapeHTML(log.actor) + ' · ' + CB.relativeDate(log.date) + '</small></div></div>'; }).join("") + '</section><div class="notice notice-warning">' + CB.icon("info") + '<div>Charts and totals on this page are clearly labelled demonstration content.</div></div></aside></div>';
    }
    function filteredUsers() {
      var query = filters.userQuery.toLowerCase();
      return CBStore.getState().adminUsers.filter(function (user) {
        var haystack = window.CBLang ? CBLang.searchText([user.name, user.email, user.faculty, user.role, user.status]) : [user.name, user.email, user.faculty, user.role, user.status].join(" ");
        return (!query || haystack.toLowerCase().indexOf(query) !== -1) && (filters.role === "All roles" || user.role === filters.role) && (filters.status === "All statuses" || user.status === filters.status);
      });
    }
    function usersHTML() {
      var users = filteredUsers();
      return '<section class="dashboard-card"><div class="admin-table-toolbar"><div class="search-box">' + CB.icon("search") + '<input class="input" id="admin-user-search" type="search" value="' + CB.escapeHTML(filters.userQuery) + '" placeholder="Search name, email or faculty…" aria-label="Search users"></div><select class="select" id="admin-role-filter" aria-label="Filter by role">' + ["All roles", "Student", "Instructor", "Administrator"].map(function (role) { return '<option ' + (filters.role === role ? "selected" : "") + '>' + role + '</option>'; }).join("") + '</select><select class="select" id="admin-status-filter" aria-label="Filter by status">' + ["All statuses", "Active", "Invited", "Inactive"].map(function (status) { return '<option ' + (filters.status === status ? "selected" : "") + '>' + status + '</option>'; }).join("") + '</select><span class="small muted" style="margin-left:auto">' + users.length + ' records</span></div>' + (users.length ? '<div class="table-wrap"><table class="table"><thead><tr><th>User</th><th>Role</th><th>Faculty</th><th>Status</th><th>Joined</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>' + users.map(function (user) { return '<tr><td><div class="table-person"><span class="avatar avatar-sm avatar-purple">' + CB.escapeHTML(CB.initials(user.name)) + '</span><div><strong data-user-name dir="auto">' + CB.escapeHTML(user.name) + '</strong><small data-user-email dir="ltr">' + CB.escapeHTML(user.email) + '</small></div></div></td><td>' + CB.escapeHTML(user.role) + '</td><td>' + CB.escapeHTML(user.faculty) + '</td><td>' + CB.statusBadge(user.status) + '</td><td>' + CB.formatDate(user.joined) + '</td><td><div class="table-actions"><button class="btn btn-sm btn-secondary" data-edit-user="' + user.id + '">' + CB.icon("edit", "icon-sm") + 'Edit</button><button class="btn btn-sm btn-ghost" data-toggle-user="' + user.id + '">' + (user.status === "Active" ? "Deactivate" : "Activate") + '</button></div></td></tr>'; }).join("") + '</tbody></table></div>' : CB.emptyState("No user records match", "Clear the search or choose different role and status filters.", '<button class="btn btn-secondary" data-admin-action="clear-user-filters">Clear filters</button>', "users")) + '</section>';
    }
    function contentRows(type) {
      var state = CBStore.getState();
      var defaults = CBData.paths.map(function (item) { return { key: (type === "Path" ? "path:" : "course:") + item.id, title: item.title, type: type, level: item.level, duration: item.duration, status: contentStatus(type, item.title), custom: false }; });
      var customs = state.adminContent.filter(function (entry) { return entry.type === type && !CBData.paths.some(function (item) { return item.title === entry.title; }); }).map(function (entry) { return { key: entry.id, title: entry.title, type: type, level: "Custom demo", duration: "—", status: entry.status, custom: true }; });
      var query = filters.contentQuery.toLowerCase();
      return defaults.concat(customs).filter(function (entry) {
        var haystack = window.CBLang ? CBLang.searchText([entry.title, entry.status, entry.level, entry.duration]) : [entry.title, entry.status, entry.level, entry.duration].join(" ");
        return !query || haystack.toLowerCase().indexOf(query) !== -1;
      });
    }
    function contentHTML(type) {
      var rows = contentRows(type);
      return '<div class="notice mb-3">' + CB.icon("info") + '<div><strong>Static demo metadata.</strong> Publishing changes are saved locally for this admin interface; they do not securely hide or modify the separately accessible static HTML catalogue.</div></div><section class="dashboard-card"><div class="admin-table-toolbar"><div class="search-box">' + CB.icon("search") + '<input class="input" id="admin-content-search" type="search" value="' + CB.escapeHTML(filters.contentQuery) + '" placeholder="Search ' + type.toLowerCase() + ' records…" aria-label="Search content"></div><button class="btn btn-primary" data-admin-action="add-' + type.toLowerCase() + '">' + CB.icon("plus", "icon-sm") + 'Add ' + type.toLowerCase() + '</button><span class="small muted" style="margin-left:auto">' + rows.length + ' records</span></div><div class="table-wrap"><table class="table"><thead><tr><th>Title</th><th>Type</th><th>Level</th><th>Duration</th><th>Status</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>' + rows.map(function (entry) { return '<tr><td><span class="cell-title">' + CB.escapeHTML(entry.title) + '</span>' + (entry.custom ? '<small class="muted" style="display:block">Local custom entry</small>' : "") + '</td><td>' + type + '</td><td>' + CB.escapeHTML(entry.level) + '</td><td>' + CB.escapeHTML(entry.duration) + '</td><td>' + CB.statusBadge(entry.status) + '</td><td><div class="table-actions"><button class="btn btn-sm btn-secondary" data-content-toggle="' + CB.escapeHTML(entry.key) + '" data-content-type="' + type + '" data-content-title="' + CB.escapeHTML(entry.title) + '">' + (entry.status === "Published" ? "Unpublish" : "Publish") + '</button></div></td></tr>'; }).join("") + '</tbody></table></div></section>';
    }
    function activityHTML() {
      var logs = CBStore.getState().activityLog;
      return '<section class="dashboard-card"><div class="card-head"><div><h2>Local audit-style history</h2><p>Important demo actions are appended when you use these interfaces</p></div><button class="btn btn-secondary btn-sm" data-admin-action="export-log">' + CB.icon("download", "icon-sm") + 'Export log</button></div>' + (logs.length ? logs.map(function (log) { return '<div class="audit-row"><span>' + CB.relativeDate(log.date) + '</span><strong>' + CB.escapeHTML(log.action) + '</strong><span>' + CB.escapeHTML(log.actor) + '</span></div>'; }).join("") : CB.emptyState("No administrative activity", "Actions you take in the demo will appear here.", "", "activity")) + '</section>';
    }
    function renderContent() {
      var holder = document.getElementById("admin-content");
      if (!holder) return;
      holder.setAttribute("role", "tabpanel");
      holder.setAttribute("aria-labelledby", "admin-tab-" + activeTab);
      holder.innerHTML = activeTab === "overview" ? overviewHTML() : activeTab === "users" ? usersHTML() : activeTab === "paths" ? contentHTML("Path") : activeTab === "courses" ? contentHTML("Course") : activityHTML();
      document.querySelectorAll("[data-admin-tab]").forEach(function (button) {
        if (!button.classList.contains("tab")) return;
        var active = button.dataset.adminTab === activeTab;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
        button.tabIndex = active ? 0 : -1;
      });
      protectAdminUserContent(holder);
      document.getElementById("admin-heading").textContent = titles[activeTab][0];
      document.getElementById("admin-subheading").textContent = titles[activeTab][1];
    }
    function setTab(tab) {
      if (!titles[tab]) return;
      activeTab = tab;
      filters.contentQuery = "";
      renderContent();
    }
    function preserveFocus(id, callback) {
      var input = document.getElementById(id);
      var start = input && typeof input.selectionStart === "number" ? input.selectionStart : null;
      var end = input && typeof input.selectionEnd === "number" ? input.selectionEnd : null;
      callback();
      var next = document.getElementById(id);
      if (next) { next.focus(); if (start != null && next.setSelectionRange) next.setSelectionRange(start, end); }
    }
    function userModal(id) {
      var state = CBStore.getState();
      var user = id ? state.adminUsers.find(function (entry) { return entry.id === id; }) : null;
      var item = user || { name: "", email: "", role: "Student", faculty: "Languages", status: "Invited" };
      CB.modal({ title: user ? "Edit demo user" : "Add a demo user", subtitle: "No password, invitation email or secure role is created", size: "modal-lg", body: '<form id="admin-user-form"><div class="form-grid"><div class="field"><label for="admin-user-name">Full name *</label><input class="input" id="admin-user-name" name="name" required value="' + CB.escapeHTML(item.name) + '"></div><div class="field"><label for="admin-user-email">Email *</label><input class="input" id="admin-user-email" name="email" type="email" required value="' + CB.escapeHTML(item.email) + '"></div><div class="field"><label for="admin-user-role">Demo role</label><select class="select" id="admin-user-role" name="role">' + ["Student", "Instructor", "Administrator"].map(function (role) { return '<option ' + (item.role === role ? "selected" : "") + '>' + role + '</option>'; }).join("") + '</select></div><div class="field"><label for="admin-user-faculty">Faculty</label><input class="input" id="admin-user-faculty" name="faculty" value="' + CB.escapeHTML(item.faculty) + '"></div><div class="field"><label for="admin-user-status">Status</label><select class="select" id="admin-user-status" name="status">' + ["Active", "Invited", "Inactive"].map(function (status) { return '<option ' + (item.status === status ? "selected" : "") + '>' + status + '</option>'; }).join("") + '</select></div></div><div class="notice notice-warning mt-2">' + CB.icon("shield") + '<div>This record is editable by anyone with the static file. It is not a trusted permission.</div></div><div class="modal-footer" style="margin:20px -24px -24px"><button type="button" class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" type="submit">' + (user ? "Save user" : "Add user") + '</button></div></form>', onOpen: function (element, close) {
        var form = element.querySelector("#admin-user-form");
        form.addEventListener("submit", function (event) {
          event.preventDefault();
          if (!form.checkValidity()) { form.reportValidity(); return; }
          var data = new FormData(form);
          var email = String(data.get("email")).trim().toLowerCase();
          var duplicate = CBStore.getState().adminUsers.some(function (entry) { return entry.email.toLowerCase() === email && (!user || entry.id !== user.id); });
          if (duplicate) { CB.toast("Duplicate email", "Use a unique email for this local demo record.", "error"); return; }
          CBStore.update(function (next) {
            var record = { name: String(data.get("name")).trim(), email: email, role: String(data.get("role")), faculty: String(data.get("faculty")).trim(), status: String(data.get("status")), userContent: true };
            if (user) {
              var target = next.adminUsers.find(function (entry) { return entry.id === user.id; });
              Object.assign(target, record); logActivity(next, "Updated user " + record.name, null, true);
            } else {
              record.id = "user-" + Date.now(); record.joined = new Date().toISOString().slice(0, 10); next.adminUsers.unshift(record);
              if (record.role === "Student" && !next.registeredProfiles.some(function (profile) { return profile.email === email; })) next.registeredProfiles.push({ name: record.name, email: email });
              logActivity(next, "Created user " + record.name, null, true);
            }
          });
          close(); renderContent(); CB.toast(user ? "User updated" : "User added", "The change exists only in local demonstration data.");
        });
      } });
    }
    function contentModal(type) {
      CB.modal({ title: "Add a local demo " + type.toLowerCase(), subtitle: "Creates an admin metadata record only", body: '<form id="admin-content-form"><div class="field"><label for="admin-content-title">Title *</label><input class="input" id="admin-content-title" name="title" required maxlength="100" placeholder="e.g. ' + (type === "Path" ? "Cybersecurity Foundations" : "Advanced Spreadsheet Modelling") + '"></div><div class="field"><label for="admin-content-status">Initial status</label><select class="select" id="admin-content-status" name="status"><option>Draft</option><option>Published</option><option>Archived</option></select></div><div class="notice notice-warning">' + CB.icon("info") + '<div>This custom record appears in the admin table and activity log. The static student catalogue is not dynamically rebuilt.</div></div><div class="modal-footer" style="margin:20px -24px -24px"><button type="button" class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" type="submit">Create demo record</button></div></form>', onOpen: function (element, close) {
        var form = element.querySelector("#admin-content-form");
        form.addEventListener("submit", function (event) {
          event.preventDefault();
          if (!form.checkValidity()) { form.reportValidity(); return; }
          var data = new FormData(form);
          var title = String(data.get("title")).trim();
          CBStore.update(function (next) { next.adminContent.unshift({ id: "content-" + Date.now(), type: type, title: title, status: String(data.get("status")), updated: new Date().toISOString(), userContent: true }); logActivity(next, "Created " + type.toLowerCase() + " record " + title, null, true); });
          close(); renderContent(); CB.toast(type + " record created", "It is saved as local admin demonstration metadata.");
        });
      } });
    }
    function exportReport() {
      var state = CBStore.getState();
      var rows = [["Name", "Email", "Role", "Faculty", "Status", "Joined"].map(function (label) { return CBLang.t(label); })];
      state.adminUsers.forEach(function (user) {
        /* Names, email addresses and edited faculties are verbatim user data. */
        var faculty = user.userContent ? user.faculty : CBLang.t(user.faculty);
        rows.push([user.name, user.email, CBLang.t(user.role), faculty, CBLang.t(user.status), user.joined]);
      });
      var csv = rows.map(function (row) { return row.map(function (cell) { return '"' + String(cell == null ? "" : cell).replace(/"/g, '""') + '"'; }).join(","); }).join("\n");
      CB.download("careerbridge-admin-users-demo.csv", csv, "text/csv;charset=utf-8");
      CB.toast("Admin report downloaded", "The CSV contains local demo user records only.");
    }

    root.addEventListener("input", CB.debounce(function (event) {
      var id = event.target.id;
      if (id === "admin-user-search") { filters.userQuery = event.target.value; preserveFocus(id, renderContent); }
      if (id === "admin-content-search") { filters.contentQuery = event.target.value; preserveFocus(id, renderContent); }
    }, 160));
    root.addEventListener("change", function (event) {
      if (event.target.id === "admin-role-filter") { filters.role = event.target.value; renderContent(); }
      if (event.target.id === "admin-status-filter") { filters.status = event.target.value; renderContent(); }
    });
    root.addEventListener("click", function (event) {
      var tab = event.target.closest("[data-admin-tab]");
      if (tab) { setTab(tab.dataset.adminTab); return; }
      var edit = event.target.closest("[data-edit-user]");
      if (edit) { userModal(edit.dataset.editUser); return; }
      var toggleUser = event.target.closest("[data-toggle-user]");
      if (toggleUser) {
        var id = toggleUser.dataset.toggleUser;
        CBStore.update(function (state) { var user = state.adminUsers.find(function (entry) { return entry.id === id; }); if (user) { user.status = user.status === "Active" ? "Inactive" : "Active"; logActivity(state, (user.status === "Active" ? "Activated " : "Deactivated ") + user.name, null, user.userContent); } });
        renderContent(); CB.toast("User status updated", "The local demo record was changed."); return;
      }
      var toggleContent = event.target.closest("[data-content-toggle]");
      if (toggleContent) {
        var key = toggleContent.dataset.contentToggle;
        var type = toggleContent.dataset.contentType;
        var title = toggleContent.dataset.contentTitle;
        CBStore.update(function (state) {
          var record = key.indexOf("content-") === 0 ? state.adminContent.find(function (entry) { return entry.id === key; }) : state.adminContent.find(function (entry) { return entry.type === type && entry.title === title; });
          var current = record ? record.status : "Published";
          if (record) record.status = current === "Published" ? "Draft" : "Published";
          else { record = { id: "content-" + Date.now(), type: type, title: title, status: current === "Published" ? "Draft" : "Published", updated: new Date().toISOString() }; state.adminContent.push(record); }
          record.updated = new Date().toISOString();
          logActivity(state, (record.status === "Published" ? "Published " : "Unpublished ") + title, null, record.userContent);
        });
        renderContent(); CB.toast("Publishing status updated", "Only the local admin metadata changed."); return;
      }
      var action = event.target.closest("[data-admin-action]");
      if (!action) return;
      var name = action.dataset.adminAction;
      if (name === "add-user") userModal();
      if (name === "add-path") contentModal("Path");
      if (name === "add-course") contentModal("Course");
      if (name === "export-report") exportReport();
      if (name === "export-log") { CB.download("careerbridge-admin-activity-demo.json", JSON.stringify(CBStore.getState().activityLog, null, 2)); CB.toast("Activity log exported", "The local audit-style demo log was downloaded."); }
      if (name === "clear-user-filters") { filters.userQuery = ""; filters.role = "All roles"; filters.status = "All statuses"; renderContent(); }
    });
    root.addEventListener("keydown", function (event) {
      var tab = event.target.closest(".tab[data-admin-tab]");
      if (!tab || ["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(event.key) === -1) return;
      var buttons = Array.from(root.querySelectorAll(".tab[data-admin-tab]"));
      var index = buttons.indexOf(tab);
      var forwardKey = document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      var nextIndex = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (index + (event.key === forwardKey ? 1 : -1) + buttons.length) % buttons.length;
      event.preventDefault();
      setTab(buttons[nextIndex].dataset.adminTab);
      root.querySelector('.tab[data-admin-tab="' + buttons[nextIndex].dataset.adminTab + '"]').focus();
    });
    renderShell();
  }

  function initInstructor() {
    var root = document.getElementById("instructor-root");
    if (!root) return;
    var activeTab = "overview";
    var selectedId = CBStore.getState().submissions[0] ? CBStore.getState().submissions[0].id : null;
    var studentQuery = "";
    var courseFilter = "All courses";
    var titles = { overview: ["Instructor overview", "Course activity, student progress and feedback priorities"], progress: ["Student progress", "Explore local demonstration learning records"], submissions: ["Project submissions", "Review evidence and leave structured demo feedback"] };
    function renderShell() {
      root.innerHTML = '<div class="role-banner">' + CB.icon("alert") + '<div><strong>Instructor demonstration only.</strong> Feedback is stored locally; there is no real multi-user synchronization or secure instructor permission.</div></div><div class="page-heading"><div><span class="eyebrow">Teaching workspace</span><h1 id="instructor-heading">' + titles[activeTab][0] + '</h1><p id="instructor-subheading">' + titles[activeTab][1] + '</p></div><div class="page-heading-actions"><button class="btn btn-secondary" data-instructor-action="export">' + CB.icon("download", "icon-sm") + 'Export feedback</button><a class="btn btn-primary" href="' + CB.url("courses.html") + '">' + CB.icon("book", "icon-sm") + 'View courses</a></div></div><div class="tabs admin-tabs" role="tablist" aria-label="Instructor sections">' + [["overview", "Overview"], ["progress", "Student progress"], ["submissions", "Project submissions"]].map(function (tab) { return '<button class="tab ' + (activeTab === tab[0] ? "active" : "") + '" data-instructor-tab="' + tab[0] + '" role="tab" id="instructor-tab-' + tab[0] + '" aria-controls="instructor-content" aria-selected="' + (activeTab === tab[0]) + '">' + tab[1] + '</button>'; }).join("") + '</div><div id="instructor-content"></div>';
      renderContent();
    }
    function statsHTML() {
      var state = CBStore.getState();
      var pending = state.submissions.filter(function (item) { return item.status === "Pending"; }).length;
      var reviewed = state.submissions.filter(function (item) { return typeof item.grade === "number"; });
      var average = reviewed.length ? Math.round(reviewed.reduce(function (sum, item) { return sum + item.grade; }, 0) / reviewed.length) : 0;
      return '<div class="admin-stat-grid"><div class="stat-card"><div class="stat-card-top"><span class="stat-card-icon">' + CB.icon("book") + '</span></div><div class="stat-card-value"><strong>4</strong></div><p>Demo courses assigned</p></div><div class="stat-card"><div class="stat-card-top"><span class="stat-card-icon purple">' + CB.icon("users") + '</span></div><div class="stat-card-value"><strong>' + state.adminUsers.filter(function (user) { return user.role === "Student"; }).length + '</strong></div><p>Local student records</p></div><div class="stat-card"><div class="stat-card-top"><span class="stat-card-icon orange">' + CB.icon("clipboard") + '</span></div><div class="stat-card-value"><strong>' + pending + '</strong></div><p>Submissions awaiting review</p></div><div class="stat-card"><div class="stat-card-top"><span class="stat-card-icon green">' + CB.icon("award") + '</span></div><div class="stat-card-value"><strong>' + (average || "—") + (average ? "%" : "") + '</strong></div><p>Average reviewed grade</p></div></div>';
    }
    function submissionRows(limit) {
      var submissions = CBStore.getState().submissions.slice(0, limit || 10);
      return submissions.map(function (submission) { return '<button class="list-row w-full" style="border-top:0;border-right:0;border-left:0;background:transparent;text-align:left" data-open-submission="' + submission.id + '"><span class="list-row-icon">' + CB.icon("file-text", "icon-sm") + '</span><span class="list-row-content"><strong>' + CB.escapeHTML(submission.project) + '</strong><small>' + CB.escapeHTML(submission.student + " · " + submission.course) + '</small></span>' + CB.statusBadge(submission.status) + CB.icon("chevron-right", "icon-sm") + '</button>'; }).join("");
    }
    function overviewHTML() {
      var demoCourses = [
        { id: "web-development", students: 28, progress: 68 }, { id: "professional-english", students: 34, progress: 82 }, { id: "data-analysis", students: 21, progress: 54 }, { id: "ui-ux-design", students: 18, progress: 91 }
      ];
      return statsHTML() + '<div class="admin-grid"><div class="stack"><section class="dashboard-card"><div class="card-head"><div><h2>Course overview</h2><p>Illustrative completion and enrolment data</p></div><button class="btn-link" data-instructor-tab="progress">Student progress</button></div>' + demoCourses.map(function (entry) { var item = CBData.getPath(entry.id); return '<div class="course-overview-row"><div><strong>' + CB.escapeHTML(item.title) + '</strong><small>' + entry.students + ' demo students</small></div><div><div class="progress-label"><span>Average progress</span><strong>' + entry.progress + '%</strong></div><div class="progress"><i style="width:' + entry.progress + '%"></i></div></div><a class="btn btn-sm btn-secondary" href="' + CB.url("path-details.html?id=" + item.id) + '">Open</a></div>'; }).join("") + '</section><section class="dashboard-card"><div class="card-head"><div><h2>Recent submissions</h2><p>Select one to review and feedback</p></div><button class="btn-link" data-instructor-tab="submissions">View all</button></div>' + submissionRows(4) + '</section></div><aside class="stack"><section class="dashboard-card"><div class="card-head"><div><h2>Feedback priority</h2><p>Oldest pending demo work</p></div></div>' + CBStore.getState().submissions.filter(function (item) { return item.status === "Pending"; }).slice(0, 3).map(function (item) { return '<div class="recommendation-card"><span class="list-row-icon">' + CB.icon("clock", "icon-sm") + '</span><div><strong>' + CB.escapeHTML(item.project) + '</strong><p>' + CB.escapeHTML(item.student) + ' · ' + CB.relativeDate(item.submitted) + '</p><a href="' + CB.url("instructor.html") + '" data-open-submission="' + item.id + '">Review submission →</a></div></div>'; }).join("") + '</section><section class="dashboard-card"><div class="card-head"><h2>Review workload</h2></div>' + barChart([3, 5, 2, 6, 4, 2, 1], ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]) + '<p class="tiny muted mt-2">Illustrative submissions per day; not live analytics.</p></section><div class="notice">' + CB.icon("message") + '<div>Use specific, kind and evidence-linked feedback. Saved comments remain in this browser only.</div></div></aside></div>';
    }
    function progressHTML() {
      var state = CBStore.getState();
      var students = state.adminUsers.filter(function (user) { return user.role === "Student"; });
      var query = studentQuery.toLowerCase();
      var filtered = students.filter(function (student, index) {
        var course = ["Web Development", "Data Analysis", "Digital Marketing", "UI/UX Design"][index % 4];
        var haystack = window.CBLang ? CBLang.searchText([student.name, student.email, course]) : [student.name, student.email, course].join(" ");
        return (!query || haystack.toLowerCase().indexOf(query) !== -1) && (courseFilter === "All courses" || course === courseFilter);
      });
      return '<section class="dashboard-card"><div class="admin-table-toolbar"><div class="search-box">' + CB.icon("search") + '<input class="input" id="instructor-student-search" type="search" value="' + CB.escapeHTML(studentQuery) + '" placeholder="Search students…" aria-label="Search student progress"></div><select class="select" id="instructor-course-filter" aria-label="Filter courses">' + ["All courses", "Web Development", "Data Analysis", "Digital Marketing", "UI/UX Design"].map(function (course) { return '<option ' + (courseFilter === course ? "selected" : "") + '>' + course + '</option>'; }).join("") + '</select></div><div class="table-wrap"><table class="table"><thead><tr><th>Student</th><th>Demo course</th><th>Progress</th><th>Last active</th><th>Status</th><th></th></tr></thead><tbody>' + filtered.map(function (student) { var originalIndex = students.indexOf(student); var course = ["Web Development", "Data Analysis", "Digital Marketing", "UI/UX Design"][originalIndex % 4]; var value = [67, 54, 82, 91][originalIndex % 4]; return '<tr><td><div class="table-person"><span class="avatar avatar-sm avatar-blue">' + CB.escapeHTML(CB.initials(student.name)) + '</span><div><strong data-user-name dir="auto">' + CB.escapeHTML(student.name) + '</strong><small data-user-email dir="ltr">' + CB.escapeHTML(student.email) + '</small></div></div></td><td>' + course + '</td><td style="min-width:150px"><div class="progress-label"><span>' + value + '%</span></div><div class="progress"><i style="width:' + value + '%"></i></div></td><td>' + CB.relativeDate(Date.now() - (originalIndex + 1) * 86400000) + '</td><td>' + CB.statusBadge(value === 100 ? "Completed" : "In progress") + '</td><td><button class="btn btn-sm btn-secondary" data-instructor-tab="submissions">Submissions</button></td></tr>'; }).join("") + '</tbody></table></div>' + (!filtered.length ? '<div class="mt-3">' + CB.emptyState("No students match", "Try a different name or course filter.", "", "users") + '</div>' : "") + '</section>';
    }
    function submissionsHTML() {
      var state = CBStore.getState();
      var selected = state.submissions.find(function (item) { return item.id === selectedId; }) || state.submissions[0];
      if (!selected) return CB.emptyState("No submissions", "Demo project submissions will appear here.", "", "clipboard");
      selectedId = selected.id;
      var rubric = selected.rubric || { clarity: 20, evidence: 20, technical: 20, reflection: 20 };
      return '<div class="submission-layout"><section class="dashboard-card"><div class="card-head"><div><h2>Submission queue</h2><p>' + state.submissions.length + ' local demo records</p></div></div><div class="submission-list">' + state.submissions.map(function (item) { return '<button class="submission-item ' + (item.id === selected.id ? "active" : "") + '" data-submission-id="' + item.id + '"><div class="spread"><strong>' + CB.escapeHTML(item.project) + '</strong>' + CB.statusBadge(item.status) + '</div><small>' + CB.escapeHTML(item.student) + ' · ' + CB.escapeHTML(item.course) + '</small><small style="display:block">' + CB.relativeDate(item.submitted) + '</small></button>'; }).join("") + '</div></section><section class="dashboard-card"><div class="card-head"><div><span class="badge badge-blue">' + CB.escapeHTML(selected.course) + '</span><h2 class="mt-2">' + CB.escapeHTML(selected.project) + '</h2><p>' + CB.escapeHTML(selected.student) + ' · Submitted ' + CB.formatDate(selected.submitted) + '</p></div>' + CB.statusBadge(selected.status) + '</div><div class="notice mb-3">' + CB.icon("file-text") + '<div><strong>Student note</strong><br>' + CB.escapeHTML(selected.note) + '</div></div><p class="small"><strong>Evidence link:</strong> <a class="btn-link" href="' + CB.escapeHTML(selected.url) + '" target="_blank" rel="noopener noreferrer">Open external demo evidence' + CB.icon("external", "icon-sm") + '</a></p><hr class="divider"><h3 class="mb-3">Structured review rubric</h3><p class="tiny muted">Score each criterion from 0–25. The total is calculated in this browser.</p>' + [["clarity", "Clarity & communication"], ["evidence", "Evidence & process"], ["technical", "Technical / practical quality"], ["reflection", "Reflection & next steps"]].map(function (criterion) { return '<div class="rubric-row"><label for="rubric-' + criterion[0] + '">' + criterion[1] + '</label><input class="input" id="rubric-' + criterion[0] + '" data-rubric="' + criterion[0] + '" type="number" min="0" max="25" value="' + CB.escapeHTML(rubric[criterion[0]]) + '" aria-label="' + criterion[1] + ' score out of 25"></div>'; }).join("") + '<div class="spread mt-3"><strong>Total demo grade</strong><span class="badge badge-blue" id="rubric-total">' + (typeof selected.grade === "number" ? selected.grade : 80) + ' / 100</span></div><hr class="divider"><div class="form-grid"><div class="field"><label for="review-status">Review status</label><select class="select" id="review-status">' + ["Pending", "Reviewed", "Needs revision"].map(function (status) { return '<option ' + (selected.status === status ? "selected" : "") + '>' + status + '</option>'; }).join("") + '</select></div></div><div class="field"><label for="feedback-input">Written feedback *</label><textarea class="textarea" id="feedback-input" rows="5" minlength="10" placeholder="Highlight what works, what needs improvement and a clear next step…">' + CB.escapeHTML(selected.feedback) + '</textarea><span class="field-hint">Minimum 10 characters. Feedback saves locally and is not sent to another user.</span></div><div class="button-row"><button class="btn btn-primary" data-instructor-action="save-feedback">' + CB.icon("send", "icon-sm") + 'Save review</button><span class="tiny muted">Last saved: ' + (selected.reviewedAt ? CB.formatDate(selected.reviewedAt) : "Not yet reviewed") + '</span></div></section></div>';
    }
    function renderContent() {
      var holder = document.getElementById("instructor-content");
      if (!holder) return;
      holder.setAttribute("role", "tabpanel");
      holder.setAttribute("aria-labelledby", "instructor-tab-" + activeTab);
      holder.innerHTML = activeTab === "overview" ? overviewHTML() : activeTab === "progress" ? progressHTML() : submissionsHTML();
      protectAdminUserContent(holder);
      document.getElementById("instructor-heading").textContent = titles[activeTab][0];
      document.getElementById("instructor-subheading").textContent = titles[activeTab][1];
      document.querySelectorAll("[data-instructor-tab]").forEach(function (button) { if (!button.classList.contains("tab")) return; var active = button.dataset.instructorTab === activeTab; button.classList.toggle("active", active); button.setAttribute("aria-selected", String(active)); button.tabIndex = active ? 0 : -1; });
    }
    function setTab(tab, submissionId) {
      if (!titles[tab]) return;
      activeTab = tab;
      if (submissionId) selectedId = submissionId;
      renderContent();
    }
    function updateRubricTotal() {
      var total = Array.from(root.querySelectorAll("[data-rubric]")).reduce(function (sum, input) { return sum + Math.max(0, Math.min(25, Number(input.value) || 0)); }, 0);
      var holder = document.getElementById("rubric-total");
      if (holder) holder.textContent = total + " / 100";
    }
    root.addEventListener("input", function (event) {
      if (event.target.dataset.rubric) updateRubricTotal();
      if (event.target.id === "instructor-student-search") {
        studentQuery = event.target.value;
        clearTimeout(root._searchTimer);
        root._searchTimer = setTimeout(function () { renderContent(); var input = document.getElementById("instructor-student-search"); if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); } }, 180);
      }
    });
    root.addEventListener("change", function (event) { if (event.target.id === "instructor-course-filter") { courseFilter = event.target.value; renderContent(); } });
    root.addEventListener("click", function (event) {
      var open = event.target.closest("[data-open-submission]");
      if (open) { event.preventDefault(); setTab("submissions", open.dataset.openSubmission); return; }
      var tab = event.target.closest("[data-instructor-tab]");
      if (tab) { setTab(tab.dataset.instructorTab); return; }
      var submission = event.target.closest("[data-submission-id]");
      if (submission) { selectedId = submission.dataset.submissionId; renderContent(); return; }
      var action = event.target.closest("[data-instructor-action]");
      if (!action) return;
      if (action.dataset.instructorAction === "export") { downloadSubmissions(); return; }
      if (action.dataset.instructorAction === "save-feedback") {
        var feedback = document.getElementById("feedback-input");
        var status = document.getElementById("review-status");
        var rubricInputs = Array.from(root.querySelectorAll("[data-rubric]"));
        if (!feedback.value.trim() || feedback.value.trim().length < 10) { feedback.setAttribute("aria-invalid", "true"); feedback.focus(); CB.toast("Written feedback required", "Add at least 10 characters with a useful next step.", "error"); return; }
        var invalid = rubricInputs.some(function (input) { return input.value === "" || Number(input.value) < 0 || Number(input.value) > 25; });
        if (invalid) { CB.toast("Check rubric scores", "Every criterion needs a score from 0 to 25.", "error"); return; }
        feedback.removeAttribute("aria-invalid");
        var rubric = {};
        rubricInputs.forEach(function (input) { rubric[input.dataset.rubric] = Number(input.value); });
        var grade = Object.keys(rubric).reduce(function (sum, key) { return sum + rubric[key]; }, 0);
        CBStore.update(function (state) {
          var target = state.submissions.find(function (item) { return item.id === selectedId; });
          if (!target) return;
          target.feedback = feedback.value.trim(); target.status = status.value; target.rubric = rubric; target.grade = grade; target.reviewedAt = new Date().toISOString(); target.userContent = true;
          logActivity(state, "Reviewed " + target.project + " for " + target.student, "Demo Instructor", target.userContent);
          if (target.student === state.user.name) state.notifications.unshift({ id: "n-" + Date.now(), title: "Demo feedback saved", text: target.project + " · " + grade + "/100", date: new Date().toISOString(), read: false, icon: "message", link: "instructor.html" });
        });
        renderContent(); CB.toast("Review saved locally", "Feedback, status and the calculated demo grade were updated. No message was sent.");
      }
    });
    root.addEventListener("keydown", function (event) {
      var tab = event.target.closest(".tab[data-instructor-tab]");
      if (!tab || ["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(event.key) === -1) return;
      var buttons = Array.from(root.querySelectorAll(".tab[data-instructor-tab]"));
      var index = buttons.indexOf(tab);
      var forwardKey = document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      var nextIndex = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (index + (event.key === forwardKey ? 1 : -1) + buttons.length) % buttons.length;
      event.preventDefault();
      setTab(buttons[nextIndex].dataset.instructorTab);
      root.querySelector('.tab[data-instructor-tab="' + buttons[nextIndex].dataset.instructorTab + '"]').focus();
    });
    renderShell();
  }

  document.addEventListener("DOMContentLoaded", function () { initAdmin(); initInstructor(); });
}());
