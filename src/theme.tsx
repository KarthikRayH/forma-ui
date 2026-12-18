"use client";
import {
  createContext,
  forwardRef,
  useContext,
  useState,
  type HTMLAttributes,
  type CSSProperties,
} from "react";
import { Direction, Tooltip } from "radix-ui";
import { cn } from "./utils.js";
export type Preset = "astryx" | "21st" | "pro" | "mixed";
export type Mode = "light" | "dark" | "contrast";
export type Tokens = Partial<Record<`--fu-${string}`, string>>;
export interface ThemeProps extends HTMLAttributes<HTMLDivElement> {
  /** Selects the design language for the subtree. */ preset?: Preset;
  /** Color scheme independent of preset. */ mode?: Mode;
  tokens?: Tokens;
  dir?: "ltr" | "rtl";
}
const PortalTarget = createContext<HTMLElement | null>(null);
export const usePortalTarget = () => useContext(PortalTarget);
export const ThemeProvider = forwardRef<HTMLDivElement, ThemeProps>(
  function ThemeProvider(
    {
      preset = "mixed",
      mode = "light",
      dir = "ltr",
      className,
      style,
      tokens,
      children,
      ...props
    },
    ref,
  ) {
    const [target, setTarget] = useState<HTMLDivElement | null>(null);
    return (
      <Direction.Provider dir={dir}>
        <Tooltip.Provider delayDuration={300}>
          <div
            {...props}
            ref={ref}
            className={cn("fu-root", className)}
            dir={dir}
            data-fu={preset}
            data-mode={mode}
            style={{ ...tokens, ...style } as CSSProperties}
          >
            <PortalTarget.Provider value={target}>
              {children}
            </PortalTarget.Provider>
            <div ref={setTarget} data-fu-portals="" />
          </div>
        </Tooltip.Provider>
      </Direction.Provider>
    );
  },
);
