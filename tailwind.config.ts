import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        nonna: {
          beige: "#FDFBF7",
          dough: "#F4EFE6",
          chianti: "#A62C2B",
          chiantidark: "#851C1C",
          olive: "#556B2F",
          olivedark: "#3B4D20",
          text: "#2C2A29",
          muted: "#8C837B"
        }
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        'warm': '0 4px 20px -2px rgba(166, 44, 43, 0.06), 0 10px 15px -3px rgba(166, 44, 43, 0.03)',
        'warm-hover': '0 10px 30px -5px rgba(166, 44, 43, 0.12), 0 10px 15px -3px rgba(166, 44, 43, 0.06)',
      },
      animation: {
        'strikethrough': 'strike 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        strike: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
