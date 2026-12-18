"use client";
import { cn } from "../../../utils.js";
import { useControllableState } from "../../../utils.js";
import * as React from "react";
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCenter,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  arrayMove,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ArrowUp, ArrowDown, GripVertical } from "lucide-react";
import { IconButton } from "../IconButton/index.js";
type Item = { id: string; label: string };
function Row({
  item,
  index,
  count,
  move,
}: {
  item: Item;
  index: number;
  count: number;
  move: (from: number, to: number) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item.id });
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <IconButton
        {...attributes}
        {...listeners}
        aria-label={"Drag " + item.label}
        style={{ touchAction: "none" }}
      >
        <GripVertical size={16} />
      </IconButton>
      <span>{item.label}</span>
      <IconButton
        disabled={!index}
        aria-label={"Move " + item.label + " up"}
        onClick={() => move(index, index - 1)}
      >
        <ArrowUp size={16} />
      </IconButton>
      <IconButton
        disabled={index === count - 1}
        aria-label={"Move " + item.label + " down"}
        onClick={() => move(index, index + 1)}
      >
        <ArrowDown size={16} />
      </IconButton>
    </li>
  );
}
/** Reorder labeled items with drag handles, keyboard controls or move buttons. */
export const SortableList = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement> & {
    items?: Item[];
    defaultItems?: Item[];
    onReorder?: (items: Item[]) => void;
  }
>(function SortableList(
  { items, defaultItems = [], onReorder, className, ...props },
  ref,
) {
  const [list, set] = useControllableState(items, defaultItems, onReorder);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );
  const move = (i: number, j: number) => set(arrayMove(list, i, j));
  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={({ active, over }) => {
        if (over && active.id !== over.id)
          move(
            list.findIndex((i) => i.id === active.id),
            list.findIndex((i) => i.id === over.id),
          );
      }}
    >
      <SortableContext items={list} strategy={verticalListSortingStrategy}>
        <ul {...props} ref={ref} className={cn("fu-sortable", className)}>
          {list.map((item, i) => (
            <Row
              key={item.id}
              index={i}
              item={item}
              move={move}
              count={list.length}
            />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
});
export type SortableListProps = React.ComponentPropsWithoutRef<
  typeof SortableList
>;
