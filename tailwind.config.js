/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // ISTO É OBRIGATÓRIO PARA LER OS TEUS COMPONENTES
  ],
  theme: {
    extend: {
      colors: {
        system: { DEFAULT: "#00f2ff", light: "#70f9ff" },
        performance: { DEFAULT: "#ff0055", light: "#ff4d88" },
      },
    },
  },
  plugins: [],
};
