import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
export default defineConfig({
    // Served from https://<user>.github.io/coconut-realm/ on GitHub Pages.
    // Use "/" locally so `npm run dev` and root hosting still work.
    base: process.env.GITHUB_ACTIONS ? "/coconut-realm/" : "/",
    plugins: [react()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
});
