"use client";
import * as React from "react";
import { Button, type ButtonProps } from "../Button/index.js";
import { Copy, Check } from "lucide-react";
/** Copy text and announce success or failure. */
export const CopyButton = React.forwardRef<
  HTMLButtonElement,
  ButtonProps & { text: string }
>(function CopyButton({ text, children, onClick, ...props }, ref) {
  const [state, set] = React.useState("");
  React.useEffect(() => {
    if (state) {
      const t = setTimeout(() => set(""), 2000);
      return () => clearTimeout(t);
    }
  }, [state]);
  return (
    <Button
      variant="outline"
      aria-live="polite"
      {...props}
      ref={ref}
      onClick={async (e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        try {
          await navigator.clipboard.writeText(text);
          set("Copied");
        } catch {
          set("Copy failed");
        }
      }}
    >
      {state === "Copied" ? <Check size={16} /> : <Copy size={16} />}
      {state || children || "Copy"}
    </Button>
  );
});
export type CopyButtonProps = React.ComponentPropsWithoutRef<typeof CopyButton>;
