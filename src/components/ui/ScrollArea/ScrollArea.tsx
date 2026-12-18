"use client";
import * as React from "react";
import { ScrollArea as S } from "radix-ui";
/** Scroll overflow within a constrained viewport. */
export const ScrollArea = React.forwardRef<HTMLDivElement, S.ScrollAreaProps>(
  function ScrollArea({ children, ...props }, ref) {
    return (
      <S.Root {...props} ref={ref}>
        <S.Viewport tabIndex={0} style={{ width: "100%", height: "100%" }}>
          {children}
        </S.Viewport>
        {(["vertical", "horizontal"] as const).map((o) => (
          <S.Scrollbar orientation={o} key={o} className="fu-scroll">
            <S.Thumb className="fu-thumb" />
          </S.Scrollbar>
        ))}
      </S.Root>
    );
  },
);
export type ScrollAreaProps = React.ComponentPropsWithoutRef<typeof ScrollArea>;
