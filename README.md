# LLM Evaluation & Observability Platform

A dashboard that helps a team decide whether a new version of its AI instructions is ready to use, or is worse than the old one.

[Live demo](https://llm-evaluation-observability-platfo.vercel.app). This is a demonstration with invented data.

![Dashboard with pass rate, regressions, latency, cost and pending reviews](docs/screenshots/kpi-dashboard.png)

*All figures are sample data. The line under the title has been reworded since this screenshot.*

## How it works

1. Each test case has a score for the old version and a score for the new one.
2. The dashboard shows how many cases pass and where the new version got worse.
3. Fixed rules give a recommendation: ship, needs review, or hold.
4. A person opens the problem cases and compares the two answers side by side.
5. They approve, ask for a fix or ignore, and the action appears in a log.

## Try it

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Built with

Next.js, React, TypeScript, Tailwind CSS and Vitest.

## What works and what doesn't

- Works: the screens, the comparison, the recommendation rules and the review queue, with 8 automatic tests.
- It does not call or evaluate any AI model. Scores, answers, costs and response times are sample data written in the code.
- Reviewer actions are lost when the page is reloaded.
- Not built: receiving real results, calculating scores in the background, a database.

More: [technical details](docs/DETAILS.md).
