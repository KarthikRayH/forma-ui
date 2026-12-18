"use client";
import * as React from "react";
import { Link } from "../Link/index.js";
/** Link parent locations and identify the current page. */
export const Breadcrumbs = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & {
    items: { label: string; href?: string }[];
  }
>(function Breadcrumbs({ items, ...props }, ref) {
  return (
    <nav aria-label="Breadcrumb" {...props} ref={ref}>
      <ol className="fu-steps">
        {items.map((i, k) => (
          <li key={k}>
            {k > 0 && <span aria-hidden>/ </span>}
            {i.href && k !== items.length - 1 ? (
              <Link href={i.href}>{i.label}</Link>
            ) : (
              <span aria-current={k === items.length - 1 ? "page" : undefined}>
                {i.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
});
export type BreadcrumbsProps = React.ComponentPropsWithoutRef<
  typeof Breadcrumbs
>;
