/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./views/**/*.ejs", "./public/js/**/*.js"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1220",
          soft: "#1B2536",
          deep: "#060A12",
        },
        paper: {
          DEFAULT: "#F7F4EA",
          dim: "#EFEADA",
        },
        emerald: {
          DEFAULT: "#0E7C4A",
          deep: "#0B5C38",
          soft: "#E4F3EA",
          bright: "#17B368",
        },
        gold: {
          DEFAULT: "#F2A93B",
          deep: "#D98C1F",
          soft: "#FDF0DB",
        },
        coral: {
          DEFAULT: "#E1503D",
          soft: "#FBE6E2",
        },
        violet: {
          DEFAULT: "#7C6BF2",
          soft: "#EDEBFD",
        },
        slateink: {
          DEFAULT: "#5B6472",
        },
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        card: "1.25rem",
        chip: "999px",
      },
      boxShadow: {
        card: "0 2px 14px rgba(11, 18, 32, 0.06)",
        cardHover: "0 20px 40px -12px rgba(11, 18, 32, 0.18)",
        pop: "0 4px 0 0 rgba(11, 18, 32, 0.12)",
        glow: "0 0 0 1px rgba(23,179,104,0.15), 0 8px 30px -6px rgba(23,179,104,0.45)",
        glowGold: "0 8px 30px -6px rgba(242,169,59,0.5)",
        soft: "0 1px 2px rgba(11,18,32,0.04), 0 12px 24px -8px rgba(11,18,32,0.10)",
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(247,244,234,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(247,244,234,0.06) 1px, transparent 1px)",
        "brand-gradient": "linear-gradient(135deg, #17B368 0%, #0E7C4A 55%, #0B5C38 100%)",
        "gold-gradient": "linear-gradient(135deg, #F9C877 0%, #F2A93B 55%, #D98C1F 100%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.55 },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0px) rotate(var(--tilt, 0deg))" },
          "50%": { transform: "translateY(-14px) rotate(var(--tilt, 0deg))" },
        },
        blobMove: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -40px) scale(1.08)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.95)" },
        },
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        scaleIn: {
          "0%": { opacity: 0, transform: "scale(0.92)" },
          "100%": { opacity: 1, transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        countUp: {
          "0%": { opacity: 0, transform: "translateY(6px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
        ping1: {
          "75%, 100%": { transform: "scale(1.9)", opacity: 0 },
        },
      },
      animation: {
        marquee: "marquee 26s linear infinite",
        pulseSoft: "pulseSoft 1.8s ease-in-out infinite",
        floatY: "floatY 6s ease-in-out infinite",
        floatYSlow: "floatY 8s ease-in-out infinite",
        blobMove: "blobMove 16s ease-in-out infinite",
        fadeInUp: "fadeInUp 0.7s cubic-bezier(0.16,1,0.3,1) both",
        fadeIn: "fadeIn 0.6s ease both",
        scaleIn: "scaleIn 0.5s cubic-bezier(0.16,1,0.3,1) both",
        shimmer: "shimmer 2.5s linear infinite",
        wiggle: "wiggle 0.6s ease-in-out",
        ping1: "ping1 1.6s cubic-bezier(0,0,0.2,1) infinite",
      },
      transitionTimingFunction: {
        bounce: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};
