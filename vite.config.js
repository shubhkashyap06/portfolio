import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2020",
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        // React in its own long-cached chunk; your content changes more often than React does
        manualChunks: { react: ["react", "react-dom"] },
      },
    },
  },
});
