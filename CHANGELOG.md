# Change Log

Use this file to keep Codex sessions in sync across laptops. Add a dated entry after each meaningful editing session, with a short summary and exact files changed.

## 2026-12-11

Matched the Go1 Event and Recording buttons on the Design Thinking for AI card to the rounded buttons used elsewhere on Speaking.
Renamed the Hone Masterclass button to Event.

Files changed:

- `speaking/index.html`
- `CHANGELOG.md`

## 2026-12-11

Added the November 10 AI Learning Alliance webinar to Featured & Recent on Speaking, with rounded buttons linking to the original Zoom listing and the Workflow Deconstruction Playbook resources in Writing.

Files changed:

- `speaking/index.html`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-12-11

Added the Workflow Deconstruction Playbook and its AI Learning Alliance webinar slides and working templates to Featured Writing. The four-card grid places the playbook after the TD at Work guide and before the Training Magazine article. The portfolio PDF copies use the approved attribution edits.

Files changed:

- `writing/index.html`
- `writing/workflow-deconstruction/playbook.pdf`
- `writing/workflow-deconstruction/presentation.pdf`
- `writing/workflow-deconstruction/templates.pdf`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-12-11

Added a read-only, seven-tab view of the AI Learning Opportunities matrix to the Learning Intake Triage Workflow case study. It shows proposed workflows, anticipated impact, approaches, and pilot timing. Used a generic client description in the case study and Portfolio card and moved the case study to `/work/learning-intake-triage/`, with a redirect for existing links.

Files changed:

- `work/index.html`
- `work/learning-intake-triage/index.html`
- `work/learning-intake-triage/opportunities/`
- `work/visa-learning-intake/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-10-15 — Hero proportions

Reduced hero headline sizes and enlarged the existing illustrated avatar to balance text and illustration on Home, Portfolio, Speaking, Writing, and Technical Writing. Shared page avatars now allow 260px width on desktop and 160px on stacked layouts. Preserved the approved image and all copy.

Files changed: `assets/site.css`, `README.md`, and `CHANGELOG.md`.

## 2026-10-14 — Home and About refresh

Refreshed Home for job-application visitors with a direct AI strategy and enablement introduction, restored illustrated avatar, concise approach copy, and a shorter newsletter section. Removed duplicate portfolio examples and consulting promotion. Reworked About around Michelle’s professional story, 15+ years of learning/facilitation, compact credentials, and a modest black-shirt portrait in the white story section. Added the approved curiosity headline and personal paragraph covering George & Ringo, travel, books, sommelier training, skydiving, and competitive ballroom dancing. Removed repeated experience examples while retaining the final review links in a balanced 2×2 grid.

Reduced excess section spacing on Home/About and applied a subtle CSS portrait-brightness adjustment without changing the source photo. Verified both pages at desktop, tablet, and phone widths, including paragraph spacing, card layout, portrait sizing, local assets, and safe external links. The original shared avatar is retained on all five consuming pages; generated alternatives were rejected because they changed the face and are excluded from this release. Eye-color and laptop-corner corrections are not included.

Files changed: `index.html`, `resume/index.html`, `assets/site.css`, `assets/michelle-lentz-portrait.jpg`, `README.md`, and `CHANGELOG.md`.

## 2026-10-14

Replaced the shared iCloud Git-checkout convention with independent checkouts at `~/Developer/michelleslentz-site` on each Mac. GitHub transfers committed site changes; the retained iCloud folder stores shared private materials and reference files. Added project instructions directing old chats to the local checkout and documented the preserve-first fetch/handoff workflow. Installed and verified matching global guidance on Agent Carter and Ginger. Both independent clones passed Git integrity checks and preserved all website files. Ginger archived the retired shared Git metadata under its local `~/Developer/.git-metadata-backups/`. Saved Codex project-folder changes remain a manual UI step.

Files changed:

- `README.md`
- `CHANGELOG.md`
- `AGENTS.md`
- `CROSS-MAC-SETUP.md`
- `~/.codex/AGENTS.md` (machine-local global guidance)

## 2026-10-13

Reordered the site-wide header navigation to About, Portfolio, Speaking, Writing, and LinkedIn, while retaining Subscribe to Flow & Function as the final emphasized action.

Files changed:

- `index.html`
- `resume/index.html`
- `writing/index.html`
- `speaking/index.html`
- `work/index.html`
- `technical-writing/index.html`
- `work/ai-academy/index.html`
- `work/ai-decision-tools/index.html`
- `work/ai-organizational-readiness/index.html`
- `work/mission-responsible-ai/index.html`
- `work/the-whom/index.html`
- `work/vinyl-curator/index.html`
- `work/visa-learning-intake/index.html`
- `work/ziplines-ai-automations/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Relabeled the Ziplines Portfolio card as Professional AI learning to match its placement in AI Learning, Governance & Change.

Files changed:

- `work/index.html`

## 2026-10-13

Renamed the About page Visa link label to Intake Process Workflow and lowercased with in Graduated with Distinction.

Files changed:

- `resume/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Clarified the Speaking page AI Essentials metadata as a recurring five-week course offered December 2024–January 2026.

Files changed:

- `speaking/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Applied About review feedback: restored hero buttons with Portfolio first/green and LinkedIn second; added L&D leader to Highlights; added Visa’s designed learning-intake workflow to Selected experience and its links; included the user-confirmed With Distinction graduation wording alongside the 4.0 GPA; changed credentialed foundation to foundations. These updates remain local for review.

Files changed:

- `resume/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Applied the approved whole-site content refinements. Made Portfolio the primary homepage action and replaced abstract current-focus copy with linked experience. Added Selected experience before About credentials. Added a dedicated Flow & Function Writing section with The Philosophy of AI as the lead essay and the Fact Checker build as a practical example; corrected homepage newsletter cadence to monthly with occasional bonus editions and removed the promise of a workflow every week, based on Issue 004. Split Upcoming from Featured & Recent on Speaking, preserving one Brain/Heart/Courage card and adding audience/topic context to prominent entries. Added the Portfolio closing contact action. Verified all six main pages at desktop and phone widths with no horizontal overflow or broken section anchors, checked local links and safe external-link attributes, reviewed rendered screenshots, and passed `git diff --check`. Changes are local for review.

Files changed:

- `index.html`
- `resume/index.html`
- `writing/index.html`
- `speaking/index.html`
- `work/index.html`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Applied the reviewed exact wording to the Visa learning-intake implementation step: create a standalone agent in Copilot Studio, then publish it to Teams for employee access.

Files changed:

- `work/visa-learning-intake/index.html`

## 2026-10-13

Approved the reviewed portfolio rebuild and both new introduction pages for commit and publication through GitHub Pages. Included the previously pending Copilot Studio/Teams wording clarification and prioritization-tool documentation. Local desktop/phone checks, page navigation, safe external-link attributes, local-link checks, and whitespace validation passed.

Files included:

- `work/index.html`
- `work/ai-decision-tools/index.html`
- `work/vinyl-curator/index.html`
- `work/visa-learning-intake/index.html`
- `index.html`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Removed Watch the introduction and the evaluation-guide/video reference from the Vinyl Curator opening card. The page now links only to the current prototype and portfolio; verified no `#/intro` links remain.

Files changed:

- `work/vinyl-curator/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Removed the outdated evaluation-guide link and related description from the Vinyl Curator page’s closing section. Made Try the prototype the primary closing action and retained Return to Portfolio.

Files changed:

- `work/vinyl-curator/index.html`
- `CHANGELOG.md`

## 2026-10-13

Verified Vite, Tailwind, and Motion against active Capstone build configuration and component code. Clarified their respective roles in the Vinyl Curator front-end card: application build, styling, and screen/record animations.

Files changed:

- `work/vinyl-curator/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Adjusted Vinyl Curator page spacing across the introduction, architecture cards, and workflow steps. Corrected the tools credit to Claude Code and Design. Added the Discogs API catalog-import explanation after inspecting `Capstone/scripts/seedAlbums.mjs` and `src/recommender.ts`: selected artist/album queries are imported to Firestore, not 100 randomly chosen records or a fresh Discogs query per customer. No current live catalog count is claimed. Verified desktop and phone layouts, reviewed the rendered page, and passed `git diff --check`; changes remain local.

Files changed:

- `work/vinyl-curator/index.html`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Located the existing Capstone app evaluation guide at `#/intro`; found no Vinyl Curator introduction in the personal site’s local Git history. Added a dedicated portfolio landing page explaining customer recommendations, owner intelligence, React/TypeScript front end, Express application server, Firebase Authentication/Firestore persistence, owner access, and prototype limits. Source details were checked against the Capstone README, package manifest, server, and tester introduction. Distinguishes catalog ranking from live generative-model calls and synthetic inventory/sales from stored customer-interest signals. Updated the portfolio card to open this introduction before the app. Verified desktop and phone rendering, local links, section anchors, safe external-link attributes, and no horizontal overflow; reviewed the rendered page and passed `git diff --check`. Changes remain local and unpublished.

Files changed:

- `work/vinyl-curator/index.html`
- `work/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Changed the Vinyl Curator portfolio card metadata to `Graduate project: Capstone`, removing the degree and grade from that label. Verified the exact replacement.

Files changed:

- `work/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Revised the decision-tools case study following browser feedback. Rewrote the introduction and prioritization explanation for readers new to AI decision tools, replaced the prominent 12-row table with four category summaries, and retained the detailed table and formula in an expandable section. Explained risk gates with privacy and consequential-decision examples and clarified that the overall, Value, and Readiness scores are all out of 100, with 60/100 as the map cutoff. Added scoped paragraph/subheading spacing and reduced the long case-study title size. Verified desktop and phone rendering, 32px separation before the affected suitability subheading, expandable methodology behavior, all 12 detail rows, and no page overflow with details open. Passed `git diff --check`. Changes remain local.

Files changed:

- `work/ai-decision-tools/index.html`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Rebuilt the Portfolio into the four agreed purpose-based sections and card order. Added Fact Checker Workflow with Try/View/Build links, a Governance & safety version of the existing paper card, and Conferences & Webinars linking to Speaking and the public presentation library. Marked graduate provenance only on Vinyl Curator, Musical Grammar Rectifier, and Code Translator; retained Structured Prompt Tool last as an Earlier prototype. Removed Muppet Magic and Lectora from the main Portfolio; Writing and Speaking remain unchanged.

Added the combined AI Suitability & Automation Prioritization case study, using scoring logic retrieved from both public tools. Documented equal-point suitability bands and optional criteria, the ethics-veto limitation, all 12 prioritization weights, normalization, recommendation boundaries, critical-risk gates, ranking, storage, and CSV export. Included an illustrative 100-to-93 risk-gate example. Updated homepage portfolio copy and durable documentation. Verified both rebuilt pages in headless Chrome at 1440px and 390px: agreed card order, valid section anchors, safe external-link attributes, no horizontal page overflow, and no missing local links or duplicate IDs. Reviewed rendered screenshots and passed `git diff --check`. Built locally for review; no commit, push, or production publication.

Files changed:

- `work/index.html`
- `work/ai-decision-tools/index.html`
- `index.html`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-10-13

Added the public AI Automation Priority Matrix to the durable project context. Documented its post-suitability purpose, weighted methodology, critical responsible-use gates, multi-process ranking and value-versus-readiness matrix, CSV export, and browser-local persistence. The standalone tool remains at `https://ai-automation-priority-matrix.msuzann3.chatgpt.site/`. Replaced the tool's outdated `Elevating AI Prompting for Results` positioning in both the eyebrow and footer with `Practical AI Strategy for Real Work`, then republished and verified the standalone Site. Did not commit, push, or publish the personal-site repository.

Files changed:

- `README.md`
- `CHANGELOG.md`

## 2026-08-27

Clarified the Learning Intake Triage Workflow implementation as a standalone Copilot Studio agent made available in Teams, preserving Teams as the user-facing channel where employees already work while distinguishing it from the authoring environment. Did not commit, push, or publish.

Files changed:

- `work/visa-learning-intake/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-08-23

Updated the copyright year range from 1998–2025 to 1998–2026 in every main-page footer and aligned the canonical wording in the README. Committed and pushed directly to `main` for GitHub Pages publication.

Files changed:

- `index.html`
- `resume/index.html`
- `writing/index.html`
- `speaking/index.html`
- `technical-writing/index.html`
- `work/index.html`
- `work/ai-academy/index.html`
- `work/ai-organizational-readiness/index.html`
- `work/mission-responsible-ai/index.html`
- `work/the-whom/index.html`
- `work/visa-learning-intake/index.html`
- `work/ziplines-ai-automations/index.html`
- `README.md`
- `CHANGELOG.md`

---

Added a discreet `Help Ringo Beat Cancer` link to every main-page footer beside the existing personal and social links. Added Michelle's approved `A personal note` copy as a separate callout in the dark Word Nerd section, with a restrained divider and linked final sentence rather than incorporating it into the Word Nerd paragraph. Kept the GoFundMe separate from the primary navigation and professional calls to action. Did not commit, push, merge, or publish.

Corrected every fundraiser destination to the public URL `https://www.gofundme.com/help-ringo-beat-cancer`; the earlier logged-in URL incorrectly included `/f/`.

Files changed:

- `index.html`
- `assets/site.css`
- `resume/index.html`
- `writing/index.html`
- `speaking/index.html`
- `technical-writing/index.html`
- `work/index.html`
- `work/ai-academy/index.html`
- `work/ai-organizational-readiness/index.html`
- `work/mission-responsible-ai/index.html`
- `work/the-whom/index.html`
- `work/visa-learning-intake/index.html`
- `work/ziplines-ai-automations/index.html`
- `README.md`
- `CHANGELOG.md`

---

Added a persistent `Subscribe to Flow & Function` action to every site header, linking to the newsletter at `https://flowandfunction.beehiiv.com`. Naming the newsletter in the header makes the destination clear before visitors click. LinkedIn remains a standard navigation link, followed by the emphasized subscription button as the final action. Added a homepage introduction for `Flow & Function` using the approved tagline `AI in working order.`, a concise description of its practical AI-at-work focus, a promise of one practical workflow to test and build each week, and a direct subscription button.

Files changed:

- `index.html`
- `resume/index.html`
- `writing/index.html`
- `speaking/index.html`
- `technical-writing/index.html`
- `work/index.html`
- `work/ai-academy/index.html`
- `work/ai-organizational-readiness/index.html`
- `work/mission-responsible-ai/index.html`
- `work/the-whom/index.html`
- `work/visa-learning-intake/index.html`
- `work/ziplines-ai-automations/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-08-17

Clarified the canonical cross-Mac project location as iCloud Drive → `Documents/_AI-Workspace/Codex/michelleslentz-site`. Updated the session workflow so every new task begins by confirming that location and reading `README.md` and `CHANGELOG.md` before inspecting or changing project files.

Files changed:

- `README.md`
- `CHANGELOG.md`

## 2026-08-13

Renamed the public-facing course references from `Mission: Responsible AI` to `Mission Possible: Responsible AI` on the Portfolio card and course introduction page, including page and social metadata. Preserved the existing `/work/mission-responsible-ai/` path and standalone course URL. Published August 13, 2026.

Files changed:

- `work/index.html`
- `work/mission-responsible-ai/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-08-13

Added a three-card closing section to the Mission: Responsible AI introduction: Learning Design, LMS Delivery, and Course Continuity. Separated the handoff material from the LMS card, changed the SCORM and xAPI/cmi5 descriptions from `could` to `would`, and presented the course as maintainable source that can be delivered with a SCORM-wrapped LMS package and a companion AI maintenance skill compatible with tools such as Codex or Claude Code. The reusable automation can support common content changes, validation, rebuilding, packaging, and handoff documentation while leaving review, LMS configuration, and publishing under client control. The wording describes a feasible client-delivery model without implying that the current standalone course already includes the wrapper or skill or locking the handoff to one AI environment.

Standardized the three closing card headings by removing terminal periods and changing `Branch. Adapt. Verify.` to `Branch, Adapt, Verify`. Updated the authorship statement to say that Michelle used ChatGPT Codex to build the entire course without a separate course-authoring tool or outside developer, replaced the Adaptive Support tag with Codex, and made the linked white-paper title inherit the surrounding lead sentence's font size and weight.

Removed the white-paper link's italic treatment and reset its complete font treatment to inherit from the surrounding lead sentence after visual review showed that the emphasized link appeared substantially larger than adjacent copy. Only emerald color and underline now distinguish it as a link.

Files changed:

- `work/mission-responsible-ai/index.html`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-08-12

Aligned the Mission: Responsible AI Portfolio card and introduction page with the revised published course. Replaced broad `Adaptive eLearning` and `Adaptive learning` claims with the precise description `a branching scenario experience with adaptive feedback and support based on learner decisions`. Updated the intro metadata, tags, current mission names, learning sequence, support and consequence behavior, required response remediation and justification, locally saved progress, and potential xAPI/cmi5 event language.

Published the aligned Portfolio wording through PR #12 (`955e2c2`) and verified both the Portfolio page and Mission introduction on the live domain after the GitHub Pages deployment succeeded.

Files changed:

- `work/index.html`
- `work/mission-responsible-ai/index.html`
- `README.md`
- `CHANGELOG.md`

Rewrote the Learning Intake Triage Workflow introduction and summary to explain why the work began: a large financial-services client's Product Training team needed a high-impact AI pilot that could improve a real workflow within corporate and federal guardrails. Kept the client unnamed, framed the artifact accurately as designed work, and made the governed, human-in-the-loop value explicit.

Rewrote the AI Organizational Readiness Tool introduction and summary around its origin for Innovate Elevate: establishing a research-grounded starting point for potential-client AI maturity conversations. Clarified that the assessment draws from established maturity studies and that it evolved into both a diagnostic and an interactive lead-generation call to action.

Changed the shared middle summary band across all four featured case studies from midnight blue to a lighter blue with dark text, subtle white panels, and accessible green labels. The hero, closing call-to-action sections, and footer retain the darker brand treatment.

Kept only the four Featured case studies in a fixed 2×2 grid on tablet and larger screens while leaving the remaining Portfolio sections in the standard three-column grid. Restored the case-study sample and architecture cards to the right of their introductions above the phone breakpoint, and removed `Shipped` from the AI Academy case-study label.

Files changed:

- `work/visa-learning-intake/index.html`
- `work/ai-organizational-readiness/index.html`
- `work/ai-academy/index.html`
- `work/index.html`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-08-11

Normalized Writing card descriptions to the same regular weight used on Portfolio cards. Standardized the ASU degree and post-graduate certification wording to `AI in Business` on Home and About, removed the 4.0 reference from Home while retaining it on About, and replaced the About page's internal-sounding `Useful links` review language with a visitor-facing invitation to explore Michelle's background and work.

Files changed:

- `assets/site.css`
- `index.html`
- `resume/index.html`
- `README.md`
- `CHANGELOG.md`

Added a mobile-only compact card treatment at widths up to 680px. Reduced card and mini-card padding, internal gaps, card-grid spacing, card-heading size, tag spacing, action-link spacing, and section height while retaining the 16px body text and existing single-column phone layout. Tablet, laptop, and desktop rules remain unchanged.

Files changed:

- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

Further reduced the homepage-only hero after reviewing the live site in Chrome at a 14-inch laptop viewport. Tightened its headline scale, vertical padding, grid gap, action spacing, avatar height, and note padding so the hero no longer consumes nearly the full visible screen and the beginning of the next section appears below it. Interior page heroes remain unchanged.

Reframed Featured Work as a consistent four-case-study collection in this order: Learning Intake Triage Workflow, AI Academy, Change Management and Governance in AI Automations, and AI Organizational Readiness Tool. Added case-study pages for the shipped AI Academy, the working AI Organizational Readiness Tool, and the Ziplines Education module. Each page presents Problem, My role, What I produced, and Evidence/result, then links to available public evidence. Added an accessible four-level HTML/CSS learning pyramid to the AI Academy page and documented Michelle's contribution precisely: she helped design the pyramid as part of a three-person AI team; independently owned the foundational eLearning design and content, excluding development; served as subject-matter expert and learning-flow designer for the other training layers; and jointly conducted the initial vertical-training focus groups with the team. The draft ethics module is identified as one sample from the foundational eLearning she designed rather than the full academy. Expanded the existing Learning Intake Triage Workflow page with the same summary structure and the category label Workflow Optimization Case Study while preserving neutral, public-safe language and using Expected outcome rather than implying production results. Moved Mission: Responsible AI to the first position in Professional Work as a working self-directed course that demonstrates current design and build capability. Featured Work remains exactly four cards, and all four cards now open local case studies before any external sample or tool.

Aligned the Learning Intake Triage Workflow page's browser and social-share metadata with its visible `Workflow Optimization Case Study` label for consistency across all four featured case studies.

Renamed the Portfolio's opening section `Featured case studies` and changed its heading to `Four case studies in practical, human-centered AI`. Added a concise supporting line naming the four areas: workflow optimization, enterprise enablement, governance and change, and organizational readiness.

Tightened the homepage hero so supporting copy and actions appear sooner in a typical laptop viewport. Replaced tentative job-search language with a confident current-focus statement, standardized the completed degree as `MSc in AI in Business, Arizona State University`, and added Michelle's 4.0 across both technical and business coursework. Reframed the homepage Portfolio card as an invitation to start with the four featured AI case studies while leaving the broader collection available on the Portfolio page.

Refined the About and Technical Writing pages. Removed the redundant LinkedIn action from the About hero because LinkedIn remains visible in the persistent header. Removed the MBTI and Gallup cards from About, added the 4.0 to the MSc credential, changed the Range section from sky blue to white for clearer visual separation, and renamed the Portfolio link `AI Case Studies & Portfolio` with copy that introduces both the four featured studies and the broader collection. Removed the technical-writing resume link from the About footer. Kept the PDF available only in the Technical Writing portfolio header and relabeled it `View Technical Writing Experience` so general visitors are directed to LinkedIn instead of a downloadable resume.

Focused the lower Portfolio and consolidated related artifacts. Removed the Earlier Experiments and Archive section. Reduced Learning and Technical Writing Samples to Muppet Magic, the focused Technical Writing portfolio, combined UPS GBS style/eLearning standards, LCA virtual training, UPS Workday training, combined selected Oracle performance-support work, and the Lectora workbook. Moved Pre-Recording Checklist, TME Quick Start Guide, combined Panstoria/Creative Memories Memory Manager and Historian documentation, combined SAP samples, and the TekWorx manual into an additional-evidence section on the focused Technical Writing portfolio. Combined the published Agile article, presentation, and white paper into one Writing card. Consolidated repeat deliveries of Brain, Heart, and Courage and Humanizing AI Transformation on Speaking. Applied the durable rule that multiple artifacts from one project or body of work belong in one card with multiple links.

Further focused the Technical Writing portfolio to four primary bodies of work. Folded the duplicate Talent Management Essentials quick-start guide into the selected Oracle documentation card alongside the Growth Potential and Learning Paths job aids, removed AI Governance because it already belongs on Writing, and reordered the secondary archive to lead with the combined Panstoria/Creative Memories digital-scrapbooking documentation.

Moved the Pre-Recording Checklist out of the Technical Writing archive and combined it with the LCA Virtual Training Sample in one main-Portfolio card titled `Virtual Training Design & Production Support`.

Changed the featured AI Governance PDF link on Writing from a root-relative path to a page-relative path so it resolves correctly both on the live domain and when the static site is opened directly from local files.

Reorganized Speaking into four clearer levels: Upcoming and Featured, Selected Speaking, Podcasts and Interviews, and Earlier Presentations. Consolidated related appearances into shared cards for Brain, Heart, and Courage; Humanizing AI Transformation; Muppet-inspired instructional design; positive change management; and design thinking for AI, retaining multiple event or recording links where available. Replaced parenthetical missing-link notes on gated appearances with professional `Gated event` and `No public recording` labels so the work remains visible without implying that the subject matter itself is proprietary. Renamed the hero link `View Presentation Library` and removed newly grouped appearances from the earlier-presentation archive to avoid duplication.

Made the Earlier Presentations archive easier to scan by replacing its single long list with three expandable era groups: 2020–2024, 2013–2018, and 2011–2012. The newest group is open by default; the complete earlier history remains available without dominating the page.

Confirmed the focused Technical Writing résumé as the sole public résumé exception and retained its `View Technical Writing Experience` link in the Technical Writing portfolio header. The specialized document presents a substantially different history from LinkedIn; general site pages continue to direct visitors to LinkedIn instead of offering a downloadable résumé.

Files changed:

- `work/index.html`
- `work/visa-learning-intake/index.html`
- `work/ai-academy/index.html`
- `work/ai-organizational-readiness/index.html`
- `work/ziplines-ai-automations/index.html`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`
- `index.html`
- `resume/index.html`
- `technical-writing/index.html`
- `writing/index.html`
- `speaking/index.html`

## 2026-08-10

Changed the public-facing portfolio page label from `Work` to `Portfolio` while preserving the existing `/work/` route, file paths, section IDs, and link behavior. Updated the shared header label across the site, Portfolio page metadata and hero identity, portfolio-return/footer links, the homepage portfolio CTA and highlight card, and the About link label from `Selected Work Portfolio` to `Selected Portfolio`. Section names such as Featured Work and Professional Work remain because they describe the body of work rather than the page label.

Files changed:

- `index.html`
- `resume/index.html`
- `writing/index.html`
- `speaking/index.html`
- `technical-writing/index.html`
- `work/index.html`
- `work/the-whom/index.html`
- `work/mission-responsible-ai/index.html`
- `work/visa-learning-intake/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-08-10

Added Recruiter Scam Check to Professional Work immediately after the AI-Ready Recruiting Workshop. The new card links to the Replit tool in a new tab, describes its recruiter-message and sender-detail risk review, and clarifies that it flags risk indicators rather than making a definitive fraud determination.

Files changed:

- `work/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-08-10

Applied Michelle's About and Speaking review edits. Removed the technical-writer resume callout from the About hero and the resume card from the bottom review-links grid. Reordered that grid to LinkedIn, Presentation Library, Selected Work Portfolio, and Technical Writing & Editing Portfolio, with the focused technical-writing portfolio opening safely in a new tab. Updated the Ziplines Education AI Essentials date range to December 2024–January 2026.

Files changed:

- `resume/index.html`
- `speaking/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-08-10

Reduced the shared blue avatar hero's vertical footprint across Work, Writing, About, Speaking, and Technical Writing pages. Tightened the hero-specific title scale and vertical padding, reduced the avatar size, and refined the existing tablet/mobile treatment so meaningful following content remains visible in a typical laptop viewport without changing page content or navigation.

Files changed:

- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-08-10

Reframed the Visa-originated case study and Featured Work card as `Learning Intake Triage Workflow`. Removed the prominent status treatment and presented the work as a proposed workflow design Michelle can explain live, without implying production use. Expanded the page with its one-line architecture, guided-intake behavior, eight-step implementation approach, modality decision cues, and governed handoff principle: guided discovery, transparent recommendation, human confirmation, structured routing, and instructional-design judgment.

Files changed:

- `work/index.html`
- `work/visa-learning-intake/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-08-10

Applied Michelle's review edits to the reorganized Work and Writing pages. The Mission: Responsible AI card now identifies the course as a self-directed portfolio sample based on Michelle's `From Risk to Responsibility` white paper. Vinyl Curator Capstone now leads Graduate Program Projects, and the focused Technical Writing & Editing portfolio appears second in Learning and Technical Writing Samples. Reordered Writing articles to lead with the Muppet, Agile, and transformational-change pieces and place the prompting article last. Corrected the `Action 2: Learning at Scale` card to credit co-authors Brandon Carson and Dr. Markus Bernhardt.

Files changed:

- `work/index.html`
- `writing/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-08-10

Reorganized the Writing page into four clear sections: Featured Writing; Books, Guides, and Long-Form Work; Articles; and Personal Projects and Archive. Featured Writing now contains exactly three resources in the approved order: the AI governance guide, the ATD instructional-design guide, and the Training Magazine capability-architects article. Preserved the remaining book, article, and archive cards; added a compact accessible section navigator and a Back to top link after every major section. All destination cards open safely in a new tab, while in-page navigation remains same-tab.

Files changed:

- `writing/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-08-10

Reorganized the Work portfolio into five clear sections: Featured Work, Professional Work, Graduate Program Projects, Learning and Technical Writing Samples, and Earlier Experiments and Archive. Featured Work now contains exactly four items. Added a portfolio-safe Visa Learning Intake Workflow case study that explicitly identifies the agent/workflow as designed but not built or deployed because the initiative ended, while documenting the intended human-confirmed, transparent, governed handoff at a non-proprietary level. Updated the compact on-page section navigator and added an accessible Back to top link after every major section. Removed the two website cards and the two prompt-writing job aids from the Work page while preserving the existing archive.

Files changed:

- `work/index.html`
- `work/visa-learning-intake/index.html`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-08-10

Added Mission: Responsible AI to the Current AI work portfolio and identified it as a self-directed sample created to demonstrate Michelle's current approach to scenario-based eLearning and responsible AI. The new card opens a dedicated introduction page in a new tab before linking to the standalone ChatGPT Sites course. The introduction links its first white-paper reference to the hosted `From Risk to Responsibility` PDF and documents Michelle's design and subject-matter authorship, the iterative Codex-assisted build, the three adaptive missions, and potential SCORM, xAPI, and cmi5 LMS instrumentation.

Files changed:

- `work/index.html`
- `work/mission-responsible-ai/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-08-03

Normalized descriptive text weight across the Work page cards. Linked cards previously inherited the global bold link weight while non-linked `<article>` cards rendered the same descriptive markup at normal weight. Card descriptions now explicitly use normal weight, while titles, metadata, link labels, and tags retain their intended emphasis.

Files changed:

- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-08-03

Reconciled the projectless "Find technical writing samples" task handoff with the canonical iCloud project. The public portfolio, resume, deployment status, and merged PR history were already documented, so no duplicate release entries were added. Copied the private ATS resume, application copy, portfolio research notes, and resume/sample preparation scripts into `private/technical-writing/` so they sync across Michelle's Macs. The private folder is excluded from Git because it contains personal contact information; the previous temporary task folder is no longer the canonical working location.

Files changed:

- `.gitignore`
- `README.md`
- `CHANGELOG.md`
- `private/technical-writing/outputs/` (iCloud-only; Git-ignored)
- `private/technical-writing/work/` (iCloud-only; Git-ignored)

## 2026-08-03

Removed Michelle's phone number from the public website resume PDF while retaining it in the private ATS Word resume and paste-ready application copy. Updated the resume generator so future public PDF refreshes preserve this privacy choice.

Files changed:

- `resume/technical-writer-editor-resume.pdf`
- `README.md`
- `CHANGELOG.md`

## 2026-08-03

Corrected Michelle's education status from MSc candidate to completed MSc in AI in Business from Arizona State University. Corrected Write Technology dates to 2003–2013. The downloadable Word resume is now a separate black-only ATS version, while the public website PDF retains the branded visual treatment.

Files changed:

- `resume/technical-writer-editor-resume.pdf`
- `resume/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-08-03

Added a focused Technical Writer & Editor resume and made it the primary resume linked from the About and Technical Writing pages. The two-page resume leads with recent documentation and technical-communication work, retains official recent job titles, and presents older direct technical-writing roles as undated selected foundations. A separate paste-ready application text file is maintained outside the published site for online forms.

Files changed:

- `resume/technical-writer-editor-resume.pdf`
- `resume/index.html`
- `technical-writing/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-08-03

Refined the Technical Writing & Editing portfolio before publication. Replaced the unmarked R.A. Jones manual with an undated case study based on Michelle's visible substantive-editing comments in a Brandon Carson article. Created locally hosted portfolio copies of the proposal edit, software quick-start guide, style guide, and Oracle job aid; removed production dates and document timestamps while retaining dates that are necessary to the source content, such as citation years and date-format examples. Replaced private Drive links with stable site links, scrubbed production timestamps from the AI governance PDF metadata, and corrected the new page's footer copyright line to match the rest of the site.

Files changed:

- `technical-writing/index.html`
- `technical-writing/samples/brandon-carson-substantive-editing-case-study.pdf`
- `technical-writing/samples/engineering-proposal-edit.pdf`
- `technical-writing/samples/software-quick-start-guide.pdf`
- `technical-writing/samples/training-development-style-guide.pdf`
- `technical-writing/samples/oracle-learning-paths-job-aid.pdf`
- `writing/from-risk-to-responsibility-ai-governance.pdf`
- `.gitattributes`
- `README.md`
- `CHANGELOG.md`

## 2026-08-03

Added a focused, shareable Technical Writing & Editing portfolio for contract prospects. The new page presents six curated, undated samples covering substantive proposal editing, industrial-manual editing, software documentation, style-guide development, enterprise job aids, and AI-governance writing. Added a prominent entry point from the broader Work sample library and documented the permanent route.

Files changed:

- `technical-writing/index.html`
- `work/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-07-29

Replaced the hosted AI Governance ebook with Michelle's corrected copy. The visible 16-page document remains unchanged, while its PDF properties now identify the title as "AI Governance in Your Organization" and the author as Michelle Lentz. The public URL remains the same.

Files changed:

- `writing/from-risk-to-responsibility-ai-governance.pdf`
- `README.md`
- `CHANGELOG.md`

## 2026-07-29

Added the 16-page AI Governance ebook to the GitHub Pages repository and changed its featured Writing card from Clarity Consultants' moving file location to the stable michelleslentz.com PDF URL. The same public URL can be shared on LinkedIn.

Files changed:

- `writing/from-risk-to-responsibility-ai-governance.pdf`
- `writing/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-07-28

Added compact "On this page" section menus below the Work and Speaking page heroes. Each menu links to every major page section, with smooth scrolling, sticky-header offset, responsive wrapping, and accessible navigation labels.

Files changed:

- `work/index.html`
- `speaking/index.html`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-07-28

Updated the Musical Grammar Rectifier Work card so its internal case-study link opens in a new tab.

Files changed:

- `work/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-07-28

Added the Vinyl Curator MSc in AI in Business capstone, including the 4.0 result and its verified React/TypeScript/Firebase/Firestore/Express stack. Added Open Weights with the interactive explainer as the primary experience and the related LinkedIn post as a secondary link. Reordered the Current AI work grid into Michelle's requested five rows.

Files changed:

- `work/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-07-23

Added Michelle's intended Firebase-backend rebuild to the archived BrandonBot description. Added Brain, Heart, and Courage as an upcoming February 2027 session at Training 2027 Conference & Expo, using the ATD session title and description and linking to the conference site.

Files changed:

- `work/index.html`
- `speaking/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-07-23

Moved the Code Translator into the third position in Current AI work, ahead of the Brain, Heart, and Courage session. Expanded the card to identify its Python backend and JavaScript, CSS, and HTML interface and static pieces.

Files changed:

- `work/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-07-23

Added the Code Translator to the Current AI work section of the Work page. The external card opens the live Replit app in a new tab and describes its audience-specific explanations for engineers, product managers, and executives.

Files changed:

- `work/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-06-26

Reordered the top Work page section to lead with the 2026 AI Organizational Readiness Tool, AI Suitability Matrix, and Brain/Heart/Courage session, then follow Michelle's requested row order through the AI/change, recruiting, SME, prompting, Musical Grammar, and website cards. Updated the Organizational Readiness Tool card for agentic AI and pointed it to `https://ready.innovate-elevate.ai`.

Files changed:

- `work/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-06-12

Updated the Structured Prompt Tool card to use the public Claude artifact URL instead of a logged-in Claude chat artifact URL.

Files changed:

- `work/index.html`
- `CHANGELOG.md`

## 2026-06-12

Repaired the AI Academy Storyline sample so GitHub Pages can load the generated course assets with the exact mixed-case filenames Storyline references. Confirmed the course starts locally from `http://localhost:8080/samples/ai-academy-ethics/` and displays the welcome slide instead of the blank player.

Files changed:

- `samples/ai-academy-ethics/`
- `README.md`
- `CHANGELOG.md`

## 2026-06-12

Updated the Work page links for the AI Organizational Readiness Tool and Structured Prompt Tool to their current Claude URLs.

Files changed:

- `work/index.html`
- `CHANGELOG.md`

## 2026-06-11

Added Grammar Girl back to the Archive section as a late-1990s style-guide site that was written up in USA Today in 1998.

Files changed:

- `work/index.html`
- `CHANGELOG.md`

## 2026-06-11

Added Neon Pop Quiz GPT to the Archive section and confirmed the Grammar Review Bot URL.

Files changed:

- `work/index.html`
- `CHANGELOG.md`

## 2026-06-11

Reordered the Work page for interview review so training samples lead the Current AI work section, with the three AI/change conference sessions grouped together and the site-build cards moved to the end. Updated conference-session titles and descriptions, revised the Core4 hybrid-session wording, and moved the 2023 UPS MyHR/Workday item near the top of Additional work samples as a training module.

Files changed:

- `work/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-06-11

Added four recent hour-long conference sessions as training/workshop samples: Brain, Heart, and Courage; Positive Change Management for HR; Brave New Learning; and Muppet Magic for Next-Gen Learning. Kept the three AI/change management sessions in the top Work section and placed the non-AI Core4 hybrid session in Learning + writing.

Files changed:

- `work/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-06-11

Added a top-section Work page card for the AI-Ready Recruiting Workshop, a recent instructor-led training sample for L&D recruiters evaluating AI skills. Linked directly to the participant guide, slides PDF, handout, interview Q&A examples, and the full shared Google Drive folder.

Files changed:

- `work/index.html`
- `README.md`
- `CHANGELOG.md`

## 2026-06-11

Clarified the permanent synced project folder location, noted that this machine is the MacBook Pro and the MacBook Air is named `dolly`, and made the README/CHANGELOG check-in workflow explicit for the start of each Codex session and after meaningful changes.

Files changed:

- `README.md`
- `CHANGELOG.md`

## 2026-06-03

Added a one-page portfolio case study for the n8n/GPT-4o Musical Grammar Rectifier workflow, including a Work page entry beside the AI Suitability Matrix, live n8n form links, workflow notes, troubleshooting lessons, and next-iteration ideas around governance and expanded output.

Files changed:

- `work/the-whom/index.html`
- `work/index.html`
- `assets/site.css`
- `README.md`
- `CHANGELOG.md`

## 2026-06-01

Added a README note that the current working directory should be kept in iCloud under `Documents/_AI-Workspace/Codex` for cross-laptop continuity.

Files changed:

- `README.md`
- `CHANGELOG.md`

## 2026-05-31

Confirmed GitHub Pages HTTPS is provisioned and enforced. Updated the repo to match the live apex-domain setup at `https://michelleslentz.com/`, with `www` redirecting to the apex domain.

Files changed:

- `CNAME`
- `README.md`
- `deployment.md`
- `CHANGELOG.md`
- `index.html`
- `resume/index.html`
- `work/index.html`
- `writing/index.html`
- `speaking/index.html`
- `site.webmanifest`

## 2026-05-31

Prepared the site to move production hosting from Netlify to GitHub Pages after the live domain began returning Netlify `503` responses.

Files changed:

- `CNAME`
- `.nojekyll`
- `about/index.html`
- `README.md`
- `deployment.md`
- `CHANGELOG.md`
- `index.html`
- `resume/index.html`
- `work/index.html`
- `writing/index.html`
- `speaking/index.html`
- `site.webmanifest`
- `netlify.toml`

## 2026-05-28

Initial GitHub setup for the recovered Netlify static site.

Files changed:

- `README.md`
- `CHANGELOG.md`
- `.gitignore`
