"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Dialog, type DialogProps } from "../Dialog/index.js";
/** Enlarge a single image in an accessible modal. */
export const Lightbox = React.forwardRef<
  HTMLDivElement,
  Omit<DialogProps, "title"> & { src: string; alt: string }
>(function Lightbox({ src, alt, className, ...props }, ref) {
  return (
    <Dialog
      {...props}
      title={alt}
      ref={ref}
      className={cn("fu-lightbox", className)}
    >
      <img src={src} alt={alt} />
    </Dialog>
  );
});
export type LightboxProps = React.ComponentPropsWithoutRef<typeof Lightbox>;
