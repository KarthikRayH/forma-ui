"use client";
import * as React from "react";
import { DropdownMenu, type MenuAction } from "../DropdownMenu/index.js";
import { Button, type ButtonProps } from "../Button/index.js";
import { ChevronDown } from "lucide-react";
/** Pair the default action with a menu of alternatives. */
export const SplitButton = React.forwardRef<
  HTMLButtonElement,
  ButtonProps & { items: MenuAction[]; menuLabel?: string }
>(function SplitButton({ items, menuLabel = "Other actions", ...props }, ref) {
  return (
    <div className="fu-split">
      <Button {...props} ref={ref} />
      <DropdownMenu
        trigger={
          <Button
            size={props.size}
            variant={props.variant}
            intent={props.intent}
            disabled={props.loading || props.disabled}
            aria-label={menuLabel}
          >
            <ChevronDown size={16} />
          </Button>
        }
        items={items}
      />
    </div>
  );
});
export type SplitButtonProps = React.ComponentPropsWithoutRef<
  typeof SplitButton
>;
