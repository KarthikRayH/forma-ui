"use client";
import { cn } from "../../../utils.js";
import { useControllableState } from "../../../utils.js";
import * as React from "react";
import { IconButton } from "../IconButton/index.js";
import { ChevronLeft, ChevronRight } from "lucide-react";
/** Navigate a one-based page range with bounded previous and next controls. */
export const Pagination = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & {
    pages: number;
    page?: number;
    defaultPage?: number;
    onPageChange?: (v: number) => void;
  }
>(function Pagination(
  { pages, page, defaultPage = 1, onPageChange, className, ...props },
  ref,
) {
  const [value, set] = useControllableState(page, defaultPage, onPageChange);
  const last = Math.max(1, pages);
  const p = Math.max(1, Math.min(value, last));
  return (
    <nav
      aria-label="Pagination"
      {...props}
      className={cn("fu-pages", className)}
      ref={ref}
    >
      <IconButton
        aria-label="Previous page"
        disabled={p === 1}
        onClick={() => set(p - 1)}
      >
        <ChevronLeft size={18} />
      </IconButton>
      <span aria-live="polite">
        {p} / {last}
      </span>
      <IconButton
        aria-label="Next page"
        disabled={p === last}
        onClick={() => set(p + 1)}
      >
        <ChevronRight size={18} />
      </IconButton>
    </nav>
  );
});
export type PaginationProps = React.ComponentPropsWithoutRef<typeof Pagination>;
