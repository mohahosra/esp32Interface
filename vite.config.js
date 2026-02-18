// vite.config.js
import { defineConfig } from "vite"; // Line 1
import vue from "@vitejs/plugin-vue"; // Line 2
import tailwindcss from "@tailwindcss/vite"; // Line 3

// https://vitejs.dev/config/
export default defineConfig({
  // Line 6
  plugins: [
    // Line 7
    vue(), // Line 8
    tailwindcss(), // Line 9
  ],
  base: "./",
});
