# Alejandro Deloach · Portfolio

My portfolio site: projects, about, work experience and contact, on one screen with a nav that swaps panels.
Live at [alejandrodeloach.com](https://alejandrodeloach.com).

React + TypeScript + Vite, no other runtime dependencies.

## Develop

```sh
npm install
npm run dev
npm run build   # type-checks, then builds to dist/
npm run lint
```

## Where things live

- **Content:** everything the site says is in `src/data/content.ts`: name, intro, projects (with highlights and
  screenshots), about text, work history and links. Images go in `public/` (`public/projects/` for screenshots).
- **Views:** `src/components/views.tsx` has the four panels; `src/components/Rail.tsx` the left column.
- **Wood:** the wood-grain trim is drawn in the browser by `src/lib/woodTexture.ts`, from a fixed seed so it looks
  the same every visit. `TAB_WOODS` there sets each nav tab's wood (maple, oak, cherry, walnut).
- **Styles:** design tokens in `src/index.css`, layout and components in `src/App.css`.
- **Icons:** brand icons in `src/components/brandIcons.ts` are from [Simple Icons](https://simpleicons.org) (CC0).

The current panel is kept in the address bar (`#projects`, `#about`, `#experience`, `#contact`), so each one can be
linked to directly.
