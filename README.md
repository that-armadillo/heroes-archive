# Heroes Archive

A React + TypeScript Vite app for a personal archive of fictional heroes, virtues, strengths, flaws, and lessons.

## Development

```bash
npm install
npm run dev
```

The dev server runs on http://localhost:5181.

## Hero Data

Hero entries live in `src/data/heroes.ts`.

To use a real image for a hero:

1. Add the image file to `public/heroes/`, for example `public/heroes/jon-snow.jpeg`.
2. In `src/data/heroes.ts`, set that hero's image with:

```ts
image: heroImage('jon-snow.jpeg')
```

Generated placeholder portrait plates can still use:

```ts
image: portrait('hero-id', 'AB', '#d2b06f')
```

Files inside `public/` are served from the site root, so `public/heroes/jon-snow.jpeg` becomes `/heroes/jon-snow.jpeg` in the browser.

## Reflections

Notes that you write on a hero are saved in the browser (`localStorage`), not in this repository. The journal collects them. Use **Export notes** and **Import notes** in the journal to keep a copy or to move them to another device.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```
