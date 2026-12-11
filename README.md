# نايترو كيم — Nitro Chem

A chemistry academy for Egyptian secondary students (الثانوية العامة), presented as **Mohamed Nitro's own teaching platform**. Arabic first with a full RTL layout and an English toggle, built with Next.js (App Router) and exported as a static site for GitHub Pages.

**Live demo:** https://rosie-builds.github.io/nitro-chem/

> **Demo build.** Every number, testimonial and result figure in the site is sample data. There are no invented credentials, certificates or school logos, and no payment happens anywhere. The footer says so in both languages.

## What is in it

- **Home** — hero with the teacher portrait, six-chapter catalogue, four-step "how you benefit" section, sample student feedback, FAQ and closing calls to action, all in the JAW Academy palette studied from the reference site.
- **Courses catalogue** (`/courses`) — filter chips by chapter (plus a "has free lessons" filter) and a live search across chapter titles, unit titles and every lesson title.
- **Chapter pages** (`/courses/[chapter]`) — the real curriculum: units, then lessons with durations, free-preview badges and a one-line summary each, plus a side card for the chapter quiz.
- **Lesson pages** (`/courses/[chapter]/[lesson]`) — lesson summary, the key points in the order of the steps, previous/next navigation and the unit list.
- **Quizzes** (`/quiz/[chapter]`) — one question at a time, instant marking, an explanation after every answer, a score ring at the end with a per-question review, and a retake.
- **Pricing** (`/pricing`) — three plans with a per-term / monthly toggle that recalculates all three prices.
- **About** (`/about`) — the teacher, the teaching method, what is on the platform, and the demo disclaimer.
- **Contact** (`/contact`) — trial-session booking form with a success state (client-side only), plus booking details.
- **404 and offline** — a styled not-found page and a cached offline page served by the service worker.
- **PWA** — web manifest, 192/512/maskable icons, an offline shell, installable on a phone.
- **Bilingual** — Arabic (default, RTL) and English, switchable from the header, remembered in `localStorage` and applied before first paint so the layout never flips after load.
- **Motion** — framer-motion scroll reveals, all disabled when the visitor asks for reduced motion.

## The chemistry curriculum

Six chapters, 37 lessons, six quizzes — real Egyptian secondary chemistry in Arabic, written for a student revising the syllabus:

| # | Chapter | Units | Lessons |
|---|---------|-------|---------|
| 1 | الكيمياء العضوية | 3 | 9 |
| 2 | الاتزان الكيميائي | 3 | 6 |
| 3 | الكيمياء الكهربية | 3 | 6 |
| 4 | الكيمياء الحرارية | 2 | 5 |
| 5 | التركيب الذري والروابط | 2 | 6 |
| 6 | المحاليل والتركيز | 2 | 5 |

Each quiz question carries the correct answer and a written explanation of why it is right and the others are not. The first lesson of every chapter is marked as a free preview.

## Stack

- Next.js 15.5 (App Router), React 19, TypeScript, `output: "export"` with `basePath: /nitro-chem`
- framer-motion, gated on `prefers-reduced-motion`
- Self-hosted Arabic type: Tajawal (body) and El Messiri (display), loaded with `next/font/local` — no font CDN at runtime
- Plain CSS design system in `src/app/globals.css` (no UI framework), palette and section rhythm studied from https://jawacademy.net/
- Content lives in `src/content/` as typed data (`chapters-a/b/c.ts`, `site.ts`), so lessons and quizzes are edited as data, not markup

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000/nitro-chem/
npm run build    # static export into out/
```

To preview the exported build exactly as GitHub Pages serves it:

```bash
mkdir -p /tmp/serve && ln -s "$PWD/out" /tmp/serve/nitro-chem
cd /tmp/serve && python3 -m http.server 8099
# open http://127.0.0.1:8099/nitro-chem/
```

## Verification

`scripts/verify.mjs` drives the exported site in headless Chrome (puppeteer-core) and checks every page at 1440 and 390 in both languages: horizontal overflow, broken images, console errors, failed requests, the catalogue filters and search, a chapter, a lesson, the full quiz flow with instant marking and scoring, and the pricing toggle. Screenshots land in `screenshots/`.

```bash
WIDTHS=1440 node scripts/verify.mjs
```

`scripts/verify-live.mjs` runs the same checks against the deployed GitHub Pages URL, plus a live click-through.

Last run: 16 page audits across both widths and both languages, **0 horizontal overflow, 0 broken images, 0 console errors** on any real page (the only 404s are the deliberate not-found test and the browser's root `/favicon.ico` probe, which GitHub Pages serves at the account root rather than the project path). Catalogue filter narrows 6 chapters to 1, search for "لوشاتلييه" returns the equilibrium chapter, the quiz marks 5/5 with an explanation on every question, and the pricing toggle moves 350/700/1200 to 120/250/420 EGP.

Against the live URL (1440 Arabic, 1440 English, 390 Arabic; nine routes each): **0 horizontal overflow, 0 broken images, no console errors on any real page**, the catalogue filter narrows to one chapter, the lesson opens, the quiz scores 100% on the live site, and the pricing toggle still switches 350/700/1200 to 120/250/420.

## Screenshots

### Home, Arabic (1440)
The hero leads with the teacher portrait inside a soft blue gradient frame, then the promise, the free-lesson note and the three headline numbers.

![Home in Arabic at 1440](screenshots/01-home-1440-ar.png)

### Home, English (1440)
The same page in English: LTR layout, the whole page switched from the header toggle.

![Home in English at 1440](screenshots/02-home-1440-en.png)

### Courses catalogue (1440)
Six chapter cards with lesson counts, total minutes and a free-lesson badge, under filter chips and a search box.

![Courses catalogue at 1440](screenshots/03-courses-1440-ar.png)

### Catalogue search (1440)
Typing a lesson topic narrows the catalogue to the chapter that contains it.

![Search results at 1440](screenshots/17-search-1440-ar.png)

### Chapter with the real curriculum (1440)
Units, then lessons with durations, free-preview badges and summaries, with the chapter quiz card alongside.

![Chapter page at 1440](screenshots/05-chapter-1440-ar.png)

### Lesson page (1440)
The lesson summary, the key points in the order of the steps, and previous/next navigation through the unit.

![Lesson page at 1440](screenshots/07-lesson-1440-ar.png)

### Quiz, instant marking (1440)
One question at a time; the answer is marked the moment it is chosen and the explanation appears underneath.

![Quiz question at 1440](screenshots/19-quiz-question-1440-ar.png)

### Quiz result (1440)
A score ring, a verdict, and a per-question review with the correct answer and its explanation.

![Quiz result at 1440](screenshots/20-quiz-score-1440-ar.png)

### Pricing with the term/monthly toggle (1440)
Three plans, recalculated by the toggle.

![Pricing at 1440](screenshots/09-pricing-1440-ar.png)

### About the teacher (1440)
The portrait again, with the method and the demo disclaimer.

![About at 1440](screenshots/11-about-1440-ar.png)

### Contact and booking (1440)
Trial-session form with a success state, plus booking details.

![Contact at 1440](screenshots/13-contact-1440-ar.png)

### 404 (1440)
A styled not-found page rather than a bare error.

![404 page at 1440](screenshots/15-404-1440-ar.png)

### Phone: home (390)
On phones the portrait leads, then the promise, the calls to action and the numbers.

![Home on a phone at 390](screenshots/01-home-390-ar.png)

### Phone: chapter (390)
The curriculum stacks cleanly at 390 with no horizontal overflow.

![Chapter page on a phone at 390](screenshots/05-chapter-390-ar.png)

### Phone: pricing (390)
Plans stack into one column and the toggle keeps working.

![Pricing on a phone at 390](screenshots/09-pricing-390-ar.png)

## Deploy notes

- `next.config.mjs` sets `basePath: /nitro-chem`, so the site expects to live at `https://<user>.github.io/nitro-chem/`.
- The `gh-pages` branch holds the contents of `out/` plus a `.nojekyll` file; `main` holds the source.
- Changing the repository name means changing `repo` in `next.config.mjs`, `start_url`/`scope`/icon paths in `public/manifest.webmanifest`, and the `BASE`-relative paths in `public/sw.js` (the worker derives its own scope, so only the precache list and manifest need the name).

## Licence and credits

Demo/portfolio build. Design direction, palette and section rhythm are inspired by [JAW Academy](https://jawacademy.net/); no text, imagery or assets were copied from it. All chemistry content written for this build.
