export default {
  content: ["./src/**/*.{ts,tsx}"],
  corePlugins: { preflight: false },
  prefix: "fu-",
  theme: {
    extend: {
      colors: Object.fromEntries(
        "primary surface text success warning danger border"
          .split(" ")
          .map((k) => [k, "var(--fu-" + k + ")"]),
      ),
    },
  },
};
