import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 4200,
    proxy: {
      "/api": "http://localhost:5059",
      "/Images": "http://localhost:5059"
    }
  }
});
