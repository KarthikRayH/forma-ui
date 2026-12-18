"use client";
import * as React from "react";

export function useWindowedRows(
  count: number,
  height: number,
  rowHeight: number,
  enabled = true,
) {
  const [scroll, setScroll] = React.useState(0);
  const limit = enabled ? Math.ceil(height / rowHeight) + 6 : count;
  const start = Math.max(
    0,
    Math.min(Math.floor(scroll / rowHeight) - 3, count - limit),
  );
  const end = Math.min(count, start + limit);
  return {
    start,
    end,
    before: start * rowHeight,
    after: (count - end) * rowHeight,
    setScroll,
  };
}
export interface VirtualListProps extends React.HTMLAttributes<HTMLDivElement> {
  count: number;
  rowHeight: number;
  height?: number;
  renderRow: (index: number) => React.ReactNode;
}
/** Window fixed-height rows with overscan for smooth scrolling. */
export const VirtualList = React.forwardRef<HTMLDivElement, VirtualListProps>(
  function VirtualList(
    { count, rowHeight, height = 320, renderRow, style, onScroll, ...props },
    ref,
  ) {
    const { start, end, before, setScroll } = useWindowedRows(
      count,
      height,
      rowHeight,
    );
    return (
      <div
        role="list"
        tabIndex={0}
        {...props}
        ref={ref}
        style={{ height, overflow: "auto", ...style }}
        onScroll={(e) => {
          setScroll(e.currentTarget.scrollTop);
          onScroll?.(e);
        }}
      >
        <div
          role="presentation"
          style={{ height: count * rowHeight, paddingTop: before }}
        >
          {Array.from({ length: end - start }, (_, i) => (
            <div
              role="listitem"
              aria-setsize={count}
              aria-posinset={i + start + 1}
              key={i + start}
              style={{ height: rowHeight }}
            >
              {renderRow(i + start)}
            </div>
          ))}
        </div>
      </div>
    );
  },
);
