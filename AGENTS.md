# AGENTS.md — Project Hub maintenance contract

## Source of truth
This repository is the sole source of truth for Project Hub source, lessons, tests, and deployment. Read README.md and this file before changes; read COURSE-CHECKS.md for lesson review evidence. Do not rely on chat history or another repository.

## Architecture
- Vite + React; entry: src/index.html → src/main.jsx.
- UI/routes: src/main.jsx; course units: src/units.json; supplemental exercises/references: src/cases.json.
- Diagrams: src/Diagram.jsx; styles: src/style.css.
- 32 units expand to 40 lessons: AI V3.2 (18), CT107D U0–U7 (8), EdgeGuard V2.0 (14).
- Tests: lessons.test.mjs. Optional Edge live-site check: live.mjs.
- Build output: ignored build/ directory.

## Required workflow
1. Inspect relevant files and conventions before editing.
2. Make minimal changes; no unrelated refactors, redesigns, or features.
3. Preserve lesson order, route IDs, exercise/case mapping, Chinese instructional content, and responsive behavior.
4. For lesson edits, align prerequisites, principles, examples, common errors, independent exercises, checks, and references.
5. Never equate generated content, completed tasks, or passing tests with learner mastery.
6. Run npm ci when dependencies change; run npm test and npm run build for source changes.
7. Pushes to main trigger GitHub Actions verification, build, and Pages deployment. Do not synchronize a second repository.
8. Pages deployment source must be GitHub Actions.

## Privacy
This repository is public. Never commit personal databases, study logs, private backups/notebooks, credentials, tokens, or personal identifiers. Do not import local data/ or backups/ without explicit review and public-release approval. Do not copy the private repository's Git history; only reviewed working-tree files may be migrated. Do not add remote tracking or collection of learner progress.

## Non-goals
No feature additions, redesign, private learning-record migration, or speculative restructuring unless explicitly requested.
## Product and teaching requirements
Keep one free, login-free static website with three independent routes. Preserve AI V3.2, CT107D measurement and counting labs, and EdgeGuard V2.0 stages 0–5 and RQ1–RQ4. Keep local-only reading progress, direct course links, keyboard and mobile navigation, folded solutions and manual assessment copying. Do not introduce accounts, hosted tutors or management services.
Teach in Chinese for first-year electronics students. Derive lessons from independent assessments. Explain prerequisites and terminology before use, show worked examples, assumptions and failure cases. Verify calculations and code. Select a free, precise reading with scope and time or provide self-contained instruction. Never reveal the complete independent project solution. Keep hardware, model and research evidence distinct from browser tests.
Pages must use workflow deployment. Vite resolves outDir relative to src. Validate the actual served content and all lessons after deployment. Preserve the public path and never add another publishing repository.
