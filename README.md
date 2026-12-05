# What is Jev?

A 21-slide React presentation built with Vite and React Router. A warm canvas with cobalt, violet, teal, and coral accents, colorful technical diagrams, exact-value charts, responsive layouts, with the supplied founder portrait and Doom screenshot. Styling uses Tailwind CSS v4 with its Vite plugin.

# Live is [here](https://fantomblackstar.github.io/what-is-jev/#/slide/1)

## Run locally

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Build production files with `npm run build`; use `npm run preview` to review the result.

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

