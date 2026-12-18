"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

export interface ChartProps extends React.SVGProps<SVGSVGElement> {
  data: number[];
  labels?: string[];
  type?: "line" | "bar" | "pie" | "area";
  label: string;
}
/** Render a responsive single series with a text alternative for every point. */
export const Chart = React.forwardRef<SVGSVGElement, ChartProps>(function Chart(
  { data, labels, label, type = "line", className, ...props },
  ref,
) {
  const id = React.useId().replace(/:/g, "");
  const min = Math.min(0, ...data);
  const max = Math.max(0, ...data);
  const scale = (v: number) => 94 - ((v - min) / (max - min || 1)) * 87;
  const points = data.map((v, i) => [
    (i * 300) / Math.max(data.length - 1, 1),
    scale(v),
  ]);
  const path = points
    .map(([x, y], i) => {
      if (!i) return "M0 " + y;
      const [a, b] = points[i - 1];
      const m = (a + x) / 2;
      return ["C", m, b, m, y, x, y].join(" ");
    })
    .join(" ");
  const total = data.reduce((s, x) => s + Math.max(0, x), 0) || 1;
  let at = 0;
  const colors = ["primary", "success", "warning", "info", "danger", "accent"];
  return (
    <svg
      role="img"
      aria-label={
        label +
        " — " +
        data.map((v, i) => (labels?.[i] ?? i + 1) + " = " + v).join(", ")
      }
      ref={ref}
      className={cn("fu-chart", className)}
      viewBox="0 0 300 100"
      {...props}
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".35" />
          <stop offset="100%" stopColor="currentColor" stopOpacity=".015" />
        </linearGradient>
      </defs>
      {type === "pie"
        ? data.map((v, i) => {
            const amount = (Math.max(0, v) / total) * 100;
            const start = at;
            at += amount;
            return (
              <circle
                key={i}
                cx="150"
                cy="50"
                r="24"
                fill="none"
                stroke={"var(--fu-" + colors[i % colors.length] + ")"}
                strokeWidth="48"
                pathLength={100}
                strokeDasharray={amount + " 100"}
                strokeDashoffset={-start}
                transform="rotate(-90 150 50)"
              />
            );
          })
        : type === "bar"
          ? data.map((v, i) => (
              <rect
                key={i}
                fill="currentColor"
                x={((i + 0.1) * 300) / data.length}
                width={240 / data.length}
                height={Math.abs(scale(v) - scale(0))}
                y={Math.min(scale(v), scale(0))}
                rx={3}
              />
            ))
          : data.length > 0 && (
              <>
                {type === "area" && (
                  <path
                    d={path + " L300 " + scale(0) + " L0 " + scale(0) + " Z"}
                    fill={"url(#" + id + ")"}
                  />
                )}
                <path
                  d={path}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {points.length === 1 && (
                  <circle cx="0" cy={points[0][1]} r="3" fill="currentColor" />
                )}
              </>
            )}
    </svg>
  );
});
