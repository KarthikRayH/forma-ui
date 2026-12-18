import { ToastProvider, Button, Toast } from "../../src/index";

import { useState } from "react";
export default function Example({ args }: { args?: Record<string, unknown> }) {
  const [open, setOpen] = useState(false);

  return (
    <ToastProvider>
      <Button onClick={() => setOpen(true)}>Show notification</Button>
      <Toast title="Changes saved" open={open} onOpenChange={setOpen} {...args}>
        Your profile is up to date.
      </Toast>
    </ToastProvider>
  );
}
