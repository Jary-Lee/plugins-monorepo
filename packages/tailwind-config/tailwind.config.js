/** @type {import('tailwindcss').Config} */
export default {
  content: [
    // UI 컴포넌트들
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
    // 모든 앱들
    "../../apps/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class", // 다크 모드를 'class' 기반으로 설정
  theme: {
    extend: {
      colors: {
        // 디자인 시스템 컬러
        "gray-0": "#ffffff",
        "gray-50": "#f8f8fa",
        "gray-100": "#e9eaeb",
        "gray-500": "#92969c",
        "gray-700": "#585a5e",
        "gray-900": "#1d1e1f",
        "gray-dimmed": "rgba(28, 28, 28, 0.70)", // 모달용
        "gray-muted": "rgba(28, 28, 28, 0.5)",
        "primary-100": "#dfe9fe",
        "primary-300": "#9fbdfb",
        "primary-500": "#2a6df5",
        "primary-600": "#2a6df5", // 기존 호환성 유지
        "primary-700": "#194193",
        "primary-900": "#081631",

        // semantic 컬러
        "information-blue-10": "#e4edff",
        "information-blue-20": "#226aff",
        "success-green-10": "#e0f3eb",
        "success-green-20": "#009D56",
        "caution-yellow-10": "#fcf1e0",
        "caution-yellow-20": "#e98c00",
        "error-red-10": "#ffe3e3",
        "error-red-20": "#ff1919",

        // folder stroke
        "yellow-500": "#ffbf00",

        // 기본 컬러
        gray: "#828282",
        primary: "#2a6df5",
        black: "#1c1c1c",

        // 기존 secondary 컬러 호환성 유지
        secondary: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
      },

      fontSize: {
        caption: "0.75rem",
        xs: "0.875rem",
        sm: "1rem",
        md: "1.25rem",
        lg: "1.5rem",
        xl: "2rem",
        "button-sm": "0.875rem",
        "button-md": "1.125rem",
      },

      lineHeight: {
        caption: "115%",
        xs: "150%",
        sm: "150%",
        md: "140%",
        lg: "140%",
        xl: "140%",
        "button-sm": "115%",
        "button-md": "135%",
      },

      fontWeight: {
        caption: "500",
        xs: "500",
        sm: "500",
        md: "700",
        lg: "700",
        xl: "700",
        "button-sm": "600",
        "button-md": "600",
      },

      // 다크 모드용 색상 추가
      backgroundColor: {
        dark: "#121212",
        light: "#ffffff",
        gray: "#f4f4f5",
      },

      // 폰트 패밀리 추가
      fontFamily: {
        system: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
        roboto: ["Roboto", "sans-serif"],
        // 기본 폰트
        pretendard: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "sans-serif",
        ],
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "monospace"],
      },

      spacing: {
        xs: "0.25rem",
        sm: "0.5rem",
        "sm+": "0.75rem",
        md: "1rem",
        lg: "1.5rem",
        xl: "2rem",
        18: "4.5rem",
        88: "22rem",
      },

      gap: {
        xs: "0.25rem",
        sm: "0.5rem",
        "sm+": "0.75rem",
        md: "1rem",
        lg: "1.5rem",
        xl: "2rem",
      },

      lineClamp: {
        2: "2",
        3: "3",
        4: "4",
      },

      borderRadius: {
        xs: "0.25rem",
        sm: "0.5rem",
        md: "1rem",
        lg: "2rem",
        round: "6.25rem",
      },

      screens: {
        sm: "640px",
        md: "768px",
        lg: "1330px",
      },

      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
