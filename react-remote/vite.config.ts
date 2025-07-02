import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { dependencies } from "./package.json";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  return {
    plugins: [
      react(),
      tailwindcss(),
      federation({
        name: "@brownbag/react",
        filename: "remoteEntry.js",
        remotes: {},
        exposes: {
          "./Card": "./src/components/card/Card.tsx",
          "./Calendar": "./src/components/calendar/Calendar.tsx",
          "./LinearChart": "./src/components/linear-chart/LinearChart.tsx",
        },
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
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      port: Number(env.VITE_PORT) || 5174,
    },
  };
});
