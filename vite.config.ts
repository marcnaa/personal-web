import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { posts } from "./scripts/posts-plugin";
import { getAge } from "./src/utils/age";

export default defineConfig({
  plugins: [posts(), react()],
  define: {
    __BUILD_AGE__: getAge(),
  },
});
