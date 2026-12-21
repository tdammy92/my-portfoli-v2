import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
export default defineConfig({
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
            components: path.resolve(__dirname, "./src/components"),
            hooks: path.resolve(__dirname, "./src/hooks"),
            common: path.resolve(__dirname, "./src/common"),
            assets: path.resolve(__dirname, "./src/assets"),
        },
        tsconfigPaths: true, // Enable native tsconfig paths support
        // You can still use manual 'alias' here if needed for specific cases
    },
    plugins: [
        react(),
        babel({ presets: [reactCompilerPreset()] }),
        tailwindcss(),
    ],
});
