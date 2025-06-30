import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import {federation} from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(),
    federation({
      name: "vue-remote",
      filename: "remoteEntry.js",
      remotes: {},
      exposes: {
        "./remote-vue-app": "./src/components/HelloWorld.ce.vue",
      },
    }),
  ],
  server: {
    port: 5173
  },
})
