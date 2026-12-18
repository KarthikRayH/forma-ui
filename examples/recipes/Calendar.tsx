import { Calendar } from "../../src/index";

import { useState } from "react";
export default function Example({ args }: { args?: Record<string, unknown> }) {
  const [day, setDay] = useState<Date | undefined>(new Date(2026, 7, 14));

  return (
    <Calendar
      mode="single"
      selected={day}
      onSelect={setDay}
      defaultMonth={new Date(2026, 7, 1)}
      {...args}
    />
  );
}
