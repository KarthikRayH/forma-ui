import { CheckboxGroup } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <CheckboxGroup
      label="Channels"
      defaultValue={["email"]}
      options={[
        { value: "email", label: "Email" },
        { value: "sms", label: "SMS" },
      ]}
      {...args}
    />
  );
}
