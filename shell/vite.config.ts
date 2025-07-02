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
        /*remotes: {
          reactRemote: {
            type: "module",
            name: "reactRemote",
            entry: "http://localhost:5174/remoteEntry.js",
            entryGlobalName: "remote",
            shareScope: "default",
          },
          vue: {
            type: "module",
            name: "@brownbag/vue",
            entry: "http://localhost:5173/remoteEntry.js",
            entryGlobalName: "remote",
            shareScope: "default",
          },
        },*/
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
      port: Number(env.VITE_PORT) || 5175,
      proxy: {
        "/reactRemote": {
          target: "https://localhost:5174/",
          secure: false,
        },
        "/vueRemote": {
          target: "https://localhost:5173/",
          secure: false,
        },
      },
    },
  };
});
