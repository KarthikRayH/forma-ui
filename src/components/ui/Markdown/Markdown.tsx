"use client";
import * as React from "react";
import ReactMarkdown from "react-markdown";
import { Prose, type ProseProps } from "../Prose/index.js";
/** Render Markdown with raw HTML disabled. */
export const Markdown = React.forwardRef<
  HTMLElement,
  ProseProps & { children: string }
>(function Markdown({ children, ...props }, ref) {
  return (
    <Prose {...props} ref={ref}>
      <ReactMarkdown skipHtml>{children}</ReactMarkdown>
    </Prose>
  );
});
export type MarkdownProps = React.ComponentPropsWithoutRef<typeof Markdown>;
