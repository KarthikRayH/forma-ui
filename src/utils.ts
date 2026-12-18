import {
  useEffect,
  useState,
  useRef,
  useCallback,
  type RefObject,
} from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export { useId } from "react";
export function cn(...values: ClassValue[]) {
  return twMerge(clsx(...values));
}
export function useControllableState<T>(
  value: T | undefined,
  initial: T,
  onChange?: (next: T) => void,
) {
  const [local, setLocal] = useState(initial);
  const set = useCallback(
    (next: T) => {
      if (value === undefined) setLocal(next);
      onChange?.(next);
    },
    [value, onChange],
  );
  return [value === undefined ? local : value, set] as const;
}
export function useDisclosure(initial = false) {
  const [isOpen, set] = useState(initial);
  return {
    isOpen,
    open: () => set(true),
    close: () => set(false),
    toggle: () => set((v) => !v),
    setOpen: set,
  };
}
export function useMediaQuery(query: string) {
  const [matches, set] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const check = () => set(mq.matches);
    check();
    mq.addEventListener("change", check);
    return () => mq.removeEventListener("change", check);
  }, [query]);
  return matches;
}
export function useClickOutside(
  ref: RefObject<HTMLElement>,
  outside: (e: PointerEvent) => void,
) {
  useEffect(() => {
    function check(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) outside(e);
    }
    document.addEventListener("pointerdown", check);
    return () => document.removeEventListener("pointerdown", check);
  }, [ref, outside]);
}
/** For inline regions. Use Dialog for a modal with inert background. */
export function useFocusTrap(active = true) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!active || !root) return;
    const back = document.activeElement as HTMLElement | null;
    const elements = () =>
      Array.from(
        root.querySelectorAll<HTMLElement>(
          "button,input,textarea,a[href],select,[tabindex]",
        ),
      ).filter((el) => !el.matches(":disabled,[hidden]") && el.tabIndex >= 0);
    const focus = () => (elements()[0] ?? root).focus();
    const cycle = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const list = elements();
      const i = list.indexOf(document.activeElement as HTMLElement);
      if (i === -1 || i === (e.shiftKey ? 0 : list.length - 1)) {
        e.preventDefault();
        (list[e.shiftKey ? list.length - 1 : 0] ?? root).focus();
      }
    };
    const keep = (e: FocusEvent) => {
      if (!root.contains(e.target as Node)) focus();
    };
    focus();
    root.addEventListener("keydown", cycle);
    document.addEventListener("focusin", keep);
    return () => {
      root.removeEventListener("keydown", cycle);
      document.removeEventListener("focusin", keep);
      back?.focus();
    };
  }, [active]);
  return ref;
}
