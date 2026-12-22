import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}", "./mdx-components.tsx"],
  theme: {
    extend: {
      colors: {
        ink: "#12303A",
        muted: "#4A5A62",
        cream: "#F8F3EA",
        surface: "#EFE7D6",
        line: "#D9CFBB",
        // Brand colours taken from the Second Serve logo.
        // ink = logo navy, accent = logo burgundy.
        accent: {
          DEFAULT: "#7A2438", // buttons, white text (9.8:1)
          dark: "#6C1C2C", // accent text on cream/surface (10.3:1)
          deco: "#A2475B", // decorative only, never for small text
        },
        highlight: {
          DEFAULT: "#EAC3CB", // soft blush: highlights on navy (8.7:1 with navy text)
          light: "#F1D3D9", // hover state
        },
      },
      fontFamily: {
        // "serif" is the display face (a tight, heavy grotesk). The italic serif
        // from the logo is kept as "accent" for one or two words per heading.
        serif: ["var(--font-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        accent: ["var(--font-serif)", "Georgia", "serif"],
      },
      borderRadius: { card: "1.25rem" },
      maxWidth: { content: "76rem" },
    },
  },
  plugins: [typography],
};
export default config;
