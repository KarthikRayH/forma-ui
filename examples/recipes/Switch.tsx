import { VStack, Spacer, Switch } from "../../src/index";
import { Bell, RefreshCw } from "lucide-react";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <VStack gap={6} style={{ width: 214, maxWidth: "100%" }}>
      {["Notifications", "Auto updates"].map((label, i) => (
        <label key={label} className="fu-choice" style={{ fontWeight: 500 }}>
          {i === 0 ? (
            <Bell aria-hidden size={17} />
          ) : (
            <RefreshCw aria-hidden size={17} />
          )}
          {label}
          <Spacer />
          <Switch defaultChecked={i === 0} {...args} />
        </label>
      ))}
    </VStack>
  );
}
