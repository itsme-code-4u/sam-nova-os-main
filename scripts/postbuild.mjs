/**
 * Post-build script: generates dist/client/index.html
 * by scanning the built assets for the hashed JS/CSS entry files.
 */
import { readdirSync, writeFileSync } from "fs";
import { join } from "path";

const clientDir = join(process.cwd(), "dist", "client", "assets");
const files = readdirSync(clientDir);

const cssFile = files.find((f) => f.startsWith("styles-") && f.endsWith(".css"));
const jsFile  = files.find((f) => f.startsWith("index-")  && f.endsWith(".js"));

if (!cssFile || !jsFile) {
  console.error("Could not find built assets:", files);
  process.exit(1);
}

const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1" />
    <meta name="theme-color" content="#05070a" />
    <title>SAM — Voice Intelligence</title>
    <meta name="description" content="SAM is a next-generation AI voice companion. A 2050 interface for intelligence that listens, remembers, and acts." />
    <meta property="og:title" content="SAM — Voice Intelligence" />
    <meta property="og:description" content="A 2050 AI voice assistant. Glass, holographic depth, neural intelligence." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500;600&display=swap" />
    <link rel="stylesheet" href="/assets/${cssFile}" />
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/assets/${jsFile}"></script>
  </body>
</html>
`;

const outPath = join(process.cwd(), "dist", "client", "index.html");
writeFileSync(outPath, html, "utf8");
console.log(`✓ Generated index.html  (css: ${cssFile}, js: ${jsFile})`);
