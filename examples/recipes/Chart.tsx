import { VStack, HelperText, HStack, Badge, Chart } from "../../src/index";
import { TrendingUp } from "lucide-react";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <VStack gap={4} style={{ width: 222, maxWidth: "100%" }}>
      <HelperText>Total revenue</HelperText>
      <HStack>
        <strong style={{ fontSize: 22, letterSpacing: "-.04em" }}>
          $24,680
        </strong>
        <Badge intent="success">
          <TrendingUp size={13} />
          12.4%
        </Badge>
      </HStack>
      <Chart
        type="area"
        label="Revenue"
        data={[14, 24, 19, 40, 32, 46, 39, 64, 56, 69, 90, 73, 86, 98]}
        {...args}
      />
    </VStack>
  );
}
