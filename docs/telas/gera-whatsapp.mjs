// Gera public/work/telas/whatsapp-celular.webp a partir de docs/telas/whatsapp-exemplo.html (issue #14).
// Uso (na raiz do repo): node docs/telas/gera-whatsapp.mjs
// Precisa de um Playwright instalado; aponte PLAYWRIGHT_DE para um package.json que o tenha
// (ex.: o de um app com @playwright/test). A imagem sai em PNG e vira WebP com o `cwebp` ou o Python (Pillow).
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import os from "node:os";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const de = process.env.PLAYWRIGHT_DE ?? path.join(raiz, "package.json");
const { chromium } = createRequire(de)("@playwright/test");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await page.goto("file://" + path.join(raiz, "docs/telas/whatsapp-exemplo.html"));
const png = path.join(os.tmpdir(), "whatsapp-celular.png");
await page.screenshot({ path: png });
await browser.close();

const webp = path.join(raiz, "public/work/telas/whatsapp-celular.webp");
execFileSync("python3", ["-c", `from PIL import Image; Image.open(${JSON.stringify(png)}).convert("RGB").save(${JSON.stringify(webp)}, quality=82, method=6)`]);
console.log("ok", webp);
