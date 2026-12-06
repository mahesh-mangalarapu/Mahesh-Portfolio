import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages project-site path is configured in README before deployment.
  base: "/Mahesh-Portfolio/"
});
