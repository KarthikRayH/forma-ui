import { PageShell, Header, Card, Footer } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <PageShell {...args}>
      <Header>Workspace</Header>
      <Card>Overview</Card>
      <Footer>Team</Footer>
    </PageShell>
  );
}
