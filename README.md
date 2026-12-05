# What is Jev?

A 21-slide React presentation built with Vite and React Router. A warm canvas with cobalt, violet, teal, and coral accents, colorful technical diagrams, exact-value charts, responsive layouts, with the supplied founder portrait and Doom screenshot. Styling uses Tailwind CSS v4 with its Vite plugin.

## Run locally

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Build production files with `npm run build`; use `npm run preview` to review the result.

## GitHub Pages

Use **this folder as the root of your GitHub repository**. Push it to the `main` branch. In the repository, open **Settings → Pages → Build and deployment → Source → GitHub Actions**. The included `.github/workflows/deploy.yml` installs dependencies, runs tests, builds, and deploys `dist` automatically on every push to `main`. You can also deploy manually from **Actions → Deploy presentation to GitHub Pages → Run workflow**.

Presentation: https://fantomblackstar.github.io/what-is-jev/

The workflow expects `package.json` at the repository root. If you put this project inside a larger repository, adapt the workflow working directory and artifact path accordingly.

Vite uses relative asset URLs, and React Router uses hash routes. Each slide has its own shareable page, such as `https://fantomblackstar.github.io/what-is-jev/#/slide/17`. This works with GitHub Pages project paths and direct refreshes without a server rewrite or custom 404 page. No backend or environment variables are required.

## Presenting

- Previous / next buttons, Left / Right arrows, Page Up / Page Down, or Space to advance.
- `F` toggles fullscreen. Home / End jump to the first / last slide.
- Browser back / forward navigation works normally.
- On small screens, slides scroll naturally so the text stays readable.

## Add visuals later

Current media filenames in `public/media/` (the portrait and Doom screenshot are included; the animations can be added later):

| File           | Slide | Intended visual                                |
| -------------- | ----- | ---------------------------------------------- |
| `founder.png`  | 2     | Original UOL portrait of Diogo Almeida         |
| `doom.png`     | 15    | Supplied Jev Doom screenshot                   |
| `driving.gif`  | 17    | Official Decisions API Driving animation       |
| `document.gif` | 18    | Official Decisions API Document type animation |

The presentation automatically displays these files when available; otherwise it shows quiet reserved spaces. For WebP, PNG, or video files, update the corresponding `Media` component call in its individual page under `src/slides/`; videos require a video element. Slides 1, 5, and 16 currently use typography or diagrams instead of optional illustrations/screenshots. Their layouts can be edited in their individual files under `src/slides/` when you have those assets.

## Project structure

```text
src/
  app/
    App.jsx                 Application shell
    routes.jsx              Twenty-one explicit page routes
    usePresentation.js      Navigation, keyboard, and fullscreen behavior
  slides/
    Slide01Introduction.jsx
    ...                     One page component for every slide
    Slide20Conclusion.jsx
    Slide21ThankYou.jsx      Final thank-you and questions page
  components/
    presentation/           Slide layout, navigation, media
    charts/                 Benchmark and probability charts
    diagrams/               Colored flow diagrams and decision network
  data/
    slides.js               Slide metadata and methodology notes
    benchmarks.js           Exact numeric values and display labels
    sources.js              Source links
  styles/
    globals.css             Tailwind theme, font, base rules, motion preferences
  main.jsx                  Minimal React bootstrap only
```

## Editing

The supplied images are already copied into `public/media/`. `jev-reference.png` is kept as the reference for the editable first-slide SVG diagram, which uses a checkmark for Choice. The header and slide overview are removed.

Each page under `src/slides/` owns its content composition, color theme, and Tailwind utility classes. Edit a slide directly without changing a centralized rendering switch. Shared visual elements live under `src/components/`.

Benchmark numbers are separate from their presentation in `src/data/benchmarks.js`. Keep exact display strings such as `$0.0151` and zero-based scales when editing. `src/app/routes.jsx` declares an explicit React Router route for every slide; the HashRouter keeps those URLs compatible with GitHub Pages.

Global colors and typography are declared with Tailwind's `@theme` in `src/styles/globals.css`. The previous monolithic stylesheet and slide switch have been removed.

The application uses a centered presentation frame capped at 1920px wide. On large screens, a shared, height-aware root scale increases text, chart labels, media, and spacing together (up to 150%). The frame stops growing vertically at a 1200px minimum stage height, while longer content can still expand naturally. Laptop and mobile text sizes retain the default scale. Adjust the frame in `src/app/App.jsx` and the responsive type scale in `src/styles/globals.css`.

Inter loads from Google Fonts; system fonts are the fallback if offline.

## Content provenance

The supplied 20-slide Markdown is preserved as `content-source.md`. Technical claims and benchmark numbers are carried over from that source and are not independently fact-checked. In particular, slide 16's API/model claims and dates should be verified against the linked documentation before public sharing. Benchmark values are illustrative of the cited evaluations, not universal performance guarantees. Slide 15's metrics are explicitly labeled TypeSafe-reported demo figures, not independent benchmarks.

Slide titles match the supplied Markdown exactly. Slide 20 contains the original three concluding points, followed by an additional thank-you and questions slide.

## Live driving demo (slide 17)

Slide 17 renders an SVG road, moving barriers, and a steering car directly in React. A local simulation samples the scene every second and briefly highlights the road border. Only one barrier row appears at a time; it fully leaves the road before the next row arrives, and the chosen lane stays clear. New barriers scroll in from above with a smooth opacity fade, then fade out at the bottom. The car waits until the fade-in finishes before its reaction delay and lane change. Its chosen safe lane receives 0.90–0.98 probability; all three probabilities total 1.00. Blocked alternatives receive lower scores than open alternatives. These are illustrative local values, not API predictions.

Use Pause / Resume to control playback, or select a safe open lane. Lane changes are temporarily unavailable close to a barrier to prevent crossing into it. Reduced-motion users start with the demo paused. The animation stops when the slide unmounts and does not advance in hidden browser tabs.

Simulation checks: `node --test src/components/driving/drivingSimulation.test.js`.

## Live document demo (slide 18)

The document-classification demo cycles through exactly three fictional cards: Invoice, Receipt, and Contract. Every two seconds, the left card and the right probability bars update together. Probabilities total 1.00 and are simulated locally. The animation runs automatically without visible controls. It respects reduced-motion preferences, and the timer is cleared when leaving the slide.

Document checks: `node --test src/components/documents/documentExamples.test.js`.
