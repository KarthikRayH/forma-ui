import { Grid, Card } from "../../src/index";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Grid columns={2} {...args}>
      {["One", "Two", "Three", "Four"].map((s) => (
        <Card key={s}>{s}</Card>
      ))}
    </Grid>
  );
}
