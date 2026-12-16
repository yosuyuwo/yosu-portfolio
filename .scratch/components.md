# Component ledger

Shapes proposed but not yet built. The codebase is the source of truth for what exists.

- **WorkHero** — /work/[slug] — near-full-screen hero on the work's own surface colour: back link, title in the site's sans + one-line subtitle near the top, then a rebuilt page of the work (Elevate: its schedule, `ScheduleReplica`) animating underneath, faded at the top; stack strip + Visit site below. Each work needs its own replica.
- **FloatingVideo** — /work/[slug] — small looping cover video, bottom-right, shown once the hero is mostly scrolled past; minimise leaves a 4px sliver, restored by click or drag; click opens the video dialog.
- **CaseStudyNav** — /work/[slug] — sticky right aside listing the case-study sections, a GSAP indicator tracking the section in view; clicking scrolls to it.
- **AskSuggestions** — /work/[slug] — per-work question buttons that open the existing chat panel (`useChatPanel`) and send the question (`useChatSession().send`). Echo risk: `app/_components/chat/_components/suggestions.tsx` already renders suggestion buttons; share its shape rather than fork it.
- **DecisionArticle** — /work/[slug] — blog-style decision: h3, 2–3 paragraphs, full-width zoomable figure with a plain caption.
- **ResearchFindings** — /work/[slug] — ruled rows: what was seen (muted) beside what it changed, then one pull-quote insight.
- **OutcomeNumbers** — /work/[slug] — three large serif figures with a one-line label each, above the outcome prose.
