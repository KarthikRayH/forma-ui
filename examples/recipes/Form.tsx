import {
  Form,
  Stack,
  FormField,
  Input,
  Button,
  useSchemaForm,
} from "../../src/index";

import { z } from "zod";
import { useState } from "react";
export default function Example({ args }: { args?: Record<string, unknown> }) {
  const [message, setMessage] = useState("");
  const form = useSchemaForm(
    z.object({ name: z.string().trim().min(1, "Enter your name") }),
  );
  return (
    <Form
      methods={form}
      onSubmit={(data) => setMessage("Saved " + data.name)}
      {...args}
    >
      <Stack>
        <FormField label="Name" error={form.formState.errors.name?.message}>
          <Input {...form.register("name")} />
        </FormField>
        <Button type="submit">Save</Button>
        <span role="status">{message}</span>
      </Stack>
    </Form>
  );
}
