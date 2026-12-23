// App-wide constants (no JSX, so this module stays Fast Refresh friendly).

export const LANGUAGES = [
  { name: 'English', value: 'en' },
  { name: 'Tiếng Việt', value: 'vn' },
  { name: '繁體中文', value: 'tw' },
  { name: 'မြန်မာ', value: 'mm' },
  { name: 'Bahasa Indonesia', value: 'id' },
];

export const FACTORIES: { name: string; value: string }[] = [
  { name: '樂億 - LYV', value: 'LYV' },
  { name: '樂億II - LHG', value: 'LHG' },
  { name: '億春B - LVL', value: 'LVL' },
  { name: '昌億 - LYM', value: 'LYM' },
  { name: '億福 - LYF', value: 'LYF' },
  { name: 'Jiazhi-1', value: 'JAZ' },
  { name: 'Jiazhi-2', value: 'JZS' },
];

export const DEFAULT_FACTORY = FACTORIES[0].value;

/** i18n key of the first breadcrumb item on every page. */
export const BREADCRUMB = 'main.carbon_management_website';

/** Material "standard" easing used by sidebar, tabs and dropdown transitions. */
export const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';

/**
 * Search-form field grids: one full-width column on phones, then fixed-width
 * columns packed from the left (wrapping when out of room) instead of stretching.
 * FILTER_GRID for date/select fields, FILTER_GRID_TEXT for free-text fields.
 */
export const FILTER_GRID =
  'grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-[repeat(auto-fill,minmax(200px,220px))]';
export const FILTER_GRID_TEXT =
  'grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-[repeat(auto-fill,minmax(220px,240px))]';

/**
 * New design: 1px more to scroll. The next rows load on scroll, which would never
 * happen in a window so high that all loaded rows fit. Not for an empty table: it
 * has to go back to the top.
 */
export const SCROLL_ROOM =
  'lake:after:absolute lake:after:top-full lake:after:size-px';

/** New design ("lake" in index.css) of the labels and fields of Input and Select. */
export const LAKE_LABEL = 'lake:mb-0 lake:text-xs';
export const LAKE_FIELD =
  'lake:h-11 lake:rounded-[14px] lake:bg-[#020d0a]/34 lake:py-0 lake:pr-3.5 lake:font-semibold lake:backdrop-blur-none lake:[&>span]:truncate';
