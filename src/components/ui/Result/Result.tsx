"use client";
import * as React from "react";
import { EmptyState } from "../EmptyState/index.js";
import { Heading } from "../Heading/index.js";
/** Explain an error or success and offer a next step. */
export const Result = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & { status: 404 | 500 | "success" }
>(function Result({ status, children, ...props }, ref) {
  return (
    <EmptyState {...props} ref={ref}>
      <Heading>
        {status === "success"
          ? "Success"
          : status === 404
            ? "404 · Page not found"
            : "500 · Server error"}
      </Heading>
      {children}
    </EmptyState>
  );
});
export type ResultProps = React.ComponentPropsWithoutRef<typeof Result>;
