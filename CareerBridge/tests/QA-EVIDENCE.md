# CareerBridge — Verification Evidence

**Verification date:** 2026-12-18  
**Application:** static HTML5/CSS3/vanilla JavaScript; English/Arabic; no runtime package or build dependencies  
**Executed browser:** Chromium 161.0.8219.4 through Playwright 1.66.1 on Linux x64  
**Viewports:** 1440 × 1000 desktop and 390 × 844 mobile unless a scenario states otherwise

This is a record of final executed checks, not a claim that every browser, assistive technology, native browser dialog or language variant was manually tested. Machine-readable results, logs and visual artifacts are in `evidence/`.

## Final result summary

| Check | Executed result | Evidence |
|---|---|---|
| Static HTTP route smoke | **16 routes, 52 link checks, 0 routes with issues.** Every route returned 200; no console/runtime errors, broken images, empty dynamic roots, theme failures or horizontal overflow at 1440 px and 390 px. | `evidence/smoke.json` |
| Arabic main-route audit | **16 routes, 0 unique untranslated flags, 0 errors and 0 document-overflow routes.** Desktop and fresh mobile reloads were checked; a visible language switcher was present at both sizes. | `evidence/i18n-routes.json` |
| Direct-file loading | **16/16 routes passed in each language** from `file://`: rendered content, no browser errors, missing images or overflow; theme toggling persisted in all 16. This was a route/theme audit, not a rerun of every workflow under `file://`. | `evidence/direct-file-en.json`, `direct-file-ar.json` |
| Core interactions | **8/8 scenario groups passed:** landing/search, login, registration/onboarding, catalogue, path details, lesson rules/persistence, placement, notifications/mobile navigation. | `evidence/core-workflows.json` |
| Extended interactions | **5/5 scenario groups passed:** portfolio CRUD/privacy, CV editing/templates/print, profile/export/reset, admin, instructor. | `evidence/extended-workflows.json` |
| Release interactions | **8/8 scenario groups passed:** data integrity, all assessments, keyboard/mobile behavior, focus management, course/dashboard controls, exports/path recovery, admin/instructor keyboard tabs, authentication/onboarding recovery. | `evidence/release-workflows.json` |
| Catalogue integrity | **10 unique paths, 60 lessons, 4 assessment banks.** Every path has at least three modules and six lessons; every assessment has five validated four-option questions. | `evidence/data-inventory.json` |
| Bilingual persistence and canonical values | **50/50 checks passed.** Detection, language/theme/state persistence, canonical option values, URLs, learning records, RTL tab keys, focus restoration and legacy user-content migration were exercised. | `evidence/i18n-persistence.json` |
| Catalogue and lesson translation audit | **84 routes, 0 remaining unique flags and 0 errors.** The audit covers catalogue/detail/lesson/result variants using the curated technical-term allowlist. | `evidence/i18n-content.json` |
| Dynamic translation and error states | **14 scenarios passed**, including validation, dialogs, repeatable fields, admin/instructor workflows and invalid route/result recovery; **0 scenario errors, 0 browser errors and 0 remaining unique flags**. | `evidence/i18n-dynamic.json`, `evidence/logs/i18n-dynamic.log` |
| Assessment translation | **English, Programming, Digital Literacy and Marketing passed**, with 0 errors and 0 remaining unique flags. Professional English question/option/review boundaries remain English/LTR. | `evidence/i18n-assessments.json` |
| Download contents | **16 downloaded files passed** across eight actions in each language: syllabus, result, progress CSV, profile JSON, portfolio JSON, admin CSV, activity JSON and instructor JSON. Files were nonempty; Arabic text/CSV labels were checked; JSON IDs/statuses and edited user values remained verbatim. | `evidence/downloads.json` |
| CV bidi and responsive behavior | **7/7 focused checks passed:** seed-value direction, explicit contact/automatic text directions, Arabic input, literal English values, contact isolation, start–end range order and fresh mobile reload. | `evidence/cv-bidi.json` |
| Baseline automated accessibility | **64 settled-style scans** (16 routes × light/dark × English/Arabic), **0 axe violations** using WCAG 2 A/AA and WCAG 2.1 AA rules. Animations/transitions were disabled for these static settled-color scans. | `evidence/accessibility-baseline-en.json`, `accessibility-baseline-ar.json` |
| Dynamic automated accessibility | **76 scans** (38 per language) covering both themes, dialogs, menus, validation, selected answers, quiz feedback, CV repeatable fields, admin/instructor tabs, notifications and print media; **0 violations and 0 browser errors**. | `evidence/accessibility-dynamic-en.json`, `accessibility-dynamic-ar.json` |
| Print accessibility | The final CV print-media scenario reported **0 violations and 0 incomplete results** in light/dark and English/Arabic (four scans). | `evidence/accessibility-print.json` |
| Static integrity | **16 HTML pages with 0 issues; 6 CSS files / 1,151 rules with 0 parse errors; 16 JavaScript files with 0 syntax failures; 0 placeholder `href="#"` references.** Local files, labels, IDs and static fragments were checked. | `evidence/static-integrity.json` |
| Targeted numeric contrast review | **13 gradient/overlay checks and 20 state/document colour pairs, 0 failures** at the targeted 4.5:1 threshold. Gradient stops were sampled 101 times per segment and decorative alpha layers composited. Settled secondary-button pairs measured 16.57:1 light and 15.17:1 dark. | `evidence/contrast.json` |
| CV PDF output | **Six template/language PDFs each produced one nonblank A4 page.** English Modern/Classic/Compact each extracted 1,370 characters; Arabic Modern/Classic extracted 1,209 and Compact 1,210. The separate extended English CV workflow produced one page with 1,382 characters. | `evidence/pdf-output.json`, `evidence/cv-workflow-pdf.json`, `evidence/pdf/` |
| Other-page print control | English and Arabic dashboard print controls each produced **four nonblank pages**, confirming that the CV-only print rule did not blank other pages. | `evidence/pdf-output.json`, `evidence/print-layout-en.json`, `print-layout-ar.json` |
| Visual review | Curated English/Arabic desktop and fresh-mobile captures were reviewed, including landing, dashboard, catalogue, lesson, assessment, portfolio and CV editor states. All six final CV template/language renders were also reviewed for contact order, date order, clipping and blank output. | `evidence/screenshots/` |

The 8 core + 5 extended + 8 release groups are **21 distinct English workflow scenario groups**. They use independent browser contexts so scenarios do not depend on one another’s saved state. Bilingual suites seed Arabic only when no language choice exists, preserving saved-choice tests.

## Functional coverage highlights

- First-visit Arabic detection, explicit English fallback, saved language/theme choices, canonical control values, stable URLs/IDs/answer indices and learning-state persistence across switches.
- Registration validation and onboarding; password visibility/strength controls; verified that the tested password was not written to LocalStorage.
- Remembered and tab-only simulated sessions; logout; onboarding skip draft; profile editing, preferences, JSON export and full reset.
- Path search/filter/sort/save/enrol, copy link, localized syllabus download, leave/re-enrol with progress retained, accordions and related paths.
- Course tabs with RTL-aware Arrow Left/Right/Home/End, no-result recovery, lesson reading/practice/quiz gates, 67% pass rule, completion and reload persistence.
- Dashboard chart ranges, activity dialog and localized CSV progress export.
- Portfolio project/skill/certificate creation, editing and deletion; private/public demo labels; preview; main and dialog JSON exports with verbatim user data.
- CV live preview, three templates, repeatable education/language controls, portfolio import/selection, validation, persistence, bidi isolation, print invocation and actual PDF rendering.
- Admin user creation/editing/status, role/status/search filters, publishing metadata, custom path/course records, activity and localized CSV/JSON exports.
- Instructor submission navigation, student filters, rubric total, written feedback, grade/status persistence and JSON export.
- Invalid path/course/result recovery, skip-link focus, modal focus trap/return, Escape behavior, notification focus, mobile menu/sidebar state, reduced motion and language-switch focus restoration.

## Notable defects found and retested

- First-run demo state is seeded into LocalStorage immediately, making persistence inspectable before the first edit.
- Skip links move focus to a `tabindex="-1"` main landmark on all 16 pages.
- Shared text tokens, dark-theme states, document previews and text-bearing gradients received contrast corrections; targeted numeric checks cover overlays axe could not calculate.
- CV print flow originally left blank pages because hidden screen content still occupied layout. Screen-only flow is removed only on the CV builder; all templates/languages were regenerated and checked for blank pages. Other pages retain visible print content.
- Arabic CV contact values and complete education ranges received explicit bidi isolation. Free-text editor values now use `dir="auto"`; email, phone and URL inputs use LTR, preventing clipped or reversed learner content.
- Language initialization was moved to the normal DOM-ready point so the deferred navigation switcher exists before focus restoration.
- Shadowed duplicate translation entries were removed while preserving all **1,555 effective lookups exactly**; this included the entry that overrode the landing-page verb “Present.” Invalid route/result messages and human-readable download strings were added to the same catalogue.
- Legacy user-created records and edited profile/CV values are marked as user content so broad translation patterns do not rewrite them.
- The Arabic mobile “Sort: Featured” label was shortened after visual review found select-text clipping.
- One baseline audit run sampled a 200 ms theme-background transition under parallel load. Settled computed colors were verified, explicit button contrast pairs were added, and the static baseline harness now disables animation before scanning; the final 64 scans reported zero violations.

## Verification limits

- **Browser coverage:** Chromium was executed. Microsoft Edge itself, VS Code Live Server, Firefox and Safari were not separately run. Static HTTP serving and direct `file://` route/theme loading were tested independently. Chrome/Edge compatibility is a target, not a claim of separate Edge certification.
- **Native print dialog:** automated tests instrumented `window.print()` and verified its invocation. PDFs were generated through Chromium’s print engine using the same print-media CSS. The native dialog and its “Save as PDF” menu were not manually operated.
- **Accessibility:** axe reported some `incomplete` contrast items in dynamic states where pseudo-elements, gradients or overlays prevented deterministic calculation. Identified cases received separate numeric sampling and visual review. This is not a full WCAG conformance audit, a screen-reader test or a substitute for testing with users.
- **Language review:** rendered audits use a curated allowlist for names, code, URLs, acronyms and technical vocabulary. Zero flags is not proof of linguistic perfection or a substitute for review by a qualified Arabic speaker; curated visual and grammatical passes were performed.
- **Direct files:** all routes and theme persistence were checked under `file://` in both languages; full interaction suites ran over static HTTP. Browser local-file storage, download and clipboard policy can vary.
- **Demo boundaries:** authentication, roles, scores, analytics and synchronization are local simulations. LocalStorage is not production security; admin publishing does not protect static files; portfolio public mode does not host anything; assessments and certificates are not accredited; employment is not promised.

## Evidence map

- `evidence/manifest.json` — environment, final totals, limitations and runtime file hashes
- `evidence/static-integrity.json` — HTML/CSS/JavaScript and reference checks
- `evidence/smoke.json` — route, link, overflow, image and theme results
- `evidence/direct-file-en.json`, `direct-file-ar.json` — direct-file route results
- `evidence/core-workflows.json`, `extended-workflows.json`, `release-workflows.json` — interaction assertions
- `evidence/i18n-*.json` — persistence, route/content/dynamic and assessment bilingual audits
- `evidence/downloads.json`, `cv-bidi.json` — downloaded-content and focused CV direction checks
- `evidence/accessibility-*.json` — English/Arabic baseline, dynamic and print axe results
- `evidence/contrast.json` — targeted numeric contrast calculations
- `evidence/data-inventory.json` — path/lesson/question-bank inventory
- `evidence/print-layout-*.json`, `pdf-output.json`, `cv-workflow-pdf.json` — print layout and PDF validation
- `evidence/screenshots/` — final English/Arabic visual captures and CV renders
- `evidence/pdf/` — actual template/language, workflow and dashboard-control PDF output
- `evidence/logs/` — final human-readable suite summaries

The external QA harness used Playwright, axe-core, tinycss2, html5lib, Pillow and PyMuPDF during verification. **None is required or loaded by CareerBridge itself.** Opening `index.html` does not rerun these tests; the application remains static-only.
