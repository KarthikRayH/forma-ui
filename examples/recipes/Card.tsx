import { Card, HStack } from "../../src/index";
import { Nfc } from "lucide-react";

export default function Example({ args }: { args?: Record<string, unknown> }) {
  return (
    <Card
      style={{
        width: 238,
        maxWidth: "100%",
        aspectRatio: "1.72",
        padding: "16px 19px",
        position: "relative",
        overflow: "hidden",
        color: "white",
        border: "none",
        background:
          "var(--fu-art,radial-gradient(110% 140% at 100% 120%, #ffadce 0%,#bb72fa 40%,transparent 70%),linear-gradient(125deg,#1c1159,#5c37e3 51%,#9988ff))",
        boxShadow: "0 10px 20px -8px #4723c160",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
      {...args}
    >
      <svg
        viewBox="0 0 240 140"
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        {Array.from({ length: 42 }, (_, i) => (
          <path
            key={i}
            d={`M ${i * 2 - 50} 158 C 65 ${12 + i * 3}, 145 ${185 - i * 3}, ${220 + i * 2} -22`}
            fill="none"
            stroke="white"
            opacity={0.36}
            strokeWidth=".6"
          />
        ))}
      </svg>
      <HStack style={{ justifyContent: "space-between", position: "relative" }}>
        <strong style={{ letterSpacing: "-.04em" }}>Forma</strong>
        <Nfc size={20} aria-hidden />
      </HStack>
      <HStack style={{ position: "relative", justifyContent: "space-between" }}>
        <span style={{ fontSize: 14, letterSpacing: 1 }}>•••• 4829</span>
        <strong
          style={{ fontSize: 19, letterSpacing: "-.04em", fontStyle: "italic" }}
        >
          VISA
        </strong>
      </HStack>
    </Card>
  );
}
