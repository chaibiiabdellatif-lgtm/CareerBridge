# CareerBridge — Static Frontend Demonstration

CareerBridge is a responsive English/Arabic educational and career-development interface built entirely with **HTML5, CSS3, vanilla JavaScript (ES6+), LocalStorage, SessionStorage and inline SVG**. It connects career exploration, guided learning, assessments, practical evidence, a portfolio and a printable CV.

> **Important:** this is a static frontend demonstration, not a production platform. Authentication and roles are simulated. There is no backend, database server, secure authorization, real multi-user synchronisation, accredited assessment, employment guarantee or remote portfolio publishing.

## Run the application

No install, package manager, transpiler or build step is required.

1. Open `index.html` directly in a current browser when local-file security settings permit; **or**
2. Open the folder with a static server such as **VS Code Live Server**; **or**
3. Run `python -m http.server 8080` from this folder and visit `http://localhost:8080`.

The JavaScript uses classic deferred scripts rather than ES modules so that direct `file://` opening works without module/CORS restrictions. A static server is recommended for the most consistent browser behaviour. The application makes no API requests and loads no external fonts, images, scripts, styles or translation services.

**Verified launch modes:** all 16 routes and theme persistence passed in Chromium through both static HTTP and direct `file://` loading in English and Arabic. VS Code Live Server itself was not separately executed; it is simply one way to provide the tested static-server mode.

## English and Arabic support

- The first visit detects Arabic from `navigator.languages`; otherwise English is used. The header switcher changes language without changing the route, catalogue IDs, answer indices or saved learning data.
- Arabic sets `<html lang="ar" dir="rtl">`; English sets `lang="en" dir="ltr"`. The choice persists in `careerbridge.language`. Keyboard tab direction, mobile navigation, focus restoration, validation, dialogs, toasts and dynamic records follow the selected language.
- Learner-authored values remain verbatim and use automatic bidi isolation. Email addresses, phone numbers, URLs and complete CV date ranges receive explicit direction protection. Legacy user-created records and edited profile/CV values are marked as user content when existing local state is loaded.
- Professional English assessment questions, options and review answers intentionally remain English/LTR because that is the skill being assessed. Surrounding instructions and explanations can be Arabic.
- Human-readable syllabus, result and CSV downloads follow the selected language. JSON exports remain portable local data: keys, canonical IDs/statuses and learner-entered values are not translated.

## Demo access

- **Pre-filled student:** open `pages/dashboard.html` directly.
- **Simulated login:** `demo@careerbridge.test` / `demo123` (the form also accepts any valid-looking email and a password of 6+ characters; this intentionally demonstrates that no real credential check occurs).
- **Registration:** creates a clean local learner profile. The password is validated but **never stored**.
- **Admin and instructor:** open `pages/admin.html` and `pages/instructor.html`. Their role labels are editable local demo data, not permissions.
- **Restore original data:** Profile & settings → Reset demonstration data.

## Included pages

- `index.html` — landing page, featured paths, platform benefits, fictional testimonials, FAQ and footer
- `login.html`, `register.html`, `onboarding.html` — simulated account journey and three-step personalisation
- `pages/dashboard.html` — progress rings, interactive chart, enrolled paths, courses, activity, quiz scores, projects, skills and next actions
- `pages/paths.html`, `pages/path-details.html` — ten detailed paths with search, category/difficulty filters, sorting, saving and enrolment
- `pages/courses.html`, `pages/lesson.html` — filterable catalogue, modules, readings, practice drafts, quizzes and rule-based completion
- `pages/placement-test.html`, `pages/results.html` — English, Programming, Digital Literacy and Marketing assessments with navigation, scoring, review, recommendations and retakes
- `pages/portfolio.html` — private-by-default portfolio with project/skill/certificate CRUD, external evidence links and preview
- `pages/cv-builder.html` — live editor, three templates, repeatable sections, portfolio selection, printing and browser print-to-PDF
- `pages/profile.html` — profile editing, theme and demo preferences, visibility, JSON export and reset
- `pages/admin.html` — local user/content management, demo statistics and audit-style activity
- `pages/instructor.html` — course overview, student progress, submission review, structured rubric and feedback

## Project structure

```text
CareerBridge/
├── index.html
├── login.html
├── register.html
├── onboarding.html
├── pages/                 # Twelve application pages
├── css/
│   ├── style.css          # Tokens, foundations, public pages and auth
│   ├── components.css     # Reusable UI components
│   ├── dashboard.css      # App shell, dashboard and learning workspace
│   ├── pages.css          # Page-specific compositions
│   ├── responsive.css     # Breakpoints, reduced motion and print
│   └── rtl.css            # RTL/bidi layout and print refinements
├── js/
│   ├── theme.js           # Pre-paint theme restoration
│   ├── i18n.js            # Language detection, persistence and lookup
│   ├── i18n-translations.js # Local English/Arabic catalogue and patterns
│   ├── i18n-app.js        # DOM translation, observer and focus restoration
│   ├── storage.js         # Safe local/session persistence and demo state
│   ├── data.js            # Paths, courses, lessons and question banks
│   ├── app.js             # SVG icons, utilities, modals, cards and actions
│   ├── navigation.js      # Shared headers, menus, search and notifications
│   ├── auth-demo.js       # Simulated auth, onboarding and profile
│   ├── dashboard.js
│   ├── paths.js
│   ├── courses.js
│   ├── quizzes.js         # Lessons, placement tests and results
│   ├── portfolio.js
│   ├── cv-builder.js
│   └── admin.js           # Admin and instructor workspaces
├── assets/
│   ├── images/            # Original SVG brand and orbit illustrations
│   └── fonts/README.md    # Native font-stack explanation
├── tests/
│   ├── QA-EVIDENCE.md     # Executed test matrix, results and limitations
│   └── evidence/          # Bilingual JSON reports, logs, screenshots and PDFs
└── README.md
```

## Local data and privacy

- `careerbridge.state.v1` — LocalStorage demo profile, enrolments, progress, quiz attempts, portfolio, CV and local admin/instructor records
- `careerbridge.language` — LocalStorage English/Arabic preference
- `careerbridge.language.focus` — SessionStorage temporary language-switch focus restoration marker
- `careerbridge.theme` — LocalStorage light/dark preference
- `careerbridge.session.v1` — SessionStorage simulated login when “remember” is off
- `careerbridge.session.local.v1` — LocalStorage simulated login when “remember” is on
- `careerbridge.onboarding.draft` — SessionStorage temporary onboarding entries
- `careerbridge.pathFilters` — SessionStorage temporary catalogue filters
- `careerbridge.placement.draft` — SessionStorage temporary assessment answers and position

Storage can be unavailable or cleared by the browser, especially under restrictive local-file settings. In that case the interface remains usable but persistence may be limited. **LocalStorage is not encryption, access control or production security. Do not enter passwords, sensitive personal information or confidential records.**

## Interaction and accessibility notes

- Semantic landmarks, labelled forms, native details/summary FAQ, visible focus states, keyboard-accessible modals, tabs and mobile navigation
- RTL-aware Arrow Left/Right tab navigation, visible language controls at desktop and mobile sizes, and focus return after a language switch
- Text labels accompany status colours; external links use `noopener noreferrer`
- Responsive grid/flex layouts with horizontally scrollable tables only where necessary
- `prefers-reduced-motion` disables non-essential animation
- CV print CSS exposes only the CV preview; use **Export PDF**, then choose **Save as PDF** in the browser print dialog
- User-generated values are escaped before insertion into dynamic HTML; external evidence links are restricted to HTTP(S)

## Demonstration boundaries

- Placement questions and answers are visible in static JavaScript. Scores are simple correct-answer calculations and are not validated placements.
- Lesson completion requires its reading checkpoint, a trimmed 20+ character practice response and a quiz score of at least 67%. Default pre-filled completion records represent earlier demo activity.
- Admin publishing metadata does not securely hide static pages or rebuild the student catalogue. Custom admin records are intentionally labelled as local metadata.
- Instructor feedback is not sent to another user. Portfolio “public” mode changes a local label only; it does not host a site.
- Dashboard analytics, testimonials, ratings and learner counts are explicitly illustrative demo content.

## Final verification snapshot

On **18 December 2026**, the final source passed:

- **21 English workflow groups** (8 core + 5 extended + 8 release), 16-route/52-link smoke checks, and direct-file route/theme checks on all 16 routes in each language.
- **50/50 bilingual persistence checks**, 84 catalogue/lesson content routes with zero remaining audit flags, 16 desktop/mobile main routes with zero flagged omissions or document overflow, 14 dynamic interaction/error scenarios and all four assessment audits.
- **16 download content checks** (eight download actions in each language) and **7/7 focused CV bidi/responsive checks**.
- **64 settled-style baseline axe scans** (16 routes × two themes × two languages) and **76 dynamic accessibility scans**, with zero reported violations. Static validation covered 16 HTML pages, six CSS files/1,151 rules and 16 JavaScript files with zero reported issues.
- **13 gradient/overlay and 20 targeted colour-pair contrast checks**, with zero failures. Modern, Classic and Compact CV PDFs were each rendered as one nonblank A4 page in both languages; the extended CV workflow also produced one nonblank page.

These are automated Chromium results plus curated visual review, **not exhaustive WCAG conformance proof, native-language certification or testing on every browser**. Translation audits use a curated technical-term allowlist; zero flags does not replace linguistic review. Axe `incomplete` items are not automatic passes; identified gradient/overlay cases received separate numeric checks. The native print dialog and screen readers were not manually operated. See **[`tests/QA-EVIDENCE.md`](tests/QA-EVIDENCE.md)** for exact coverage, evidence files and limitations.

## Browser target and verification boundary

Current Google Chrome and Microsoft Edge are primary design targets. The executed browser was **Chromium 161.0.8219.4 via Playwright 1.66.1 on Linux x64**; Microsoft Edge itself, Firefox and Safari were not separately tested. Direct `file://` route/theme loading and static HTTP were verified independently; the full interaction suites ran over static HTTP. Browser storage, download and clipboard policy can differ by browser and local-file context.

The application has **no runtime package, build or server dependency**. QA tools and generated evidence under `tests/` are documentation only and are never loaded by the application.
