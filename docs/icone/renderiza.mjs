// Transforma docs/icone/*.svg nos arquivos de ícone do site (issue #16).
// Uso (na raiz do repo): node docs/icone/renderiza.mjs
//   src/app/favicon.ico   16, 32 e 48 px, cada tamanho desenhado no tamanho certo (a aba do navegador)
//   src/app/icon.png      512 px, cantos transparentes (link de ícone e manifest)
//   src/app/apple-icon.png 180 px, quadrado cheio (o iPhone arredonda os cantos sozinho)
// Precisa de um Playwright: aponte PLAYWRIGHT_DE para um package.json que tenha @playwright/test.
// O .ico é montado com o Pillow (python3).
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { mkdtempSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const { chromium } = createRequire(process.env.PLAYWRIGHT_DE ?? path.join(raiz, "package.json"))("@playwright/test");
const tmp = mkdtempSync(path.join(os.tmpdir(), "icone-"));

const browser = await chromium.launch();
async function png(svgArquivo, tam, saida) {
  const page = await browser.newPage({ viewport: { width: tam, height: tam }, deviceScaleFactor: 1 });
  const svg = readFileSync(path.join(raiz, "docs/icone", svgArquivo), "utf8");
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${tam}px;height:${tam}px}</style>${svg}`);
  await page.screenshot({ path: saida, omitBackground: true, clip: { x: 0, y: 0, width: tam, height: tam } });
  await page.close();
}
for (const t of [16, 32, 48]) await png("icone.svg", t, path.join(tmp, `ico-${t}.png`));
await png("icone.svg", 512, path.join(raiz, "src/app/icon.png"));
await png("icone-apple.svg", 180, path.join(tmp, "apple.png"));
await browser.close();

execFileSync("python3", ["-c", `
from PIL import Image
t = ${JSON.stringify(tmp)}
ims = [Image.open(f"{t}/ico-{s}.png").convert("RGBA") for s in (16, 32, 48)]
ims[-1].save(${JSON.stringify(path.join(raiz, "src/app/favicon.ico"))}, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)], append_images=ims[:-1])
Image.open(f"{t}/apple.png").convert("RGB").save(${JSON.stringify(path.join(raiz, "src/app/apple-icon.png"))})
`]);
console.log("ok src/app/favicon.ico, src/app/icon.png, src/app/apple-icon.png");
