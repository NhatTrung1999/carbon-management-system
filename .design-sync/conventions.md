# Carbon Management System: how to build with it

An internal dashboard for carbon-emissions data: dark, frosted glass, emerald accents, dense tables. Components are on `window.CarbonManagement`.

## Setup

- **Dark ground, always.** Every component is translucent white on dark and unreadable on a light surface. `components/bundle.css` already paints the page `#081c1b`; never put a white or light panel behind components.
- **Wrap once in `<MemoryRouter>`** (from `window.CarbonManagement`). `Breadcrumb` throws without it. Do not nest a second router.
- **Text inside components is translated** and starts in English. Switch with `i18n.changeLanguage('vn' | 'tw' | 'mm' | 'id' | 'en')`.
- The font is Quicksand, already the default. Do not set another.

## Styling: Tailwind classes, precompiled

Style your own layout with Tailwind classes, but only ones present in `components/bundle.css`: nothing compiles new ones, so an unlisted class does nothing. Use an inline `style` for a one-off value.

| For | Classes |
|---|---|
| Page panel | `glass-panel` (radius, border, blur and shadow; add `p-4 sm:p-5`) |
| Text | `text-white/90` titles, `text-white/70` body, `text-white/40` hints |
| Eyebrow | `text-xs font-semibold uppercase text-emerald-400` |
| Lines and fills | `border-white/10`, `bg-white/5`, `bg-white/10` |
| Accent | `text-emerald-400`, `bg-emerald-400/10`, `border-emerald-400/40` |
| Meaning | `emerald` go or selected, `amber` sync or warning, `blue` edit or info, `red` delete or error (300 to 500) |
| Corners | `rounded-xl` controls, `rounded-2xl` panels, `rounded-lg` small controls |
| Layout | `flex`, `grid`, `gap-4`, `grid-cols-1` to `grid-cols-6`, `sm:` `md:` `lg:` `xl:` |
| Scroll areas | `overflow-auto scrollbar-thin-emerald` |

Custom properties such as `var(--color-emerald-400)` are in `tokens.css`.

## Rules the props do not tell you

- `Button` takes `label`, not children. `search` (orange) is only for a search form's submit; `excel` and `cms` go with `imgSrc={excelIconUrl}` and `imgSrc={sendToCmsIconUrl}`.
- `Input` with `type="date"` is a calendar: `value` is `YYYY-MM-DD`, shown as `DD/MM/YYYY`. `helperText` on `Input` and `Select` is the error state. It is `readonly` on `Input` but `readOnly` on `Select`.
- `DataTable` builds cells from `header[].state`. Use `Table` with `renderRow` returning `<Td>` cells for custom ones. Neither sorts: sort the data yourself in `onSortChange`.
- A table fills its parent from 1280px up: put it in a `flex flex-col` parent with a height, or give `Table` a `maxHeight` class.
- Header `name` is an i18n key or plain text. Avoid a colon with no space after it (`Unit:kg` shows as `kg`).
- `Table` headers: pass `headerClassName="bg-[#636e61]/90 backdrop-blur-md"`, as the app does. `DataTable` already has it.
- Row editing uses `EditInput`, `EditSelect` and `ActionBtn` with the exported `FaSave`, `FaTimes`, `FaEdit`, `FaSync`, `FaTrash` icons at `size={13}`; show `Spinner` in place of the icon while busy.
- `logoUrl` is the app's logo.

## Before you style

Read `components/bundle.css` for the classes that exist, `components/index.d.ts` for props, and `components/<Name>/README.md` for examples.

## A typical page

```jsx
const { MemoryRouter, Breadcrumb, Input, Select, Button, DataTable, excelIconUrl } = window.CarbonManagement;

<MemoryRouter>
  <main className="flex min-h-screen flex-col gap-4 p-6">
    <Breadcrumb items={[{ name: 'Carbon Management Website', status_route: true, route: '/' }, { name: 'CAT 5' }]} />
    <h1 className="text-3xl font-bold text-white/90">Waste Generated in Operations</h1>
    <section className="glass-panel flex flex-1 flex-col gap-4 p-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input label="Date From" type="date" name="dateFrom" value={from} onChange={(e) => setFrom(e.target.value)} />
        <Select label="Factory" name="factory" value={factory} options={factories} onChange={(e) => setFactory(e.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button label="Search" type="submit" variant="search" />
        <Button label="Export Excel file" variant="excel" imgSrc={excelIconUrl} />
      </div>
      <DataTable header={header} data={rows} loading={false} activeSort={sort} onSortChange={setSort} dateFields={['Date']} />
    </section>
  </main>
</MemoryRouter>
```
