import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dotenv from "dotenv";
import checker from "vite-plugin-checker";

dotenv.config();

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), checker({ typescript: true })],
  server: {
    port: Number(process.env.PORT),
  },
});
