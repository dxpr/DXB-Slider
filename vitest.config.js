   // vitest.config.js
   import { defineConfig } from 'vitest/config';

   export default defineConfig({
     test: {
       environment: 'node', // The tests build their own jsdom window
       globals: true, // Enable global APIs like describe, it, expect
     },
   });