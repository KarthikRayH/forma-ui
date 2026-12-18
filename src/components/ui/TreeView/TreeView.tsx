"use client";
import { cn } from "../../../utils.js";
import { useControllableState } from "../../../utils.js";
import * as React from "react";
import { ChevronRight } from "lucide-react";
export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}
/** Navigate expandable nodes with arrow keys, Home, End and Enter. */
export const TreeView = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    nodes: TreeNode[];
    value?: string;
    defaultExpanded?: string[];
    onValueChange?: (v: string) => void;
  }
>(function TreeView(
  { nodes, value, defaultExpanded = [], onValueChange, className, ...props },
  ref,
) {
  const [open, set] = React.useState(defaultExpanded);
  const [focus, move] = React.useState("");
  const [v, choose] = useControllableState(value, "", onValueChange);
  const refs = React.useRef(new Map<string, HTMLButtonElement>());
  const visible: { node: TreeNode; depth: number; parent?: string }[] = [];
  function flatten(items: TreeNode[], depth = 1, parent?: string) {
    for (const node of items) {
      visible.push({ node, depth, parent });
      if (node.children && open.includes(node.id))
        flatten(node.children, depth + 1, node.id);
    }
  }
  flatten(nodes);
  return (
    <div role="tree" ref={ref} className={cn("fu-stack", className)} {...props}>
      {visible.map(({ node, depth, parent }, i) => {
        const { id, label, children } = node;
        const expanded = open.includes(id);
        const toggle = () =>
          set(expanded ? open.filter((k) => k !== id) : [...open, id]);
        return (
          <button
            type="button"
            className="fu-btn fu-ghost"
            key={id}
            ref={(el) => {
              if (el) refs.current.set(id, el);
              else refs.current.delete(id);
            }}
            role="treeitem"
            style={{ paddingInlineStart: depth * 16, justifyContent: "start" }}
            aria-level={depth}
            aria-expanded={children ? expanded : undefined}
            aria-selected={v === id}
            tabIndex={(focus || nodes[0]?.id) === id ? 0 : -1}
            onFocus={() => move(id)}
            onClick={() => {
              choose(id);
              if (children) toggle();
            }}
            onKeyDown={(e) => {
              let next: string | undefined;
              switch (e.key) {
                case "Home":
                  next = nodes[0]?.id;
                  break;
                case "End":
                  next = visible.at(-1)?.node.id;
                  break;
                case "ArrowDown":
                  next = visible[i + 1]?.node.id;
                  break;
                case "ArrowUp":
                  next = visible[i - 1]?.node.id;
                  break;
                case "ArrowRight":
                  if (children && !expanded) toggle();
                  else next = children?.[0]?.id;
                  break;
                case "ArrowLeft":
                  if (children && expanded) toggle();
                  else next = parent;
                  break;
                default:
                  return;
              }
              e.preventDefault();
              if (next) refs.current.get(next)?.focus();
            }}
          >
            {children && (
              <ChevronRight
                size={14}
                style={{ transform: expanded ? "rotate(90deg)" : "" }}
              />
            )}
            {label}
          </button>
        );
      })}
    </div>
  );
});
export type TreeViewProps = React.ComponentPropsWithoutRef<typeof TreeView>;
