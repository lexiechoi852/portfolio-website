import path from "node:path";

import { defineConfig } from "vitest/config";

export default defineConfig({
  // tsconfig.json leaves JSX for Next.js to compile, so Vite compiles it here.
  oxc: { jsx: { runtime: "automatic" } },
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
  test: {
    environment: "jsdom",
    // Testing Library unmounts components after each test only with globals on.
    globals: true,
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
