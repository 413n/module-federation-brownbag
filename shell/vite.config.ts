import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";
import { dependencies } from "./package.json";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [
      react(),
      federation({
        name: "host",
        remotes: {
          reactRemote: {
            type: "module",
            name: "reactRemote",
            entry: "http://localhost:5174/remoteEntry.js",
            entryGlobalName: "remote",
            shareScope: "default",
          },
          vueRemote: {
            type: "module",
            name: "vueRemote",
            entry: "http://localhost:5173/remoteEntry.js",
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
        },
      }),
    ],
    server: {
      port: Number(env.VITE_PORT) || 5175,
    },
  };
});
