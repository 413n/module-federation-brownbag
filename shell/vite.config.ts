import { federation } from "@module-federation/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { dependencies } from "./package.json";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd());

	return {
		plugins: [
			react(),
			tailwindcss(),
			federation({
				name: "host",
				remotes: {
					"@brownbag/react": {
						type: "module",
						name: "@brownbag/react",
						entry: "http://localhost:5001/remoteEntry.js",
						entryGlobalName: "remote",
						shareScope: "default",
					},
					"@brownbag/vue": {
						type: "module",
						name: "@brownbag/vue",
						entry: "http://localhost:5002/remoteEntry.js",
						entryGlobalName: "remote",
						shareScope: "default",
					},
				},
				exposes: {},
				filename: "remoteEntry.js",
				shared: {
					react: {
						requiredVersion: dependencies.react,
						singleton: true,
					},
					"react/jsx-runtime": {
						singleton: true,
						requiredVersion: dependencies.react,
					},
					"react/jsx-dev-runtime": {
						singleton: true,
						requiredVersion: dependencies.react,
					},
				},
			}),
		],
		server: {
			port: Number(env.VITE_PORT) || 5000,
		},
	};
});
