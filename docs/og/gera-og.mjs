// Gera as imagens de compartilhar (1200×630) a partir do topo do site, uma por idioma (issue #20).
// Uso (na raiz do repo, com o site rodando): node docs/og/gera-og.mjs http://localhost:3100
// Depois suba OG_VERSION em src/lib/seo.ts: WhatsApp e LinkedIn guardam a imagem pelo endereço.
// Precisa de um Playwright instalado; aponte PLAYWRIGHT_DE para um package.json que o tenha.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";

const base = process.argv[2];
if (!base) throw new Error("diga o endereço do site rodando, ex.: http://localhost:3100");
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const { chromium } = createRequire(process.env.PLAYWRIGHT_DE ?? path.join(raiz, "package.json"))("@playwright/test");

// 1600×840 reduzido a 75% dá 1200×630 e mostra a tela do produto.
const browser = await chromium.launch();
for (const [idioma, rota] of [["pt", "/"], ["en", "/en"], ["es", "/es"]]) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 840 }, deviceScaleFactor: 0.75, reducedMotion: "reduce" });
  const r = await page.goto(base + rota, { waitUntil: "networkidle" });
  if (r.status() !== 200) throw new Error(`${rota} respondeu ${r.status()}`);
  await page.addStyleTag({ content: ".nav{display:none!important}" });
  await page.waitForTimeout(400);
  const arquivo = path.join(raiz, `public/opengraph-image${idioma === "pt" ? "" : `-${idioma}`}.jpg`);
  await page.screenshot({ path: arquivo, type: "jpeg", quality: 88 });
  console.log("ok", arquivo);
  await page.close();
}
await browser.close();
