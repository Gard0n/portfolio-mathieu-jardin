import type { Config } from "tailwindcss";

const withAlpha = (variable: string) =>
  `color-mix(in srgb, var(${variable}) calc(<alpha-value> * 100%), transparent)`;

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/content/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      // color-mix permet les variantes d'opacité (bg-accent/15, text-bg/80...) sur des couleurs en variables CSS
      colors: {
        bg: withAlpha("--bg"),
        surface: withAlpha("--surface"),
        text: withAlpha("--text"),
        muted: withAlpha("--muted"),
        accent: withAlpha("--accent"),
        "accent-hover": withAlpha("--accent-hover"),
        ink: withAlpha("--accent-ink"),
        accent2: withAlpha("--accent-2"),
        structure: withAlpha("--structure"),
        ring: "var(--ring)",
        border: "var(--border)",
        success: withAlpha("--success"),
        danger: withAlpha("--danger")
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"]
      },
      boxShadow: {
        soft: "0 10px 30px -15px rgb(0 0 0 / 0.3)",
        glow: "0 0 0 1px var(--border), 0 10px 40px -25px rgb(0 0 0 / 0.6)"
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        floaty: {
          "0%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
          "100%": { transform: "translateY(0)" }
        }
      },
      animation: {
        rise: "rise 0.6s ease-out both",
        floaty: "floaty 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
