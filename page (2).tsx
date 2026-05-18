import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      colors: {
        bg: {
          DEFAULT: "#06080f",
          2: "#0b0e1a",
          3: "#0f1220",
        },
        surface: {
          DEFAULT: "#131729",
          2: "#181d30",
        },
        border: {
          DEFAULT: "#1e2440",
          2: "#252d4a",
        },
        blue: {
          DEFAULT: "#3b82f6",
          2: "#60a5fa",
        },
        cyan: {
          DEFAULT: "#06b6d4",
          2: "#22d3ee",
        },
        purple: {
          DEFAULT: "#8b5cf6",
          2: "#a78bfa",
        },
        text: {
          DEFAULT: "#f0f4ff",
          2: "#94a3b8",
          3: "#64748b",
        },
        green: "#10b981",
        amber: "#f59e0b",
        danger: "#ef4444",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)",
        "blue-glow":
          "radial-gradient(ellipse, rgba(59,130,246,0.15) 0%, transparent 70%)",
        "purple-glow":
          "radial-gradient(ellipse, rgba(139,92,246,0.12) 0%, transparent 70%)",
        "gradient-brand":
          "linear-gradient(135deg, #60a5fa, #22d3ee, #a78bfa)",
        "gradient-green":
          "linear-gradient(135deg, #10b981, #22d3ee)",
        "gradient-card":
          "linear-gradient(135deg, rgba(59,130,246,0.07), transparent)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease both",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to: { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
