import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In development, any request starting with /api is forwarded to Express
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": "http://localhost:5000" } }
});
