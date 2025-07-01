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
        name: "react-remote",
        filename: "remoteEntry.js",
        remotes: {},
        exposes: {
          "./remote-react-app": "./src/components/card/Card.tsx",
          "./calendar-react-app": "./src/components/calendar/Calendar.tsx",
          "./linear-chart-react-app":
            "./src/components/linear-chart/LinearChart.tsx",
        },
        shared: {
          react: {
            requiredVersion: dependencies.react,
            singleton: true,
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
