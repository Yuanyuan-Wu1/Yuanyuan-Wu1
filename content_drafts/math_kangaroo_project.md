# Math Kangaroo Habit & AI Hint Studio (in progress) — card draft

Status: PLANNED DESIGN, not built. Do NOT add to `projectsSection` until an MVP exists (needs repo/URL/screenshot).
Do not name the kids or their grades on the public site.

- **Friction:** Young learners either skip daily practice or get stuck on a word problem and look up the answer, losing both the habit and the reasoning.
- **System:** A daily-practice web app with a few bite-sized Math Kangaroo problems per day, progress tracking, and an AI hint assistant.
- **Mechanism (planned):**
  - Scaffolded hint levels unlocked by attempts (read the problem → pattern/visual clue → key step), so the model can't spoil the answer.
  - Each problem stores a verified reference solution that grounds the model, so hints don't drift or miscompute.
  - Lightweight habit loop: daily completion, where the student got stuck, time taken.

## Facts still needed before publishing
1. Stack, repo/URL, a screenshot.
2. Which model, and how hint levels are enforced in code.
3. Whether the habit loop is streaks, review of missed problems, or both.
