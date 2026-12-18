"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Avatar as A } from "radix-ui";
/** Show a portrait with a fallback when the image is unavailable. */
export const Avatar = React.forwardRef<
  HTMLSpanElement,
  A.AvatarProps & { name: string; src?: string; size?: number }
>(function Avatar(
  { className, style, name, src, size = 44, children, ...props },
  ref,
) {
  return (
    <A.Root
      role="img"
      aria-label={name}
      {...props}
      ref={ref}
      className={cn("fu-avatar", className)}
      style={{ width: size, height: size, fontSize: size * 0.34, ...style }}
    >
      <A.Image alt="" src={src} />
      <A.Fallback>
        {children ??
          name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((w) => w[0])
            .join("")
            .toUpperCase()}
      </A.Fallback>
    </A.Root>
  );
});
export type AvatarProps = React.ComponentPropsWithoutRef<typeof Avatar>;
