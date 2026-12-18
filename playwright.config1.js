// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  //maximum time one test can run for
  retries: 1,
  timeout: 50*1000,
  expect:
  {
    timeout: 5000,
  },
 
  reporter: 'html',

  projects :[
    {
      name: 'Safari',
      use: {
              browserName: 'webkit',
              headless: true,
              screenshot: 'off',
              trace: 'on',
              ...devices['iPhone 11'],
              
            }
    },
    {
      name : 'Chrome',
      use: {
              browserName: 'chromium',
              headless: false,
              screenshot: 'on', //off, only-on-failure
              trace: 'on',
              ignoreHttpsErrors: true,
              permissions: ['geolocation'],
              video: 'retain-on-failure',
              viewport: {width:720,height:720},
            }

    }
    

  ]

  
  
});

