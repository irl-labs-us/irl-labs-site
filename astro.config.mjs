import { defineConfig } from "astro/config";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  site: "https://irllabs.studio",
  base: "/",
  vite: { plugins: [tailwind()] },
});
