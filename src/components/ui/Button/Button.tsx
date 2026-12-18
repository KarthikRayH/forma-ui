"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { Spinner } from "../Spinner/index.js";

export const buttonStyles = cva(
  "fu-btn fu-inline-flex fu-items-center fu-justify-center",
  {
    variants: {
      variant: {
        solid: "fu-solid",
        outline: "fu-outline",
        soft: "fu-soft",
        ghost: "fu-ghost",
        link: "fu-link",
      },
      size: { sm: "fu-small", md: "fu-medium", lg: "fu-large" },
      intent: {
        primary: "fu-primary",
        danger: "fu-danger",
        success: "fu-success",
        neutral: "fu-neutral",
      },
    },
    defaultVariants: { variant: "solid", size: "md", intent: "primary" },
  },
);
export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {
  loading?: boolean;
  asChild?: boolean;
}
/** Trigger an action. Use loading to block duplicate requests. */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant,
      size,
      intent,
      className,
      asChild,
      children,
      loading,
      disabled,
      type = "button",
      ...props
    },
    ref,
  ) {
    const common = {
      ...props,
      ref,
      className: cn(buttonStyles({ variant, size, intent }), className),
      "aria-busy": loading || undefined,
    };
    if (asChild)
      return (
        <Slot.Root
          {...common}
          aria-disabled={disabled || loading || undefined}
          onClickCapture={
            disabled || loading
              ? (e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }
              : props.onClickCapture
          }
        >
          {children}
        </Slot.Root>
      );
    return (
      <button type={type} {...common} disabled={disabled || loading}>
        {loading && <Spinner aria-hidden />}
        {children}
      </button>
    );
  },
);
