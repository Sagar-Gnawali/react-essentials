import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [react()],
  resolve: {
    alias: {
      // 3. This maps '@/' to the absolute path of your 'src' directory
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
