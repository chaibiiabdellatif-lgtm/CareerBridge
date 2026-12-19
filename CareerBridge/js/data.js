/* Static demonstration catalogue. No network requests and no hidden correct-answer security. */
(function () {
  "use strict";

  function path(config) {
    return Object.assign({
      faculties: ["All faculties"],
      rating: 4.8,
      students: 1200,
      featured: false,
      level: "Beginner",
      duration: "10 weeks",
      hours: 36,
      color: "#3478f6",
      icon: "book"
    }, config);
  }

  var paths = [
    path({
      id: "web-development", title: "Web Development", category: "Development", level: "Beginner", duration: "12 weeks", hours: 48, rating: 4.9, students: 2840, featured: true, color: "#3478f6", icon: "code",
      description: "Build responsive, accessible websites with HTML, CSS and vanilla JavaScript—one practical release at a time.",
      longDescription: "Go from your first semantic page to a responsive, interactive portfolio project. This faculty-independent track combines concise readings, guided exercises and quizzes with clear evidence of what you can build.",
      skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Accessibility"],
      outcomes: ["Create a semantic, keyboard-accessible web page", "Build responsive layouts with Flexbox and CSS Grid", "Use vanilla JavaScript to respond to user actions", "Publish and explain a portfolio-ready website"],
      modules: [
        { title: "Web foundations", description: "Understand how the browser turns structured content and styles into a usable page.", topics: ["Semantic HTML", "CSS foundations"] },
        { title: "Responsive interfaces", description: "Create layouts that adapt cleanly across screens and input methods.", topics: ["Flexbox & Grid", "Responsive accessibility"] },
        { title: "JavaScript & final build", description: "Add useful interactions, persist interface state and assemble your final project.", topics: ["DOM & events", "Local data & project release"] }
      ],
      finalProject: { title: "Accessible Community Website", description: "Design and build a three-page website for a real or fictional community organisation.", deliverables: ["Responsive pages with semantic HTML", "One tested JavaScript interaction", "Accessibility and browser test notes"] },
      careers: ["Junior Front-end Developer", "Web Content Specialist", "QA Tester"]
    }),
    path({
      id: "data-analysis", title: "Data Analysis", category: "Data", level: "Beginner", duration: "10 weeks", hours: 40, rating: 4.8, students: 2110, featured: true, color: "#8b5cf6", icon: "database",
      description: "Turn messy information into clear findings with spreadsheets, visual thinking and responsible analysis.",
      longDescription: "Learn a practical analysis workflow: frame a question, clean a dataset, explore patterns and communicate uncertainty. Exercises use small demonstration datasets so you can focus on reasoning rather than tool setup.",
      skills: ["Spreadsheets", "Data Cleaning", "Descriptive Statistics", "Data Visualisation", "Storytelling"],
      outcomes: ["Frame a measurable question from a business problem", "Clean and validate a small dataset", "Calculate and interpret descriptive statistics", "Present findings with honest, readable charts"],
      modules: [
        { title: "Questions & data", description: "Move from a vague problem to a structured, answerable analysis plan.", topics: ["Analytical questions", "Data types & sources"] },
        { title: "Prepare & explore", description: "Clean records and use summaries to discover reliable patterns.", topics: ["Data cleaning", "Descriptive statistics"] },
        { title: "Communicate insights", description: "Choose truthful visuals and explain what the evidence does—and does not—show.", topics: ["Data visualisation", "Insight presentation"] }
      ],
      finalProject: { title: "City Services Insight Report", description: "Analyse a supplied demonstration dataset and recommend one actionable improvement.", deliverables: ["Cleaned dataset with change log", "Three purposeful visualisations", "One-page findings and limitations report"] },
      careers: ["Junior Data Analyst", "Operations Analyst", "Research Assistant"]
    }),
    path({
      id: "digital-marketing", title: "Digital Marketing", category: "Marketing", level: "Intermediate", duration: "10 weeks", hours: 38, rating: 4.7, students: 1760, color: "#ec4899", icon: "megaphone",
      description: "Plan audience-first campaigns, create useful content and measure what genuinely improves results.",
      longDescription: "Build a complete small-campaign strategy from audience research to measurement. You will practise writing clear briefs, choosing channels and interpreting demo metrics without vanity-metric shortcuts.",
      skills: ["Audience Research", "Content Strategy", "Social Media", "SEO Basics", "Campaign Analytics"],
      outcomes: ["Define a specific audience and campaign objective", "Create a channel-appropriate content plan", "Set up a simple A/B comparison", "Interpret reach, engagement and conversion metrics"],
      modules: [
        { title: "Strategy & audiences", description: "Connect customer needs, positioning and measurable campaign goals.", topics: ["Audience research", "Campaign objectives"] },
        { title: "Content & channels", description: "Adapt a consistent message to search, social and email contexts.", topics: ["Content planning", "Channel execution"] },
        { title: "Measure & improve", description: "Use controlled comparisons and a focused metric tree to learn from results.", topics: ["Campaign analytics", "A/B testing"] }
      ],
      finalProject: { title: "Student Organisation Campaign", description: "Create a four-week acquisition and engagement campaign for a campus organisation.", deliverables: ["Audience and objective brief", "Content calendar with sample assets", "Measurement plan and demo results review"] },
      careers: ["Digital Marketing Assistant", "Content Coordinator", "Social Media Assistant"]
    }),
    path({
      id: "translation", title: "Translation & Localisation", category: "Languages", level: "Intermediate", duration: "12 weeks", hours: 44, rating: 4.8, students: 980, color: "#14b8a6", icon: "languages",
      description: "Translate with precision, adapt meaning across cultures and build a repeatable quality workflow.",
      longDescription: "Develop a professional approach to translation and localisation. Practise meaning-based drafting, terminology control, editing and cultural adaptation while documenting every important decision.",
      skills: ["Translation", "Localisation", "Terminology", "Editing", "Cultural Adaptation"],
      outcomes: ["Analyse source intent, audience and constraints", "Maintain a consistent terminology record", "Adapt content without losing meaning", "Review a translation against a quality checklist"],
      modules: [
        { title: "Meaning & context", description: "Read beyond words to identify intent, register and audience expectations.", topics: ["Source analysis", "Meaning-based drafting"] },
        { title: "Terms & culture", description: "Make consistent choices and adapt references for a new cultural context.", topics: ["Terminology management", "Cultural localisation"] },
        { title: "Quality & delivery", description: "Edit systematically and deliver a clear, reviewable final translation.", topics: ["Revision workflow", "Quality assurance"] }
      ],
      finalProject: { title: "Localised University Guide", description: "Localise a short university guide for a defined international audience.", deliverables: ["Source and target texts", "Terminology glossary", "Translator's decision and QA log"] },
      careers: ["Junior Translator", "Localisation Assistant", "Language Quality Reviewer"]
    }),
    path({
      id: "professional-english", title: "Professional English", category: "Languages", level: "Beginner", duration: "8 weeks", hours: 32, rating: 4.9, students: 3240, featured: true, color: "#f59e0b", icon: "message",
      description: "Communicate with confidence in emails, meetings, presentations and professional interviews.",
      longDescription: "A dedicated starting pathway for language students and an open elective for every faculty. Build clear, concise workplace communication through model examples, speaking prompts and practical writing tasks.",
      skills: ["Business Email", "Presentation", "Workplace Vocabulary", "Interviewing", "Intercultural Communication"],
      outcomes: ["Write a clear professional email with a purposeful call to action", "Deliver a structured two-minute presentation", "Participate appropriately in a workplace meeting", "Answer interview questions with specific evidence"],
      modules: [
        { title: "Clear written communication", description: "Control tone, structure and clarity across common workplace messages.", topics: ["Professional emails", "Reports & summaries"] },
        { title: "Meetings & presentations", description: "Organise spoken messages and respond constructively to other people.", topics: ["Meeting participation", "Presentation delivery"] },
        { title: "Career communication", description: "Present your experience truthfully and prepare for professional conversations.", topics: ["Interview preparation", "Networking & follow-up"] }
      ],
      finalProject: { title: "Professional Communication Portfolio", description: "Produce a small evidence set showing your workplace communication range.", deliverables: ["One email and one concise report", "Two-minute recorded or written presentation", "Interview response reflection"] },
      careers: ["Customer Success Associate", "Communications Assistant", "International Support Specialist"]
    }),
    path({
      id: "ui-ux-design", title: "UI/UX Design", category: "Design", level: "Beginner", duration: "10 weeks", hours: 40, rating: 4.8, students: 1950, color: "#a855f7", icon: "pen-tool",
      description: "Research user needs, shape intuitive flows and turn ideas into tested, accessible interfaces.",
      longDescription: "Learn a complete beginner-friendly product design process. Move from a problem statement through wireframes and visual design to a usability-tested prototype, with emphasis on reasoning rather than decoration.",
      skills: ["User Research", "Wireframing", "Visual Design", "Prototyping", "Usability Testing"],
      outcomes: ["Synthesise a user need into a clear problem statement", "Create and critique a task-focused user flow", "Design an accessible, consistent interface", "Document usability findings and iterations"],
      modules: [
        { title: "Understand the problem", description: "Use lightweight research to define users, needs and success criteria.", topics: ["User research", "Flows & wireframes"] },
        { title: "Design the experience", description: "Apply hierarchy, consistency and accessibility to interface decisions.", topics: ["Visual foundations", "Interactive prototypes"] },
        { title: "Test & communicate", description: "Evaluate a prototype and explain how evidence changed the design.", topics: ["Usability testing", "Design case studies"] }
      ],
      finalProject: { title: "Service Booking Redesign", description: "Redesign a confusing booking journey for a defined campus service.", deliverables: ["Research and problem brief", "Low- and high-fidelity prototype", "Usability test and iteration log"] },
      careers: ["Junior UI Designer", "UX Research Assistant", "Product Design Intern"]
    }),
    path({
      id: "project-management", title: "Project Management", category: "Business", level: "Intermediate", duration: "8 weeks", hours: 30, rating: 4.7, students: 1420, color: "#6366f1", icon: "clipboard",
      description: "Coordinate scope, people and deadlines with practical planning and clear risk management.",
      longDescription: "Practise the habits that keep a small project moving: defining outcomes, sequencing work, communicating status and responding to risk. Templates are included as editable demo content.",
      skills: ["Scope Planning", "Scheduling", "Risk Management", "Agile Basics", "Stakeholder Communication"],
      outcomes: ["Write a scoped project charter with measurable success criteria", "Build a realistic schedule and responsibility matrix", "Identify and prioritise project risks", "Deliver a concise, useful status report"],
      modules: [
        { title: "Initiate with clarity", description: "Align stakeholders around outcomes, boundaries and responsibilities.", topics: ["Project charters", "Scope & stakeholders"] },
        { title: "Plan the work", description: "Sequence tasks, estimate effort and prepare for uncertainty.", topics: ["Schedules & budgets", "Risk planning"] },
        { title: "Deliver & improve", description: "Monitor progress, communicate changes and capture lessons learned.", topics: ["Agile delivery", "Project reporting"] }
      ],
      finalProject: { title: "University Event Plan", description: "Plan a one-day student event from charter through retrospective.", deliverables: ["Project charter and work breakdown", "Schedule, budget and risk register", "Status report and retrospective"] },
      careers: ["Project Coordinator", "Operations Associate", "Junior Product Owner"]
    }),
    path({
      id: "human-resources", title: "Human Resources", category: "Business", level: "Beginner", duration: "8 weeks", hours: 28, rating: 4.6, students: 860, color: "#f97316", icon: "users",
      description: "Learn fair, people-first foundations for hiring, onboarding and employee support.",
      longDescription: "Explore the employee lifecycle with practical cases on inclusive job design, structured interviews, onboarding and confidential record handling. This is an educational simulation, not legal advice.",
      skills: ["Recruitment", "Onboarding", "Employee Communication", "HR Records", "Inclusive Practice"],
      outcomes: ["Write an inclusive, requirements-based job description", "Design a structured interview question set", "Create a useful first-week onboarding plan", "Handle demonstration HR records responsibly"],
      modules: [
        { title: "People & roles", description: "Connect organisational needs to fair and inclusive role design.", topics: ["HR foundations", "Inclusive recruitment"] },
        { title: "Supporting employees", description: "Create clear expectations and a welcoming early experience.", topics: ["Onboarding", "Employee communication"] },
        { title: "Responsible administration", description: "Balance useful records with privacy, fairness and escalation.", topics: ["HR records", "Policy & escalation"] }
      ],
      finalProject: { title: "Hiring & Onboarding Kit", description: "Prepare a fair hiring and first-week onboarding pack for a junior role.", deliverables: ["Job description and interview rubric", "Onboarding schedule", "Privacy and record-handling checklist"] },
      careers: ["HR Assistant", "Recruitment Coordinator", "People Operations Intern"]
    }),
    path({
      id: "it-support", title: "IT Support", category: "IT", level: "Beginner", duration: "10 weeks", hours: 36, rating: 4.7, students: 1580, color: "#06b6d4", icon: "headset",
      description: "Diagnose common technology issues and communicate calm, secure user support.",
      longDescription: "Build a methodical support workflow across devices, networks, accounts and security. Practice scenarios emphasise diagnosis, documentation and respectful communication rather than memorising fixes.",
      skills: ["Troubleshooting", "Operating Systems", "Networks", "Cybersecurity", "Technical Support"],
      outcomes: ["Reproduce and isolate a reported technical issue", "Use a safe, logical troubleshooting sequence", "Explain a solution in non-technical language", "Document a support case and security concern"],
      modules: [
        { title: "Support fundamentals", description: "Gather useful information and establish a safe diagnostic process.", topics: ["Support workflow", "Hardware & operating systems"] },
        { title: "Systems & networks", description: "Investigate common connectivity, account and software problems.", topics: ["Network basics", "Accounts & software"] },
        { title: "Security & service", description: "Recognise risks and deliver clear, documented customer support.", topics: ["Security awareness", "Support documentation"] }
      ],
      finalProject: { title: "IT Support Knowledge Base", description: "Resolve three demo support cases and turn them into reusable help articles.", deliverables: ["Three diagnostic case logs", "Two user-friendly help articles", "Security escalation checklist"] },
      careers: ["IT Support Technician", "Service Desk Analyst", "Systems Administrator Intern"]
    }),
    path({
      id: "business-administration", title: "Business Administration", category: "Business", level: "Beginner", duration: "8 weeks", hours: 30, rating: 4.6, students: 1310, color: "#10b981", icon: "briefcase",
      description: "Build organised, ethical foundations for operations, administration and business communication.",
      longDescription: "Learn how reliable administration supports better decisions. Practise process mapping, professional records, meeting coordination and basic performance reporting through realistic office scenarios.",
      skills: ["Office Operations", "Business Writing", "Process Mapping", "Records Management", "Reporting"],
      outcomes: ["Map and improve a simple administrative process", "Produce accurate professional records and reports", "Coordinate a meeting with clear actions", "Apply basic confidentiality and ethics checks"],
      modules: [
        { title: "Organisations & operations", description: "Understand roles, workflows and the value of reliable administration.", topics: ["Business operations", "Process mapping"] },
        { title: "Information & communication", description: "Create accurate records and purposeful workplace communication.", topics: ["Business writing", "Records & meetings"] },
        { title: "Decisions & improvement", description: "Use simple measures and ethical checks to improve routine work.", topics: ["Performance reporting", "Continuous improvement"] }
      ],
      finalProject: { title: "Office Process Improvement Pack", description: "Document and improve one administrative workflow for a fictional organisation.", deliverables: ["Current and improved process maps", "Meeting pack with action log", "One-page performance report"] },
      careers: ["Administrative Assistant", "Operations Coordinator", "Business Support Associate"]
    })
  ];

  var courseCache = {};
  function getCourse(pathId) {
    if (courseCache[pathId]) return courseCache[pathId];
    var item = paths.find(function (entry) { return entry.id === pathId; });
    if (!item) return null;
    var course = Object.assign({}, item, {
      pathId: item.id,
      modules: item.modules.map(function (module, moduleIndex) {
        return {
          title: module.title,
          description: module.description,
          lessons: module.topics.map(function (topic, lessonIndex) {
            var number = moduleIndex + 1;
            var letter = lessonIndex + 1;
            return {
              id: item.id + "-m" + number + "-l" + letter,
              title: topic,
              type: lessonIndex === 0 ? "Reading" : "Practice",
              duration: lessonIndex === 0 ? "18 min" : "28 min",
              description: (lessonIndex === 0 ? "Understand " : "Apply ") + topic + " through a guided " + item.title + " activity.",
              moduleIndex: moduleIndex,
              lessonIndex: lessonIndex
            };
          })
        };
      })
    });
    course.lessons = course.modules.flatMap(function (module) { return module.lessons; });
    courseCache[pathId] = course;
    return course;
  }
  function getLessons(pathId) {
    var course = getCourse(pathId);
    return course ? course.lessons : [];
  }
  function getLesson(pathId, lessonId) {
    return getLessons(pathId).find(function (lesson) { return lesson.id === lessonId; }) || null;
  }
  function getProgress(pathId, state) {
    var lessons = getLessons(pathId);
    var record = state && state.progress ? state.progress[pathId] : null;
    var completed = record && Array.isArray(record.completed) ? record.completed : [];
    var validCompleted = lessons.filter(function (lesson) { return completed.indexOf(lesson.id) !== -1; });
    var percent = lessons.length ? Math.round(validCompleted.length / lessons.length * 100) : 0;
    var next = lessons.find(function (lesson) { return completed.indexOf(lesson.id) === -1; }) || lessons[0];
    return { completed: validCompleted.length, total: lessons.length, percent: percent, next: next, status: percent === 100 ? "Completed" : validCompleted.length ? "In progress" : "Not started" };
  }
  function getNextLesson(pathId, currentId) {
    var lessons = getLessons(pathId);
    var index = lessons.findIndex(function (lesson) { return lesson.id === currentId; });
    return index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null;
  }
  function lessonQuiz(pathId) {
    var item = paths.find(function (entry) { return entry.id === pathId; }) || paths[0];
    if (pathId === "web-development") {
      return [
        { q: "Which element best identifies the main content of a page?", options: ["<div>", "<main>", "<span>", "<style>"], answer: 1, explanation: "The <main> element gives assistive technology a clear landmark for the page's dominant content." },
        { q: "Which CSS declaration establishes a flex formatting context?", options: ["position: flex", "display: flex", "flex: root", "layout: flexbox"], answer: 1, explanation: "display: flex turns the element into a flex container and its direct children into flex items." },
        { q: "What is the most useful first step when a JavaScript interaction fails?", options: ["Add more libraries", "Change every variable", "Inspect the console and reproduce the steps", "Disable accessibility"], answer: 2, explanation: "Reproduce the issue and read the browser console before making focused, testable changes." }
      ];
    }
    return [
      { q: "Which activity most directly builds " + item.skills[0] + " in this path?", options: ["Memorising the path title", "Completing the guided practical exercise", "Skipping the final project", "Changing the theme colour"], answer: 1, explanation: "Guided practice turns the concept into observable, reviewable evidence." },
      { q: "What makes a final project useful in a portfolio?", options: ["A vague claim of expertise", "Many unrelated screenshots", "A clear problem, your contribution and the result", "Hiding the process"], answer: 2, explanation: "Employers and reviewers need to understand the problem, your decisions and the outcome." },
      { q: "When should a learning activity be marked complete?", options: ["When its page is opened", "Only when another user approves it", "When its defined completion activities are finished", "When the progress bar looks full"], answer: 2, explanation: "Completion follows explicit activity rules, not merely a page view or visual assumption." }
    ];
  }

  var placement = {
    English: {
      title: "Professional English", icon: "message", color: "#f59e0b", duration: "6–8 min", pathId: "professional-english",
      description: "Grammar, clarity and workplace communication.",
      questions: [
        { topic: "Grammar", q: "Choose the correct sentence: “She ___ the internship application yesterday.”", options: ["submit", "submits", "submitted", "submitting"], answer: 2, explanation: "Yesterday signals past time, so the past simple ‘submitted’ is correct." },
        { topic: "Vocabulary", q: "Which word is closest in meaning to ‘concise’?", options: ["Brief", "Complex", "Emotional", "Uncertain"], answer: 0, explanation: "Concise means expressed clearly in few words; brief is the closest option." },
        { topic: "Workplace writing", q: "Which is the strongest call to action in a professional email?", options: ["Do this ASAP!!!", "Let me know", "Please confirm the meeting time by Friday at 15:00.", "See above."], answer: 2, explanation: "A specific action and deadline make the requested next step clear." },
        { topic: "Grammar", q: "Complete: “If I ___ more time, I would learn Japanese.”", options: ["have", "had", "will have", "am having"], answer: 1, explanation: "This unreal present conditional uses ‘if + past simple’ with ‘would’." },
        { topic: "Communication", q: "What is the best way to disagree in a meeting?", options: ["Ignore the other person", "Attack their idea personally", "Say nothing and complain later", "Acknowledge the point, then explain your different view with a reason"], answer: 3, explanation: "Respectful disagreement addresses the idea and gives a constructive reason." }
      ]
    },
    Programming: {
      title: "Programming Foundations", icon: "code", color: "#3478f6", duration: "6–8 min", pathId: "web-development",
      description: "HTML, CSS, JavaScript and debugging basics.",
      questions: [
        { topic: "HTML", q: "Which element is the best landmark for a page’s main content?", options: ["<main>", "<div>", "<span>", "<font>"], answer: 0, explanation: "<main> communicates the dominant content landmark to browsers and assistive technology." },
        { topic: "CSS", q: "Which declaration creates a flex container?", options: ["flex: true", "position: flex", "display: flex", "container: row"], answer: 2, explanation: "display: flex establishes a flex formatting context." },
        { topic: "JavaScript", q: "Which array method adds an item to the end?", options: ["push()", "pop()", "shift()", "slice()"], answer: 0, explanation: "push() appends one or more items and returns the new length." },
        { topic: "JavaScript", q: "What does the strict equality operator === compare?", options: ["Only variable names", "Value and type without type conversion", "Only object keys", "HTML attributes"], answer: 1, explanation: "=== does not perform implicit type conversion, unlike loose equality." },
        { topic: "Accessibility", q: "What is the best alternative text for a decorative icon?", options: ["A long description of the page", "The word ‘image’", "An empty alt attribute: alt=\"\"", "Repeat the adjacent heading"], answer: 2, explanation: "Decorative images use empty alt text so screen readers can skip them." }
      ]
    },
    "Digital Literacy": {
      title: "Digital Literacy", icon: "globe", color: "#06b6d4", duration: "5–7 min", pathId: "it-support",
      description: "Safety, files, information and everyday tools.",
      questions: [
        { topic: "Security", q: "Which account practice is safest?", options: ["Reuse one short password", "Share passwords by email", "Use a unique passphrase and multi-factor authentication", "Write passwords in a public document"], answer: 2, explanation: "Unique credentials limit reuse risk; MFA adds another verification layer." },
        { topic: "Phishing", q: "A message urgently asks for your password. What should you do first?", options: ["Reply quickly", "Stop and verify the request through a trusted channel", "Send a different password", "Forward it to your contacts"], answer: 1, explanation: "Urgency and credential requests are common phishing warning signs. Verify independently." },
        { topic: "Files", q: "Which file format is intended for fixed-layout documents?", options: [".pdf", ".html", ".js", ".css"], answer: 0, explanation: "PDF is designed to preserve document layout across compatible viewers." },
        { topic: "Collaboration", q: "What is a key benefit of version history in a shared document?", options: ["It removes the need for backups in every situation", "It lets you inspect or restore earlier versions", "It makes every edit public", "It prevents all errors"], answer: 1, explanation: "Version history supports review and recovery, though it does not replace a broader backup strategy." },
        { topic: "Information", q: "Which source check is most useful before citing a claim?", options: ["Count how many times it was shared", "Check the author, evidence, date and original source", "Use the first search result", "Trust a familiar logo"], answer: 1, explanation: "Authorship, supporting evidence, currency and traceability help evaluate reliability." }
      ]
    },
    Marketing: {
      title: "Marketing Fundamentals", icon: "megaphone", color: "#ec4899", duration: "6–8 min", pathId: "digital-marketing",
      description: "Audiences, content, metrics and experimentation.",
      questions: [
        { topic: "Strategy", q: "What is the best first step in a campaign plan?", options: ["Buy every ad format", "Define the audience and measurable objective", "Choose a viral hashtag", "Write the final report"], answer: 1, explanation: "A defined audience and objective guide every later channel and content decision." },
        { topic: "Content", q: "What does a call to action (CTA) do?", options: ["Disguise the message", "Tell the audience what to do next", "Replace audience research", "Guarantee a conversion"], answer: 1, explanation: "A CTA makes the desired next step explicit." },
        { topic: "Analytics", q: "How is click-through rate (CTR) calculated?", options: ["Clicks ÷ impressions", "Impressions ÷ clicks", "Sales ÷ clicks", "Reach ÷ followers"], answer: 0, explanation: "CTR is clicks divided by impressions, usually multiplied by 100 for a percentage." },
        { topic: "Experimentation", q: "What is the main purpose of an A/B test?", options: ["Change everything at once", "Compare versions while controlling other conditions", "Avoid measuring results", "Target everyone identically"], answer: 1, explanation: "A controlled comparison helps attribute a difference to the changed variant." },
        { topic: "Audience", q: "Which audience definition is most useful?", options: ["Everyone online", "People who might buy", "First-year students who need a laptop and compare prices weekly", "A random list of contacts"], answer: 2, explanation: "Specific needs, context and behaviour make an audience definition actionable." }
      ]
    }
  };

  window.CBData = {
    paths: paths,
    categories: ["All", "Development", "Data", "Marketing", "Languages", "Design", "Business", "IT"],
    levels: ["All levels", "Beginner", "Intermediate", "Advanced"],
    placement: placement,
    getPath: function (id) { return paths.find(function (item) { return item.id === id; }) || null; },
    getCourse: getCourse,
    getLessons: getLessons,
    getLesson: getLesson,
    getProgress: getProgress,
    getNextLesson: getNextLesson,
    lessonQuiz: lessonQuiz,
    levelForScore: function (score) {
      if (score >= 85) return { name: "Advanced starting point", text: "You show strong foundations. Try an applied project or an intermediate module first." };
      if (score >= 70) return { name: "Intermediate starting point", text: "You have useful working knowledge. Begin with guided practice and fill any gaps you notice." };
      if (score >= 40) return { name: "Developing starting point", text: "Start with the foundations module, then use practice activities to build confidence." };
      return { name: "Foundations starting point", text: "Begin with Module 1. Short readings and guided exercises will establish the essentials." };
    }
  };
}());
