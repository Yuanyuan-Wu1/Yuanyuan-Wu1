# Homepage v2 — copy draft (Hero + Now + Featured Projects + Principles)

Target structure (1–2.5 screens): Hero → Explore by interest → Now → 3 featured projects → How I build → Contact.
Maps onto existing code: `heroSection`, `projectsSection`, `navbarSection` in `src/utils/portfolio.ts`; new containers `Now.tsx`, `Explore.tsx`, `Principles.tsx`.

> Items marked  are claims I took from your resume summary — verify wording/numbers before publishing.

---

## 1. Hero

- Eyebrow: `Hello 👋, I'm`
- Title: **Yuanyuan Wu.**
- Tagline: **Full-Stack × AI Systems × Product Execution**
- One-liner (value prop):
  > I build full-stack products where AI actually has to work in production — real-time pipelines, reliable state, and workflows people can trust.
- Chips (under one-liner): `React / Next.js` · `Backend & AI Workflows` · `U.S. Permanent Resident — no sponsorship required` 
- Special text: `M.S. @ Northeastern University · Open to Software Engineer roles (Full-Stack / Backend / AI Apps)`
- CTAs: **See projects** (primary) · **Resume (PDF)** · **Email me**

## 2. Explore by interest

| I'm here to… | Go to |
|---|---|
| Judge the engineering | Featured projects (architecture + repos) |
| See real product work | Experience → EZaspie AI |
| Get the resume fast | Resume PDF |
| Talk | Email · LinkedIn · Calendly (30 min) |

## 3. Now (Working Board)

Three compact cards, each with a status tag. Update monthly; add "Last updated: <month year>".

- **Building** — Rebuilding this portfolio: homepage v2, project case studies instead of tech-stack lists. `In progress`
- **Shipping** — AI meeting-transcription Chrome extension: polishing the demo and write-up. `Polishing`
- **Looking for** — Full-stack / backend / AI-application engineering roles. `Open`

## 4. Featured projects (problem → system → mechanism)

### AI Meeting Transcription — Chrome Extension (private, local-first)
- **Friction:** Live-captioning a meeting usually means sending the audio to a cloud service. I wanted transcript + summary with the audio never leaving the laptop.
- **System:** The extension captures a tab's audio (MV3, `getDisplayMedia` → `MediaRecorder`) and streams it over a WebSocket held by the service worker (heartbeat pings, exponential back-off reconnect) to a FastAPI backend. One long-lived `ffmpeg` process per client decodes WebM/Opus to PCM; `faster-whisper` transcribes ~5 s windows; a local LLM (LM Studio) turns the transcript into topics, decisions and next steps. `docker compose up` starts the backend.
- **Mechanisms worth reading:**
  - *One continuous ffmpeg stream* — `MediaRecorder` only writes the WebM header in the first blob, so later blobs can't be decoded alone.
  - *Cut at pauses, not fixed 5 s* — picks the quietest 100 ms near the window end, so words aren't split in half.
  - *Whisper runs in a worker thread* — heartbeats keep flowing during transcription.
- **Measured result (M1 Pro, CPU only, 45 s clip):** switching `openai-whisper medium` → `faster-whisper base.en` cut per-window latency from 5,082 ms to 463 ms (~11x), real-time factor from 1.42 (falling behind) to 0.12, and peak memory 4.5 GB → 667 MB (~85% less).
  - Honest caveat to keep on the site: the clip is synthetic (macOS `say`), WER 2.5% → 4.2% (~2 words of 122), and real meetings will be noisier.
- **Known limitation (say it — it builds trust):** a mid-recording reconnect can't decode audio without the WebM header; user restarts the session.
- Demo video: "coming soon" → record it before launch; a 20-s GIF in the project card would be the single best addition.
- Stack (small, last): Chrome MV3 · WebSocket · FastAPI · ffmpeg · faster-whisper · Docker · LM Studio
- Repo: github.com/Yuanyuan-Wu1/ai-power

### t5_grp — CI/CD Pipeline Visualizer (personal project, on PyPI)
- **Friction:** A pipeline YAML with stages, jobs, dependencies and artifacts is hard to reason about as text; mistakes only show up when it runs.
- **System:** `pip install t5_grp` gives a `cicd` CLI that validates a pipeline YAML and renders an interactive HTML diagram: stage-based layout, dependency arrows between jobs, artifacts tracked across stages, light/dark theme and adjustable stage gap.
- **Mechanism worth reading:** YAML (PyYAML) → validated model → Jinja2 template → standalone HTML, so the output needs no server.
- **Engineering rigor:** Poetry packaging, Nox sessions for test/lint/build, pytest with a coverage gate (60% in its README), flake8/Black, GitHub Actions, published to PyPI.
- Stack: Python 3.12 · PyYAML · Jinja2 · Poetry · Nox · pytest · GitHub Actions
- Links: pypi.org/project/t5_grp · github.com/CS6510-SEA-F24/t5-project

### t3-cicd — CI/CD Orchestration Platform (team project, CS6510) — I built the CLI
- **Friction:** Teams need to validate and run pipelines the same way locally and against a remote server, without retyping flags every time.
- **My part:** I owned the client side, `t3-cicd-cli` (Python/Click): the `cicd` command that triggers pipeline validation and runs against a local repo or a remote one, talking to the team's Spring Boot/Kubernetes backend.
  - Features I worked on (from my issues #53, #56, #57 in the repo): **check configuration file** (validate a pipeline config before running), **dry run** (prints the job execution order without executing), and **local run option**.
  - Persistent config (`~/.cicd_config.json`: repo, branch, server, output format plain/json/yaml, local vs remote), with `cicd config` commands to view/update/reset it.
  - Guardrail: refuses to run a local pipeline when the repo has uncommitted changes.
  - GitLab-CI-style YAML for stages, jobs and dependencies.
  - Shipped as an installable wheel; 80% coverage gate (pytest-cov), Black/flake8, Nox sessions.
- **Team system around it:** `t3-cicd-backend` (teammates): Java 21 + Spring Boot microservices (config + pipeline services, shared module), PostgreSQL, Kubernetes with Ingress, `/validate` and `/pipeline/run` APIs. Say "with teammates" on the card so the credit is accurate.
- **Team process:** GitHub Actions for PR-size limit, auto reviewer assignment and the build/test/coverage pipeline; squash-merge only.
- Stack: Python · Click · YAML · Poetry · Nox · pytest · GitHub Actions (system: Spring Boot · Kubernetes · PostgreSQL)
- Repo: github.com/CS6510-SEA-F24/t3-cicd-cli

### EZaspie AI — Software Engineering Intern (Jun–Aug 2025)
- **Friction:** Small businesses lose bookings and payments to missed calls and manual scheduling.
- **System:** Structured JSON drives page components; a 6-step state machine runs the booking flow; payment webhooks are idempotent so retries never double-charge. 
- **Mechanism worth reading:** explicit states + idempotency = flows that survive retries and flaky networks.
- Stack: Node.js/Express · React/Next.js · OpenAI · Twilio · MongoDB

## 5. How I think & build

1. **Find the friction** — start from what breaks for a real user, not from a tech list.
2. **Prototype the riskiest part first** — a small end-to-end slice beats a perfect plan.
3. **Make state explicit** — state machines, idempotency, and reconnects over hope.
4. **Verify before calling it done** — tests, coverage gates, and cross-device checks.

## 6. Contact

> Actively looking for full-stack / backend / AI-application roles. If you have a problem where AI has to be reliable, not just impressive, I'd love to talk.

Email · LinkedIn · Calendly 30-min

---

## Implementation notes (for the next step)

- `heroSection`: update `tagline`, `description`, `specialText`; add chips + 3 CTAs (Hero currently supports one CTA, hidden on desktop — needs extending).
- New `nowSection` in `portfolio.ts` + `Now.tsx` container; insert between Hero and About in `src/pages/index.tsx`.
- `projectsSection`: add optional `friction`, `system`, `mechanism` fields to `ProjectType` (`src/types/index.ts`) and render them in `ProjectCard.tsx`; put the 3 featured projects first, keep the older ones under "More".
- `navbarSection`/`Explore`: anchor links only — no new pages.
- Existing inconsistencies to fix while there: `seoData.url`/`image` are empty; footer says © 2024; the About section's "dual expertise" copy is generic — can shrink once Hero carries the value prop.
