import { TiArrowSortedDown, TiArrowSortedUp } from 'react-icons/ti';
import type { RefObject, UIEventHandler, ReactNode } from 'react';
import { useEffect, useLayoutEffect, useRef, useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import NoData from '../../assets/images/no-data.svg';
import type { TableHeaderProps, SortState } from '../../types/table';
import { useClickOutside } from '../../hooks/useClickOutside';
import SkeletonRows from './SkeletonRows';

// ─── Types ───────────────────────────────────────────────────────────────────

export type TableProps<T> = {
  header: TableHeaderProps[];
  data: T[];
  loading: boolean;
  renderRow: (item: T, index: number) => ReactNode;
  /** Replaces the default row hover class. */
  rowClassName?: (item: T, index: number) => string | undefined;
  onRowClick?: (item: T, index: number) => void;
  /** Extra content shown in a header cell, after the title. */
  renderHeaderExtra?: (item: TableHeaderProps) => ReactNode;

  activeSort?: SortState;
  onSortChange?: (sort: SortState) => void;

  tableRef?: RefObject<HTMLDivElement | null>;
  onScroll?: UIEventHandler<HTMLDivElement>;

  maxHeight?: string;
  noDataText?: string;
  className?: string;
  headerClassName?: string;
};

// ─── Sub-components ──────────────────────────────────────────────────────────

/** Blank rows while there is no data yet, and below the data while more loads. */
const FIRST_LOAD_ROWS = 14;
const LOAD_MORE_ROWS = 3;

/** Cell size in the new design ("lake" in index.css). */
const LAKE_CELL =
  'lake:h-11 lake:px-[15px] lake:py-0 lake:first:pl-[23px] lake:2xl:px-[21px] lake:2xl:first:pl-[23px]';

export const Td = ({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) => (
  <td
    className={`whitespace-nowrap px-4 py-3 text-xs sm:text-sm text-white/90 ${LAKE_CELL} lake:text-sm lake:font-medium lake:text-white/94 ${className ?? ''}`}
  >
    {children ?? '—'}
  </td>
);

const SortIcon = ({
  item,
  activeSort,
  onSort,
}: {
  item: TableHeaderProps;
  activeSort: SortState;
  onSort: (field: string, order: string) => void;
}) => {
  if (item.state === 'Action' || !item.sort) return null;

  const isAsc =
    activeSort.sortField === item.state && activeSort.sortOrder === 'asc';
  const isDesc =
    activeSort.sortField === item.state && activeSort.sortOrder === 'desc';

  // New design: with a mouse, the arrows of the other columns show up on hover.
  const idle =
    isAsc || isDesc
      ? ''
      : 'lake:transition-opacity lake:pointer-fine:opacity-0 lake:pointer-fine:group-hover/th:opacity-100';

  return (
    <div className={`ml-1.5 flex flex-col gap-px ${idle}`}>
      <TiArrowSortedUp
        size={14}
        onClick={() => onSort(item.state, 'asc')}
        className={`cursor-pointer transition-colors duration-150
          ${isAsc ? 'text-emerald-300' : 'text-white/25 hover:text-white/60 lake:not-hover:text-white/42'}`}
      />
      <TiArrowSortedDown
        size={14}
        onClick={() => onSort(item.state, 'desc')}
        className={`cursor-pointer transition-colors duration-150
          ${isDesc ? 'text-emerald-300' : 'text-white/25 hover:text-white/60 lake:not-hover:text-white/42'}`}
      />
    </div>
  );
};

// ─── Shared TH style ─────────────────────────────────────────────────────────

const TH = `group/th whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-[0.10em] text-white/90 align-middle
  ${LAKE_CELL} lake:text-[13px] lake:normal-case lake:tracking-normal lake:text-white/82
  lake:shadow-[inset_0_1px_rgba(255,255,255,0.08),inset_0_-1px_rgba(255,255,255,0.08)]`;

// ─── Filter Dropdown ──────────────────────────────────────────────────────────

const FilterDropdown = ({
  field,
  values,
  active,
  onApply,
  onClose,
}: {
  field: string;
  values: string[];
  active: Set<string> | undefined;
  onApply: (field: string, selected: Set<string>) => void;
  onClose: () => void;
}) => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Set<string>>(
    active ?? new Set(values),
  );
  const ref = useRef<HTMLDivElement>(null);

  const filtered = values.filter((v) =>
    v.toLowerCase().includes(search.toLowerCase()),
  );

  const toggle = (v: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(v)) next.delete(v);
      else next.add(v);
      return next;
    });
  };

  const selectAll = () => setSelected(new Set(values));
  const clearAll = () => setSelected(new Set());

  useClickOutside([ref], onClose);

  return (
    <div
      ref={ref}
      className="absolute left-0 top-full z-50 mt-1 w-48 rounded-lg border border-white/10 bg-[#0d1f1b] shadow-xl lake:rounded-[14px] lake:border-white/12 lake:bg-[#0f3a35]"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Search */}
      <div className="p-2">
        <input
          autoFocus
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t('common.search_placeholder')}
          className="w-full rounded-md border border-white/10 bg-white/5 px-2 py-1.5
            text-xs text-white/80 placeholder-white/30 outline-none lake:placeholder-white/60
            focus:border-emerald-400/40 focus:ring-0"
        />
      </div>

      {/* Select all / Clear */}
      <div className="flex gap-1 border-b border-white/[0.06] px-2 pb-2">
        <button
          onClick={selectAll}
          className="flex-1 rounded px-2 py-1 text-[11px] text-white/40
            hover:bg-white/5 hover:text-white/70 transition-colors
            lake:text-xs lake:not-hover:text-white/72"
        >
          {t('common.all')}
        </button>
        <button
          onClick={clearAll}
          className="flex-1 rounded px-2 py-1 text-[11px] text-white/40
            hover:bg-white/5 hover:text-white/70 transition-colors
            lake:text-xs lake:not-hover:text-white/72"
        >
          {t('common.clear_selection')}
        </button>
      </div>

      {/* Checkbox list */}
      <div className="max-h-44 overflow-y-auto py-1 scrollbar-thin-emerald">
        {filtered.length === 0 ? (
          <p className="px-3 py-2 text-[11px] text-white/30 lake:text-xs lake:text-white/62">
            {t('common.no_results')}
          </p>
        ) : (
          filtered.map((v) => (
            <label
              key={v}
              className="flex cursor-pointer items-center gap-2 px-3 py-1.5
                hover:bg-white/[0.04] transition-colors"
            >
              <input
                type="checkbox"
                checked={selected.has(v)}
                onChange={() => toggle(v)}
                className="h-3 w-3 accent-emerald-400"
              />
              <span className="truncate text-[11px] text-white/70 lake:text-xs lake:text-white/88">
                {v}
              </span>
            </label>
          ))
        )}
      </div>

      {/* Apply */}
      <div className="border-t border-white/[0.06] p-2">
        <button
          onClick={() => {
            onApply(field, selected);
            onClose();
          }}
          className="w-full rounded-md bg-emerald-500/20 py-1.5 text-[11px]
            font-medium text-emerald-300 transition-colors hover:bg-emerald-500/30 lake:text-xs"
        >
          {t('common.apply')}
        </button>
      </div>
    </div>
  );
};

const FilterIcon = ({
  item,
  filters,
  allValues,
  openFilter,
  onOpen,
  onClose,
  onApply,
}: {
  item: TableHeaderProps;
  filters: Record<string, Set<string>>;
  allValues: Record<string, string[]>;
  openFilter: string | null;
  onOpen: (field: string) => void;
  onClose: () => void;
  onApply: (field: string, selected: Set<string>) => void;
}) => {
  const { t } = useTranslation();
  if (!item.filterable) return null;

  const isActive =
    filters[item.state] !== undefined &&
    filters[item.state].size !== (allValues[item.state]?.length ?? 0);
  const isOpen = openFilter === item.state;

  return (
    <div className="relative ml-1">
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (isOpen) onClose();
          else onOpen(item.state);
        }}
        className={`flex h-4 w-4 items-center justify-center rounded transition-colors
          ${
            isActive
              ? 'text-emerald-300'
              : 'text-white/25 hover:text-white/60 lake:not-hover:text-white/42'
          }`}
        title={t('common.filter')}
        aria-expanded={isOpen}
      >
        {/* Funnel icon */}
        <svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12">
          <path d="M1.5 2h13l-5 6v5l-3-1.5V8L1.5 2z" />
        </svg>
      </button>

      {isOpen && (
        <FilterDropdown
          field={item.state}
          values={allValues[item.state] ?? []}
          active={filters[item.state]}
          onApply={onApply}
          onClose={onClose}
        />
      )}
    </div>
  );
};

// ─── Component ───────────────────────────────────────────────────────────────

const Table = <T,>({
  header,
  data,
  loading,
  renderRow,
  rowClassName,
  onRowClick,
  renderHeaderExtra,
  activeSort,
  onSortChange,
  tableRef,
  onScroll,
  maxHeight,
  noDataText,
  className,
  headerClassName,
}: TableProps<T>) => {
  const { t } = useTranslation();

  const hasGroups = header.some((h) => h.children?.length);
  const flatColumns = header.flatMap((h) =>
    h.children?.length ? h.children : [h],
  );

  const defaultHeaderCls = 'bg-[#0d1f1b]/90 backdrop-blur-md';
  const hCls = headerClassName ?? defaultHeaderCls;

  // ── Filter state ──────────────────────────────────────────────────────────
  const [filters, setFilters] = useState<Record<string, Set<string>>>({});
  const [openFilter, setOpenFilter] = useState<string | null>(null);

  // Tính unique values cho mỗi cột filterable từ data gốc
  const allValues = useMemo(() => {
    const smartSort = (a: string, b: string) => {
      const numA = Number(a);
      const numB = Number(b);
      // Nếu cả 2 đều là số thì sort theo số
      if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
      // Ngược lại sort theo string
      return a.localeCompare(b);
    };
    // Tự động trim ISO date string (2026-06-03T00:00:00.000Z → 2026-06-03)
    const formatValue = (val: string) =>
      /^\d{4}-\d{2}-\d{2}T/.test(val) ? val.slice(0, 10) : val;
    const result: Record<string, string[]> = {};
    flatColumns.forEach((col) => {
      if (col.filterable) {
        result[col.state] = [
          ...new Set(
            data.map((item) =>
              formatValue(
                String((item as Record<string, unknown>)[col.state] ?? ''),
              ),
            ),
          ),
        ].sort(smartSort);
      }
    });
    return result;
  }, [data, flatColumns]);

  // Reset filter khi data gốc thay đổi (đổi page, đổi dateFrom...)
  useEffect(() => {
    setFilters({});
  }, [data]);

  const handleApplyFilter = (field: string, selected: Set<string>) => {
    setFilters((prev) => {
      const next = { ...prev };
      // Nếu chọn hết thì xóa filter đó đi (= không filter)
      if (selected.size === (allValues[field]?.length ?? 0)) {
        delete next[field];
      } else {
        next[field] = selected;
      }
      return next;
    });
  };

  // Filter data trước khi render
  const filteredData = useMemo(() => {
    const trimDate = (val: string) =>
      /^\d{4}-\d{2}-\d{2}T/.test(val) ? val.slice(0, 10) : val;
    return data.filter((item) =>
      flatColumns.every((col) => {
        const active = filters[col.state];
        if (!active) return true;
        // trim date khi so sánh để khớp với giá trị hiển thị trong dropdown
        const val = trimDate(
          String((item as Record<string, unknown>)[col.state] ?? ''),
        );
        return active.has(val);
      }),
    );
  }, [data, filters, flatColumns]);

  // ── Blank rows start at the top, also after a search far down the list ─────
  const ownRef = useRef<HTMLDivElement>(null);
  const boxRef = tableRef ?? ownRef;
  const isFirstLoad = loading && data.length === 0;

  useLayoutEffect(() => {
    if (isFirstLoad && boxRef.current) boxRef.current.scrollTop = 0;
  }, [isFirstLoad, boxRef]);

  // ── Preserve scroll position across loading cycles ────────────────────────
  const scrollPos = useRef({ top: 0, left: 0 });
  const wasLoading = useRef(false);

  useEffect(() => {
    if (loading && !wasLoading.current) {
      wasLoading.current = true;
      if (tableRef?.current) {
        scrollPos.current = {
          top: tableRef.current.scrollTop,
          left: tableRef.current.scrollLeft,
        };
      }
    }
  }, [loading, tableRef]);

  useEffect(() => {
    if (!loading && wasLoading.current) {
      wasLoading.current = false;
      setTimeout(() => {
        if (tableRef?.current) {
          tableRef.current.scrollTop = scrollPos.current.top;
          tableRef.current.scrollLeft = scrollPos.current.left;
        }
      }, 0);
    }
  }, [loading, tableRef, data.length]);

  const handleSort = (field: string, order: string) =>
    onSortChange?.({ sortField: field, sortOrder: order });

  const isEmpty = !loading && filteredData.length === 0;

  const heightClass =
    maxHeight ??
    'min-h-[320px] xl:min-h-0 xl:flex-1 lake:menu:min-h-0 lake:menu:flex-1';

  return (
    <div
      ref={boxRef}
      onScroll={onScroll}
      className={`${heightClass}
        relative w-full min-w-0 overflow-auto rounded-xl
        border border-white/[0.08] bg-white/[0.03]
        backdrop-blur-sm transition-all duration-300
        scrollbar-thin-emerald
        lake:max-h-[460px] lake:bg-transparent lake:backdrop-blur-none lake:menu:max-h-none
        ${isEmpty ? 'flex flex-col' : ''} ${isFirstLoad ? 'overflow-y-hidden' : ''} ${className ?? ''}`}
    >
      {loading && (
        <span role="status" aria-label="Loading" className="sr-only" />
      )}

      <table className="w-max min-w-full shrink-0 text-left">
        {/* ── Header ── */}
        {hasGroups ? (
          /* Grouped header: 2 rows — parents + children */
          <thead
            className={`sticky top-0 z-10 ${hCls}`}
            style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)' }}
          >
            <tr>
              {header.map((item, i) =>
                item.children?.length ? (
                  <th
                    key={i}
                    colSpan={item.children.length}
                    className={`${TH} text-center`}
                  >
                    {t(item.name)}
                  </th>
                ) : (
                  <th key={i} rowSpan={2} className={TH}>
                    <div className="flex items-center gap-1">
                      {t(item.name)}
                      {renderHeaderExtra?.(item)}
                      <FilterIcon
                        item={item}
                        filters={filters}
                        allValues={allValues}
                        openFilter={openFilter}
                        onOpen={setOpenFilter}
                        onClose={() => setOpenFilter(null)}
                        onApply={handleApplyFilter}
                      />
                      {activeSort && onSortChange && (
                        <SortIcon
                          item={item}
                          activeSort={activeSort}
                          onSort={handleSort}
                        />
                      )}
                    </div>
                  </th>
                ),
              )}
            </tr>
            <tr>
              {header.flatMap((item) =>
                (item.children ?? []).map((child) => (
                  <th key={child.state} className={TH}>
                    <div className="flex items-center gap-1">
                      {t(child.name)}
                      {renderHeaderExtra?.(child)}
                      <FilterIcon
                        item={child}
                        filters={filters}
                        allValues={allValues}
                        openFilter={openFilter}
                        onOpen={setOpenFilter}
                        onClose={() => setOpenFilter(null)}
                        onApply={handleApplyFilter}
                      />
                      {activeSort && onSortChange && (
                        <SortIcon
                          item={child}
                          activeSort={activeSort}
                          onSort={handleSort}
                        />
                      )}
                    </div>
                  </th>
                )),
              )}
            </tr>
          </thead>
        ) : (
          /* Flat header: shimmer row + single header row */
          <thead className={`sticky top-0 ${openFilter ? 'z-20' : 'z-10'}`}>
            <tr>
              <th
                colSpan={header.length}
                className="h-px p-0 bg-gradient-to-r from-transparent via-white/10 to-transparent lake:bg-none"
              />
            </tr>
            <tr className={`${hCls} lake:bg-[#123f39] lake:backdrop-blur-none`}>
              {header.map((item, i) => (
                <th key={i} className={TH}>
                  <div
                    className={`flex items-center gap-1 ${item.align === 'right' ? 'flex-row-reverse' : ''}`}
                  >
                    {t(item.name)}
                    {renderHeaderExtra?.(item)}
                    <FilterIcon
                      item={item}
                      filters={filters}
                      allValues={allValues}
                      openFilter={openFilter}
                      onOpen={setOpenFilter}
                      onClose={() => setOpenFilter(null)}
                      onApply={handleApplyFilter}
                    />
                    {activeSort && onSortChange && (
                      <SortIcon
                        item={item}
                        activeSort={activeSort}
                        onSort={handleSort}
                      />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
        )}

        {/* ── Body ── */}
        <tbody>
          {filteredData.map((item, i) => (
            <tr
              key={i}
              onClick={onRowClick ? () => onRowClick(item, i) : undefined}
              className={`border-b border-white/[0.05] transition-colors duration-150 lake:border-white/7
                ${rowClassName?.(item, i) ?? 'hover:bg-white/[0.04] lake:hover:bg-emerald-300/8'}`}
            >
              {renderRow(item, i)}
            </tr>
          ))}

          {loading && (
            <SkeletonRows
              columns={flatColumns}
              rows={isFirstLoad ? FIRST_LOAD_ROWS : LOAD_MORE_ROWS}
              cellClassName={`px-4 py-3 ${LAKE_CELL}`}
            />
          )}
        </tbody>
      </table>

      {/* Outside the table, so that it stays in the middle of the visible part when
          a wide table scrolls sideways. The picture only shrinks if the table is low. */}
      {isEmpty && (
        <div className="sticky left-0 flex min-h-31 flex-1 flex-col items-center justify-center gap-3.5 px-5 pb-[26px]">
          <img
            src={NoData}
            alt=""
            className="h-[214px] min-h-16 w-60 object-contain"
          />
          <p className="shrink-0 text-center text-base/tight font-semibold text-white/86">
            {noDataText ?? t('common.no_data')}
          </p>
        </div>
      )}
    </div>
  );
};

export default Table;
