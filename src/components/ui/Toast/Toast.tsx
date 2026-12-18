"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Toast as T } from "radix-ui";
/** Show queued notifications with swipe and keyboard dismissal. */
export const Toast = React.forwardRef<
  HTMLLIElement,
  T.ToastProps & { title: string }
>(function Toast({ title, children, className, ...props }, ref) {
  return (
    <T.Root ref={ref} {...props} className={cn("fu-card fu-toast", className)}>
      <T.Title>{title}</T.Title>
      <T.Description>{children}</T.Description>
      <T.Close aria-label="Dismiss" className="fu-btn fu-ghost">
        ×
      </T.Close>
    </T.Root>
  );
});
type Notice = { title: string; message?: React.ReactNode; duration?: number };
const Notifications = React.createContext<(item: Notice) => void>(() => {
  throw new Error("Wrap notifications in ToastProvider");
});
export const useToast = () => React.useContext(Notifications);
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [queue, set] = React.useState<(Notice & { id: number })[]>([]);
  const id = React.useRef(0);
  const enqueue = React.useCallback((notice: Notice) => {
    const item = { ...notice, id: ++id.current };
    set((q) => [...q, item]);
  }, []);
  return (
    <Notifications.Provider value={enqueue}>
      <T.Provider>
        {children}
        {queue.slice(0, 3).map((n) => (
          <Toast
            key={n.id}
            title={n.title}
            duration={n.duration}
            onOpenChange={(open) => {
              if (!open) set((q) => q.filter((i) => i.id !== n.id));
            }}
          >
            {n.message}
          </Toast>
        ))}
        <T.Viewport className="fu-notifications" />
      </T.Provider>
    </Notifications.Provider>
  );
}
export type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>;
