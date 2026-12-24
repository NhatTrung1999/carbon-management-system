type Props = {
  /** One per column, in order. */
  columns: { align?: 'right' }[];
  rows: number;
  /** Size of the cells, the same as in the rows with data. */
  cellClassName: string;
};

/** Rows get fainter downwards, but the last ones can still be seen. */
const rowOpacity = (row: number) => Math.max(0.12, 1 - row * 0.075);

/** In px: numbers are short, and every third text column looks uneven, like names do. */
const barWidth = (row: number, column: number, align?: 'right') => {
  if (align === 'right') return 40;
  return column % 3 === 2 ? 80 * [1, 0.7, 0.86][(row * 2 + column) % 3] : 80;
};

/** The light starts at the left and a little later on every row and column. */
const lightDelay = (row: number, column: number) =>
  `${(column * 0.1 + row * 0.055 - 2.6).toFixed(2)}s`;

/** Blank table rows for the time the data loads, one bar below each column title. */
const SkeletonRows = ({ columns, rows, cellClassName }: Props) =>
  Array.from({ length: rows }, (_, row) => (
    <tr
      key={`skeleton-${row}`}
      aria-hidden="true"
      className="border-b border-white/[0.05] lake:border-white/7"
    >
      {columns.map(({ align }, column) => (
        <td key={column} className={cellClassName}>
          <div
            // Never wider than the column, so that the bars do not move the titles.
            style={{
              width: `min(${barWidth(row, column, align)}px, 100%)`,
              opacity: rowOpacity(row),
              animationDelay: lightDelay(row, column),
            }}
            className={`skeleton-bar ${align === 'right' ? 'ml-auto' : ''}`}
          />
        </td>
      ))}
    </tr>
  ));

export default SkeletonRows;
