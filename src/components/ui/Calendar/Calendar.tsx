"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { DayPicker, type DayPickerProps } from "react-day-picker";
/** Browse months and select a day, several dates or a range. */
export const Calendar = React.forwardRef<HTMLDivElement, DayPickerProps>(
  function Calendar({ className, ...props }, ref) {
    return (
      <div ref={ref} className={cn("fu-calendar", className)}>
        <DayPicker {...props} />
      </div>
    );
  },
);
export type CalendarProps = React.ComponentPropsWithoutRef<typeof Calendar>;
