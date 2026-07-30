# OpenRouter Landing (Concept)

A concept redesign of a landing page for an LLM API router, built as a frontend
design exercise. Dark, minimal, engineering-forward aesthetic with a WebGL shader
hero and a quiet ambient background.

> Concept / design exercise. Not affiliated with OpenRouter.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Three.js (animated shader hero)

## Getting started

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Sections

Hero (shader background) · provider logo wall · unified-API values (bento) ·
smart routing · drop-in code example · model marketplace · usage stats · footer.

## Notes

- The hero background is a Three.js fragment shader recolored to the brand accent;
  it honors `prefers-reduced-motion`.
- The ambient glow behind the content is driven by CSS variables
  (`--glow-x`, `--glow-y`, `--glow-o`, `--glow-blur`, `--glow-w`, `--glow-h`) in
  `src/index.css`, so its position, size and intensity can be adjusted in one place.
