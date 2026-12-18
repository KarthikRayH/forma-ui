"use client";
import { useControllableState } from "../../../utils.js";
import * as React from "react";
import { Pagination } from "../Pagination/index.js";
/** Move through content manually with accessible previous and next buttons. */
export const Carousel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    index?: number;
    defaultIndex?: number;
    onIndexChange?: (index: number) => void;
  }
>(function Carousel(
  { children, index, defaultIndex = 0, onIndexChange, ...props },
  ref,
) {
  const slides = React.Children.toArray(children);
  const [v, set] = useControllableState(index, defaultIndex, onIndexChange);
  return (
    <div role="region" aria-roledescription="carousel" {...props} ref={ref}>
      <div aria-live="polite">{slides[Math.min(slides.length - 1, v)]}</div>
      <Pagination
        page={v + 1}
        pages={slides.length}
        onPageChange={(n) => set(n - 1)}
      />
    </div>
  );
});
export type CarouselProps = React.ComponentPropsWithoutRef<typeof Carousel>;
