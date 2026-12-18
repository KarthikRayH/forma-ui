"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { CircleCheck, Info, TriangleAlert } from "lucide-react";
/** Announce time-sensitive information with a visible status icon. */
export const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    intent?: "info" | "success" | "warning" | "danger";
  }
>(function Alert({ intent = "info", className, children, ...props }, ref) {
  const Symbol =
    intent === "success"
      ? CircleCheck
      : intent === "info"
        ? Info
        : TriangleAlert;
  return (
    <div
      role={intent === "danger" ? "alert" : "status"}
      ref={ref}
      className={cn("fu-alert fu-soft", "fu-" + intent, className)}
      {...props}
    >
      <Symbol aria-hidden size={19} />
      <div>{children}</div>
    </div>
  );
});
export type AlertProps = React.ComponentPropsWithoutRef<typeof Alert>;
