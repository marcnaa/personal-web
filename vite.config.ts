import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { getAge } from "./src/utils/age";

export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_AGE__: getAge(),
  },
});
