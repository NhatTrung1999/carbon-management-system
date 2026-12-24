/** Shorter tables are cheap to lay out, so their columns may follow the page. */
const LONG_TABLE_ROWS = 40;

/**
 * Keeps the long tables of a page at one width while the page itself changes width
 * on every frame. Without it the browser lays out all their rows each time (about
 * 20 ms for 400 rows), and the movement stutters.
 *
 * @param room How much wider than now the page gets, or can get, in px.
 * @returns Lets the tables follow the page again.
 */
export const holdTableWidths = (page: HTMLElement, room: number) => {
  const tables = [...page.querySelectorAll('table')]
    .filter((table) => table.rows.length > LONG_TABLE_ROWS)
    .map((table) => {
      const box = table.parentElement!;
      return {
        table,
        box,
        width: box.clientWidth + room,
        fits: table.offsetWidth <= box.clientWidth,
      };
    });

  tables.forEach(({ table, box, width, fits }) => {
    table.style.minWidth = `${width}px`;
    // No scrollbar for the part that is out of view for a moment.
    if (fits) box.style.overflowX = 'hidden';
  });

  return () =>
    tables.forEach(({ table, box }) => {
      table.style.minWidth = '';
      box.style.overflowX = '';
    });
};
