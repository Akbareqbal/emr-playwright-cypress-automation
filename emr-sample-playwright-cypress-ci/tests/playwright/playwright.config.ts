// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  reporter: [['list']],
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:8080',
    headless: true
  },
  projects: [
    {
      name: 'chrome',
      use: { channel: 'chrome' }
    },
    {
      name: 'msedge',
      use: { channel: 'msedge' }
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] }
    }
  ]
});
