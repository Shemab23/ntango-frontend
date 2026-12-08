import { defineConfig } from "vitest/config";

export default defineConfig({
  define: {
    "import.meta.env.PUBLIC_BACKEND_URL": JSON.stringify(
      "http://localhost:4000",
    ),
    "import.meta.env.PUBLIC_BACKEND_URL_LIVE": JSON.stringify(
      "http://localhost:4001",
    ),
    "import.meta.env.PUBLIC_ENV": JSON.stringify("develop"),
  },
  test: {
    environment: "jsdom",
    include: ["src/test/**/*.test.{ts,tsx}", "test/**/*.test.{ts,tsx}"],
    globals: true,
  },
});
