"use client";
import { cn } from "../../../utils.js";
import { useControllableState } from "../../../utils.js";
import * as React from "react";
import { SearchInput } from "../SearchInput/index.js";
import { Pagination } from "../Pagination/index.js";
import { Checkbox } from "../Checkbox/index.js";
import { useWindowedRows } from "../VirtualList/index.js";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

export interface DataRow {
  id: string;
  [key: string]: string | number;
}
export type Column = {
  key: string;
  label: string;
  render?: (row: DataRow) => React.ReactNode;
};
export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  rows: DataRow[];
  columns: Column[];
  searchable?: boolean;
  selectable?: boolean;
  selected?: string[];
  onSelectionChange?: (ids: string[]) => void;
  pageSize?: number;
  virtual?: boolean;
  height?: number;
  rowHeight?: number;
  sticky?: boolean;
  sortable?: boolean;
}
/** Filter and sort keyed records with optional selection, pagination and fixed-height virtualization. */
export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  function Table(
    {
      rows,
      columns,
      searchable,
      selectable,
      selected,
      onSelectionChange,
      pageSize,
      virtual = false,
      height = 320,
      rowHeight = 52,
      sticky,
      sortable = true,
      className,
      ...props
    },
    ref,
  ) {
    const [sort, order] = React.useState({ key: "", dir: 1 });
    const [q, filter] = React.useState("");
    const [page, go] = React.useState(1);
    const [selection, select] = useControllableState(
      selected,
      [],
      onSelectionChange,
    );
    const result = React.useMemo(() => {
      const list = rows.filter((row) =>
        columns.some((c) =>
          String(row[c.key]).toLowerCase().includes(q.toLowerCase()),
        ),
      );
      if (sort.key)
        list.sort(
          (a, b) =>
            sort.dir *
            String(a[sort.key]).localeCompare(String(b[sort.key]), undefined, {
              numeric: true,
            }),
        );
      return list;
    }, [rows, columns, q, sort]);
    const size = pageSize && pageSize > 0 ? pageSize : result.length || 1;
    const pages = Math.max(1, Math.ceil(result.length / size));
    const current = Math.min(page, pages);
    const offset = (current - 1) * size;
    const count = Math.max(0, Math.min(result.length - offset, size));
    const { start, end, before, after, setScroll } = useWindowedRows(
      count,
      height,
      rowHeight,
      virtual,
    );
    const width = columns.length + (selectable ? 1 : 0);
    const viewport = React.useRef<HTMLDivElement>(null);
    function change(p: number) {
      go(p);
      setScroll(0);
      if (viewport.current) viewport.current.scrollTop = 0;
    }
    const space = (n: number) =>
      n > 0 ? (
        <tr aria-hidden>
          <td colSpan={width} style={{ height: n, padding: 0, border: 0 }} />
        </tr>
      ) : null;
    return (
      <div className="fu-stack">
        {searchable && (
          <SearchInput
            aria-label="Filter rows"
            placeholder="Filter rows…"
            value={q}
            onChange={(e) => {
              filter(e.target.value);
              change(1);
            }}
          />
        )}
        <div
          ref={viewport}
          tabIndex={0}
          style={{ overflow: "auto", maxHeight: height }}
          onScroll={
            virtual ? (e) => setScroll(e.currentTarget.scrollTop) : undefined
          }
        >
          <table
            {...props}
            aria-rowcount={count + 1}
            ref={ref}
            className={cn("fu-table", className)}
          >
            <thead style={{ position: sticky ? "sticky" : undefined, top: 0 }}>
              <tr>
                {selectable && <th scope="col">Select</th>}
                {columns.map((c) => {
                  const active = sort.key === c.key;
                  const Arrow = active
                    ? sort.dir === 1
                      ? ArrowUp
                      : ArrowDown
                    : ArrowUpDown;
                  return (
                    <th
                      scope="col"
                      key={c.key}
                      aria-sort={
                        active
                          ? sort.dir === 1
                            ? "ascending"
                            : "descending"
                          : undefined
                      }
                    >
                      {sortable ? (
                        <button
                          type="button"
                          onClick={() => {
                            order({ key: c.key, dir: active ? -sort.dir : 1 });
                            change(1);
                          }}
                        >
                          {c.label}
                          <Arrow size={14} aria-hidden />
                        </button>
                      ) : (
                        c.label
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {space(before)}
              {result.slice(offset + start, offset + end).map((r, i) => (
                <tr
                  key={r.id}
                  aria-rowindex={start + i + 2}
                  style={{ height: rowHeight }}
                >
                  {selectable && (
                    <td>
                      <Checkbox
                        aria-label={"Select " + r.id}
                        checked={selection.includes(r.id)}
                        onChange={(e) =>
                          select(
                            e.target.checked
                              ? [...selection, r.id]
                              : selection.filter((id) => id !== r.id),
                          )
                        }
                      />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td key={c.key}>{c.render ? c.render(r) : r[c.key]}</td>
                  ))}
                </tr>
              ))}
              {space(after)}
              {!count && (
                <tr>
                  <td colSpan={width}>No results</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {pageSize && pages > 1 ? (
          <Pagination pages={pages} page={current} onPageChange={change} />
        ) : null}
      </div>
    );
  },
);
