# design-sync notes

## How this repo syncs
- This is an app, not a library: `package.json` has no `main` and there is no Storybook. `.design-sync/lib/` is a small library entry over the real components in `src/`. Add a component by exporting it in `.design-sync/lib/index.ts`.
- **Never run `npm run build` for a sync.** It empties and rewrites `../backend/frontend/dist`, which the backend serves. `buildCmd` (`node .design-sync/lib/build.mjs`) writes only to the gitignored `.design-sync/lib/dist/`.
- Scope the user chose: the 13 shared components. Left out on purpose: `Header` and `Sidebar` (read the Redux login state), and `CategoryPageLayout`, `CategorySearchForm`, `MasterDataTab`, `LoggingPage`, `ModalFileImport` (page blocks).
- `Td`, `MemoryRouter`, the `Fa*` icons and the `*Url` images are exported for use in designs but are not listed as components (`componentSrcMap: null`).

## Where the library differs from the app
- `lib/styles.css` paints `html body` `#081c1b` (the solid dark from `Loading.tsx`) in place of the app's background photo, and lets the page scroll, which the app does not.
- `lib/styles.css` also lists extra Tailwind classes with `@source inline`, because designs are made after the CSS is compiled.
- `lib/i18n.ts` loads the app's five string files but always starts in English. The app detects the browser's language.

## Config
- `dtsPropsFor` for `Table` and `DataTable` is hand-written: the extractor leaves `T`, `TableHeaderProps` and `SortState` undefined.
- `dtsPropsFor` for `Breadcrumb`, `Select`, `EditInput` and `EditSelect` is the extracted body with `BreadcrumbProp`, `SelectOption` and `ChangeEvent` written out, because the published `index.d.ts` does not define those names.
- `lib/build.mjs` points `lottie-web` at its own minified build, which cuts the bundle by about 220 KB. The renders were the same.
- `eslint.config.js` ignores `.ds-sync`, `ds-bundle` and `.design-sync/lib/dist` (generated files). The authored files in `.design-sync/` are still linted.
- The published index has a "last changed by" field, which the publisher fills from the git user name. The first sync ran `plan` with an empty name (`GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=user.name GIT_CONFIG_VALUE_0=`), so it says "Claude".
- `docs/group-*.md` hold only a category, which names the group on the Components page. `srcDir` is `src/components/common` and `ConfirmDialog` has no pinned path so that those categories apply.
- `Input` and `Select` cards are `single` because their dropdowns open in a portal, outside the card's cells.
- Playwright 1.63.0 in `.ds-sync/` matches the cached Chromium build 1243.

## Previews
- All sample names, addresses and numbers are made up. Keep them clearly fictional. The factory list in `Select` is the app's own `FACTORIES`.
- `Loading` is a 3-second looping animation, so a still capture can show it half drawn. That is not a fault.
- Hover states and an open column filter are not shown.

## Known render warns
- `[FONT_REMOTE] "Quicksand"`: loaded from Google Fonts, as in the app.

## Re-sync risks
- `dtsPropsFor` goes stale if the props of `Table.tsx`, `DataTable.tsx`, `Breadcrumb.tsx`, `Select.tsx`, `EditInput`, `EditSelect`, `src/types/table.ts` or `src/types/breadcrumb.ts` change. Compare them on each sync.
- `conventions.md` names classes, props and colours. Check them again when `Button.tsx`, `Table.tsx` or `src/styles/index.css` change.
- If `src/i18n/` gains a language, add it to `lib/i18n.ts`.
- The shared components have a second look, the `lake:` classes (`src/styles/index.css`): they apply only inside an element with class `lake`, today the CAT 1 & 4 page. Previews and `conventions.md` describe the default look of the other pages.
- The first sync used uncommitted work in `src/`, including `Loading.tsx` and `src/assets/animations/loading.json`.
