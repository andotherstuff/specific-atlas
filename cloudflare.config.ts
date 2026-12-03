import { defineConfig } from "cf/config";

// The site is static files only. `npm run deploy` copies them into dist/ with
// build.sh and uploads that folder as an assets-only Worker.
export default defineConfig({
  worker: {
    name: "specific-atlas",
    compatibilityDate: "2026-11-27",
    workersDev: true,
  },
});
