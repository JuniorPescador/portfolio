import { defineConfig } from "vitest/config";

export default defineConfig({
  // Same "@/*" alias as tsconfig.json.
  resolve: { tsconfigPaths: true },
});
