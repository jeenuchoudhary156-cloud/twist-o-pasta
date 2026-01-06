import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/twist-o-pasta/",   // 👈 repo ka exact naam
});
