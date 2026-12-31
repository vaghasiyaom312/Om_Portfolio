import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  // Hover styles only where a real pointer exists, so taps don't leave them stuck.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        ink: "#0E3529",
        moss: "#466156",
        fern: "#A9C4B8",
        lilac: "#D8CBF7",
        paper: "#F7F6FB",
        amber: "#FFB224",
      },
      fontFamily: { sans: ["var(--font-archivo)", "Arial", "sans-serif"] },
      fontSize: {
        name: ["clamp(2.6rem, 16.2vw, 9rem)", { lineHeight: "1", letterSpacing: "-0.035em" }],
        "name-wide": ["min(11.6vw, 13rem)", { lineHeight: "0.86", letterSpacing: "-0.035em" }],
        title: ["clamp(2.5rem, 10.5vw, 9rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        statement: ["clamp(1.6rem, 3.6vw, 3.5rem)", { lineHeight: "1.14", letterSpacing: "-0.02em" }],
      },
      transitionTimingFunction: { glide: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};

export default config;
