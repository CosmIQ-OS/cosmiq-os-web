import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30_000,
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3100", trace: "on-first-retry" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] } },
  ],
  webServer: [{
    command: "node tests/mock-whatsapp-server.mjs", url: "http://127.0.0.1:3102/messages", reuseExistingServer: false,
  }, {
    command: "npx next start -p 3100",
    port: 3100,
    reuseExistingServer: false,
    env: {
      STAFF_PASSWORD: "playwright-staff-password",
      STAFF_SESSION_SECRET: "playwright-session-secret-at-least-32-characters",
      // Fresh in-memory Postgres per run; no Gemini key, so the fallback parser is exercised.
      PGLITE_DIR: "memory://",
      DATABASE_URL: "",
      VERCEL: "",
      // Never forward E2E lead submissions to a real engine. Port 3999 is unused,
      // so forwarding fails fast while the local enquiry save path still succeeds.
      CUSTOMER_ENGINE_URL: "http://127.0.0.1:3999",
      DEMO_ACCESS_CODE: "playwright-demo-code",
      GEMINI_API_KEY: "",
      RESEND_API_KEY: "test-resend-key",
      QUOTATION_EMAIL_FROM: "FQLab <test@example.com>",
      QUOTATION_EMAIL_TEST_URL: "http://127.0.0.1:3101/emails",
      WHATSAPP_ACCESS_TOKEN: "test-whatsapp-token",
      WHATSAPP_PHONE_NUMBER_ID: "123456789012345",
      WHATSAPP_APP_SECRET: "test-whatsapp-secret",
      WHATSAPP_VERIFY_TOKEN: "test-whatsapp-verify",
      WHATSAPP_GRAPH_VERSION: "v26.0",
      WHATSAPP_API_TEST_URL: "http://127.0.0.1:3102/messages",
    },
    timeout: 120_000,
  }],
});
