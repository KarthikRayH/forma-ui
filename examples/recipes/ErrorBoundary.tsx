import { ErrorBoundary, Button, Alert } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <ErrorBoundary
      fallback={(_error, retry) => <Button onClick={retry}>Retry</Button>}
      {...args}
    >
      <Alert intent="success">Rendering normally</Alert>
    </ErrorBoundary>
  );
}
