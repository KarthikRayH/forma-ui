"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

/** Replace an unavailable image once with a fallback URL. */
export const Image = React.forwardRef<
  HTMLImageElement,
  React.ImgHTMLAttributes<HTMLImageElement> & { alt: string; fallback?: string }
>(function Image({ src, fallback, onError, alt, className, ...props }, ref) {
  const [failed, set] = React.useState<string>();
  const replaced = !!fallback && failed === src;
  return (
    <img
      {...props}
      ref={ref}
      alt={alt}
      className={cn("fu-image", className)}
      src={replaced ? fallback : src}
      srcSet={replaced ? undefined : props.srcSet}
      onError={(e) => {
        set(src);
        onError?.(e);
      }}
    />
  );
});
export type ImageProps = React.ComponentPropsWithoutRef<typeof Image>;
