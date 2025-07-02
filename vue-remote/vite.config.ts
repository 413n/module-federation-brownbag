import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";
import { federation } from "@module-federation/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [
      vue({
        template: {
          compilerOptions: {
            isCustomElement: (tag) => tag.startsWith("vue-"),
          },
        },
        customElement: true,
      }),
      federation({
        name: "@brownbag/vue",
        filename: "remoteEntry.js",
        exposes: {
          "./FinancialTable": "./src/components/FinancialTable.ce.vue",
          "./styles": "./src/style.css",
        },
      }),
    ],
    server: {
      port: Number(env.VITE_PORT) || 5173,
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
