import { defineConfig } from "cf/config";

// The site is static files only. `npm run deploy` copies them into dist/ with
// build.sh and uploads that folder as an assets-only Worker.
//
// www.specificatlas.org is attached so it has a certificate, but a redirect
// rule on the zone sends it to the bare domain before it reaches the Worker.
// workers.dev is off because the account subdomain belongs to another project.
export default defineConfig({
  worker: {
    name: "specific-atlas",
    compatibilityDate: "2026-11-27",
    workersDev: false,
    domains: ["specificatlas.org", "www.specificatlas.org"],
  },
});
