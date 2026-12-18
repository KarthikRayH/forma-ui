import { EmptyState, Heading, HelperText } from "../../src/index";
import { Inbox } from "lucide-react";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <EmptyState {...args}>
      <Inbox size={26} />
      <Heading>No messages</Heading>
      <HelperText>New messages appear here.</HelperText>
    </EmptyState>
  );
}
