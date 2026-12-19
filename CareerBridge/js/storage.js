/* Local-only demonstration persistence. Never store passwords or trusted permissions here. */
(function () {
  "use strict";
  var STATE_KEY = "careerbridge.state.v1";
  var SESSION_KEY = "careerbridge.session.v1";
  var LOCAL_SESSION_KEY = "careerbridge.session.local.v1";
  var memory = {};
  var cache = null;

  function read(storage, key) {
    try { return storage.getItem(key); } catch (error) { return memory[key] || null; }
  }
  function write(storage, key, value) {
    memory[key] = value;
    try { storage.setItem(key, value); return true; } catch (error) { return false; }
  }
  function remove(storage, key) {
    delete memory[key];
    try { storage.removeItem(key); } catch (error) { /* no-op */ }
  }
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function isoDaysAgo(days, hour) {
    var date = new Date();
    date.setDate(date.getDate() - days);
    if (typeof hour === "number") date.setHours(hour, 20, 0, 0);
    return date.toISOString();
  }
  function defaults() {
    return {
      version: 1,
      user: {
        name: "Yasmine Benali",
        email: "yasmine@example.com",
        university: "University of Bordj Bou Arréridj",
        faculty: "Faculty of Languages",
        speciality: "English Language",
        graduationYear: "2027",
        interests: ["Web Development", "UI/UX Design", "Professional English"],
        goal: "Build practical digital skills and prepare for an international junior role.",
        experience: "beginner",
        bio: "Languages graduate-to-be exploring how clear communication and thoughtful design can solve real problems. Currently building front-end foundations through guided projects.",
        phone: "+213 555 010 240",
        location: "Bordj Bou Arréridj, Algeria",
        website: "https://example.com/"
      },
      registeredProfiles: [
        { name: "Yasmine Benali", email: "yasmine@example.com" },
        { name: "Demo Student", email: "demo@careerbridge.test" }
      ],
      enrolled: ["web-development", "professional-english"],
      savedPaths: ["data-analysis"],
      progress: {
        "web-development": { completed: ["web-development-m1-l1", "web-development-m1-l2", "web-development-m2-l1", "web-development-m2-l2"], current: "web-development-m3-l1" },
        "professional-english": { completed: ["professional-english-m1-l1", "professional-english-m1-l2"], current: "professional-english-m2-l1" }
      },
      lessonDrafts: {},
      lessonQuizzes: {
        "web-development-m1-l2": { score: 100, passed: true, date: isoDaysAgo(4) }
      },
      quizScores: [
        { id: "q1", title: "HTML & semantic structure", skill: "Web Development", score: 90, date: isoDaysAgo(2) },
        { id: "q2", title: "Workplace communication", skill: "Professional English", score: 80, date: isoDaysAgo(5) },
        { id: "q3", title: "CSS layout foundations", skill: "Web Development", score: 75, date: isoDaysAgo(8) }
      ],
      assessments: [],
      activities: [
        { id: "a1", type: "lesson", text: "Completed CSS layout foundations", detail: "Web Development · Module 2", date: isoDaysAgo(0, 9) },
        { id: "a2", type: "quiz", text: "Scored 90% on HTML & semantic structure", detail: "Quiz result saved locally", date: isoDaysAgo(2, 16) },
        { id: "a3", type: "project", text: "Updated Accessible Landing Page project", detail: "Portfolio · Ready for review", date: isoDaysAgo(3, 11) },
        { id: "a4", type: "enrollment", text: "Enrolled in Professional English", detail: "Faculty-independent learning path", date: isoDaysAgo(6, 10) }
      ],
      projects: [
        { id: "project-1", title: "Accessible Landing Page", problem: "Create a clear, keyboard-friendly landing page for a student club.", description: "A responsive landing page built with semantic HTML, modern CSS and vanilla JavaScript. Includes visible focus states and a reduced-motion experience.", technologies: ["HTML5", "CSS3", "JavaScript"], link: "https://example.com/", status: "Completed", course: "Web Development", featured: true, result: "Improved keyboard navigation and achieved a fully responsive layout." },
        { id: "project-2", title: "Campus Welcome Email", problem: "Write a concise welcome message for new international students.", description: "A professional English writing exercise focused on audience, tone, structure and a clear call to action.", technologies: ["Professional English", "Copywriting"], link: "https://example.com/", status: "In review", course: "Professional English", featured: true, result: "Draft completed; instructor feedback is pending in this demo." }
      ],
      skills: [
        { id: "skill-1", name: "HTML & CSS", level: "Developing", evidence: "Accessible Landing Page" },
        { id: "skill-2", name: "JavaScript basics", level: "Developing", evidence: "Interactive course exercises" },
        { id: "skill-3", name: "Professional writing", level: "Intermediate", evidence: "Campus Welcome Email" },
        { id: "skill-4", name: "UI foundations", level: "Beginner", evidence: "Design critique exercises" }
      ],
      certificates: [
        { id: "cert-1", title: "Digital Literacy Essentials", issuer: "CareerBridge Demo", date: "2026-11-28", code: "CB-DEMO-1048", courseId: "digital-literacy" },
        { id: "cert-2", title: "Communication Foundations", issuer: "CareerBridge Demo", date: "2026-12-12", code: "CB-DEMO-1092", courseId: "professional-english" }
      ],
      portfolio: { about: "Languages graduate-to-be exploring how clear communication and thoughtful design can solve real problems. Currently building front-end foundations through guided projects.", visibility: "private" },
      cv: {
        template: "modern",
        fullName: "Yasmine Benali",
        title: "Aspiring Front-end Developer",
        email: "yasmine@example.com",
        phone: "+213 555 010 240",
        location: "Bordj Bou Arréridj, Algeria",
        website: "https://example.com/",
        summary: "Motivated languages student with growing front-end and professional communication skills. Experienced in building responsive, accessible practice projects and explaining design decisions clearly. Seeking a junior opportunity where I can contribute, learn and deliver measurable value.",
        education: [{ id: "edu-1", degree: "BA in English Language", school: "University of Bordj Bou Arréridj", start: "2023", end: "2027", description: "Focus on professional communication, linguistics and intercultural studies." }],
        skills: ["HTML5", "CSS3", "JavaScript basics", "Professional writing", "UI foundations"],
        languages: [{ id: "lang-1", name: "Arabic", level: "Native" }, { id: "lang-2", name: "English", level: "Professional" }, { id: "lang-3", name: "French", level: "Intermediate" }],
        projectIds: ["project-1", "project-2"],
        certificateIds: ["cert-1", "cert-2"]
      },
      submissions: [
        { id: "sub-1", student: "Yasmine Benali", email: "yasmine@example.com", course: "Web Development", project: "Accessible Landing Page", submitted: isoDaysAgo(1), status: "Pending", url: "https://example.com/", note: "Please review keyboard navigation and mobile spacing.", feedback: "", grade: null },
        { id: "sub-2", student: "Omar Haddad", email: "omar@example.com", course: "Data Analysis", project: "City Transport Dashboard", submitted: isoDaysAgo(2), status: "Pending", url: "https://example.com/", note: "Includes data cleaning notes and three charts.", feedback: "", grade: null },
        { id: "sub-3", student: "Lina Mansouri", email: "lina@example.com", course: "Digital Marketing", project: "Campus Club Campaign", submitted: isoDaysAgo(4), status: "Needs revision", url: "https://example.com/", note: "Campaign brief and sample content calendar.", feedback: "Strong audience definition. Add a measurable conversion goal and revise week two.", grade: 72 },
        { id: "sub-4", student: "Adam Kaci", email: "adam@example.com", course: "UI/UX Design", project: "Library Booking Flow", submitted: isoDaysAgo(6), status: "Reviewed", url: "https://example.com/", note: "Wireframes, usability notes and final prototype.", feedback: "Clear flow and useful usability evidence. Document how you resolved the two accessibility issues.", grade: 88 }
      ],
      adminUsers: [
        { id: "user-1", name: "Yasmine Benali", email: "yasmine@example.com", role: "Student", faculty: "Languages", status: "Active", joined: "2026-09-14" },
        { id: "user-2", name: "Omar Haddad", email: "omar@example.com", role: "Student", faculty: "Informatics", status: "Active", joined: "2026-09-18" },
        { id: "user-3", name: "Lina Mansouri", email: "lina@example.com", role: "Student", faculty: "Business", status: "Active", joined: "2026-10-02" },
        { id: "user-4", name: "Adam Kaci", email: "adam@example.com", role: "Student", faculty: "Informatics", status: "Invited", joined: "2026-10-11" },
        { id: "user-5", name: "Dr. Sarah Chen", email: "sarah@example.com", role: "Instructor", faculty: "Languages", status: "Active", joined: "2026-08-20" },
        { id: "user-6", name: "Mehdi Bouaziz", email: "mehdi@example.com", role: "Administrator", faculty: "Platform", status: "Active", joined: "2026-08-01" }
      ],
      adminContent: [
        { id: "content-1", type: "Path", title: "Web Development", status: "Published", updated: isoDaysAgo(1) },
        { id: "content-2", type: "Path", title: "Professional English", status: "Published", updated: isoDaysAgo(2) },
        { id: "content-3", type: "Course", title: "Data Analysis", status: "Published", updated: isoDaysAgo(3) },
        { id: "content-4", type: "Course", title: "Translation & Localisation", status: "Draft", updated: isoDaysAgo(4) },
        { id: "content-5", type: "Path", title: "Human Resources", status: "Published", updated: isoDaysAgo(5) }
      ],
      activityLog: [
        { id: "log-1", action: "Published Web Development path", actor: "Mehdi Bouaziz", date: isoDaysAgo(0, 10) },
        { id: "log-2", action: "Reviewed Library Booking Flow", actor: "Dr. Sarah Chen", date: isoDaysAgo(1, 15) },
        { id: "log-3", action: "Created Digital Marketing draft", actor: "Dr. Sarah Chen", date: isoDaysAgo(2, 12) },
        { id: "log-4", action: "Invited Adam Kaci", actor: "Mehdi Bouaziz", date: isoDaysAgo(3, 9) }
      ],
      notifications: [
        { id: "n1", title: "Feedback is ready", text: "Your Communication Foundations demo certificate was updated.", date: isoDaysAgo(0, 9), read: false, icon: "award", link: "portfolio.html" },
        { id: "n2", title: "Continue your learning", text: "Your next Web Development lesson is ready.", date: isoDaysAgo(1, 14), read: false, icon: "book", link: "lesson.html?path=web-development" },
        { id: "n3", title: "New recommendation", text: "Explore Data Analysis based on your interests.", date: isoDaysAgo(3, 11), read: true, icon: "sparkles", link: "path-details.html?id=data-analysis" }
      ],
      preferences: { emailUpdates: true, projectFeedback: true, weeklyDigest: false }
    };
  }

  function isObject(value) { return value && typeof value === "object" && !Array.isArray(value); }
  function merge(base, saved) {
    if (!isObject(saved)) return clone(base);
    var output = clone(base);
    Object.keys(saved).forEach(function (key) {
      if (isObject(output[key]) && isObject(saved[key])) output[key] = merge(output[key], saved[key]);
      else output[key] = clone(saved[key]);
    });
    return output;
  }
  function protectLegacyUserContent(base, saved, state) {
    if (!saved || typeof saved !== "object") return;
    ["projects", "skills", "certificates", "adminUsers", "adminContent"].forEach(function (collection) {
      var seedIds = new Set((base[collection] || []).map(function (entry) { return entry.id; }));
      (saved[collection] || []).forEach(function (entry) {
        if (!entry || seedIds.has(entry.id)) return;
        var target = (state[collection] || []).find(function (item) { return item.id === entry.id; });
        if (target) target.userContent = true;
      });
    });
    if (saved.user) {
      var userChanged = Object.keys(base.user).some(function (key) { return key !== "userContent" && JSON.stringify(saved.user[key]) !== JSON.stringify(base.user[key]); });
      if (userChanged) state.user.userContent = true;
    }
    if (saved.portfolio && saved.portfolio.about !== base.portfolio.about) state.portfolio.userContent = true;
    if (saved.cv) {
      var textFields = ["fullName", "title", "email", "phone", "location", "website", "summary", "education", "skills", "languages"];
      if (textFields.some(function (key) { return JSON.stringify(saved.cv[key]) !== JSON.stringify(base.cv[key]); })) state.cv.userContent = true;
    }
    (saved.submissions || []).forEach(function (entry) {
      var original = (base.submissions || []).find(function (item) { return item.id === entry.id; });
      var target = (state.submissions || []).find(function (item) { return item.id === entry.id; });
      if (original && target && (entry.feedback !== original.feedback || entry.note !== original.note)) target.userContent = true;
    });
    var activityIds = new Set((base.activities || []).map(function (entry) { return entry.id; }));
    (saved.activities || []).forEach(function (entry) {
      if (entry.type !== "portfolio" || activityIds.has(entry.id)) return;
      var target = (state.activities || []).find(function (item) { return item.id === entry.id; });
      if (target) target.userContent = true;
    });
  }
  function getState(force) {
    if (cache && !force) return cache;
    var saved = null;
    var raw = read(localStorage, STATE_KEY);
    try { saved = JSON.parse(raw || "null"); } catch (error) { saved = null; }
    var base = defaults();
    cache = merge(base, saved || {});
    protectLegacyUserContent(base, saved, cache);
    /* Seed the pre-filled demo on first use so persistence is inspectable immediately. */
    if (!saved) write(localStorage, STATE_KEY, JSON.stringify(cache));
    return cache;
  }
  function saveState(next) {
    cache = next;
    var ok = write(localStorage, STATE_KEY, JSON.stringify(next));
    document.dispatchEvent(new CustomEvent("cb:state", { detail: { state: next, persisted: ok } }));
    return ok;
  }
  function update(mutator) {
    var next = clone(getState());
    mutator(next);
    saveState(next);
    return next;
  }
  function reset() {
    cache = defaults();
    saveState(cache);
    remove(sessionStorage, SESSION_KEY);
    remove(localStorage, LOCAL_SESSION_KEY);
    return cache;
  }
  function getSession() {
    var raw = read(sessionStorage, SESSION_KEY) || read(localStorage, LOCAL_SESSION_KEY);
    try { return JSON.parse(raw || "null"); } catch (error) { return null; }
  }
  function setSession(value, remember) {
    remove(sessionStorage, SESSION_KEY);
    remove(localStorage, LOCAL_SESSION_KEY);
    var raw = JSON.stringify(value);
    write(remember ? localStorage : sessionStorage, remember ? LOCAL_SESSION_KEY : SESSION_KEY, raw);
  }
  function clearSession() {
    remove(sessionStorage, SESSION_KEY);
    remove(localStorage, LOCAL_SESSION_KEY);
  }
  function addActivity(type, text, detail) {
    return update(function (state) {
      state.activities.unshift({ id: "activity-" + Date.now(), type: type, text: text, detail: detail || "Saved in this browser", date: new Date().toISOString() });
      state.activities = state.activities.slice(0, 20);
    });
  }

  window.CBStore = {
    keys: { state: STATE_KEY, session: SESSION_KEY, localSession: LOCAL_SESSION_KEY },
    getState: getState,
    saveState: saveState,
    update: update,
    reset: reset,
    getSession: getSession,
    setSession: setSession,
    clearSession: clearSession,
    addActivity: addActivity,
    clone: clone
  };

  window.addEventListener("storage", function (event) {
    if (event.key === STATE_KEY) cache = null;
  });
}());
