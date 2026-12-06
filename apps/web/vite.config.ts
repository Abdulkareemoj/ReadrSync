import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";
import viteTsConfigPaths from "vite-tsconfig-paths";

const config = defineConfig({
	envDir: path.resolve(import.meta.dirname, "../../"),
	optimizeDeps: {
		include: ["@tanstack/react-router", "react/jsx-runtime"],
	},
	plugins: [
		viteTsConfigPaths({
			projects: ["./tsconfig.json"],
		}),
		tailwindcss(),
		tanstackStart(),
		viteReact({
			jsxImportSource: "react",
		}),
	],
});

export default config;
