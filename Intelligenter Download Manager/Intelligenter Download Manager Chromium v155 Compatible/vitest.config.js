// =============================================================================
// Vitest-Konfiguration
// =============================================================================
// Da die getesteten Funktionen rein sind (kein DOM, kein Chrome-API),
// reicht die Node-Umgebung völlig aus.
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.js"],
    // Tests sind klein und schnell → Forcieren wir Sequenz für stabile Logs
    reporters: ["default"],
  },
});
