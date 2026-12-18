"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Input } from "../Input/index.js";

export type SearchInputProps = React.ComponentPropsWithoutRef<"input"> & {
  error?: boolean;
};
/** Collect search input with native form and keyboard support. */
export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput({ error, className, ...props }, ref) {
    return (
      <Input
        type="search"
        aria-invalid={error || undefined}
        {...props}
        ref={ref}
        className={cn("fu-search", className)}
      />
    );
  },
);
