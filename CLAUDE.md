# Heroes Archive

Personal archive of fictional heroes (film, TV, games, comics, literature): what each one teaches, their virtues, strengths and flaws, and when to look to them. React + TypeScript + Vite, static, no backend.

## Commands
- `npm run dev` (port 5181, strict; launch config `heroes-archive`). Start servers with `preview_start`, not Bash.
- Before every commit: `npm run typecheck`, `npm run lint` and `npm run build`. No test runner is set up yet.
- Typecheck is `tsc -b --noEmit`: the root `tsconfig.json` only has references, so a plain `tsc --noEmit` checks nothing.

## Where things live
- `src/data/heroes.ts`: the `Hero` type, the `Category` union, the `virtues` list (the `Virtue` type comes from it), the `needs` list (the situations under "What do you need today?", with the `Need` type) and every hero entry. Adding a hero means one entry here with a unique `id`, a `primaryVirtue` that is also in its `virtues`, the `needs` it answers (two or three heroes per need), and `image: portrait(id, initials, colour)`, a generated SVG placeholder.
- `src/components/`: `HeroGrid`, `HeroCard`, `HeroDialog` (native `<dialog>`), `HeroDetail`, `HeroReflections`, `ReflectionForm`, `ReflectionItem`, `RelatedHeroes`, `Journal`, `NeedPicker`, `SearchBar`, `CategoryFilter`, `VirtueFilter`, `Header`.
- Styles: `src/styles/global.css`. Theme colours are variables on `:root`, light theme on `:root[data-theme='light']`. `src/useTheme.ts` picks the theme: it follows the device unless the toggle overrides it.
- `src/useNavigation.ts`: the open hero and the journal, kept in the browser history so back closes them.
- `src/useReflections.ts`: the user's own notes, in `localStorage` under `reflections`. The export file has the same format. Notes exist only in the user's browser, so a change to the `Reflection` type must still read old notes and old export files.
- Related heroes are computed from shared virtues in `RelatedHeroes.tsx`. There is nothing to fill in per hero.

## Rules
- Hero picks and the wording of lessons are the user's: suggest, don't rewrite existing entries unasked.
- macOS: `sed -i ''`.
