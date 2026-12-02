// Gera public/work/telas/whatsapp-celular[-en|-es].webp a partir de docs/telas/whatsapp-exemplo.html (issues #14 e #20).
// Uso (na raiz do repo): node docs/telas/gera-whatsapp.mjs [pt|en|es]   (sem idioma: português)
// Precisa de um Playwright instalado; aponte PLAYWRIGHT_DE para um package.json que o tenha
// (ex.: o de um app com @playwright/test). A imagem sai em PNG e vira WebP com o Python (Pillow).
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import os from "node:os";

/** Frases por `data-t`; o português já está no HTML. */
const textos = {
  pt: {},
  en: {
    avatar: "AI", nome: "Assistant", online: "online", hoje: "Today",
    entendi: "Got your voice message. I added it to your calendar:",
    mes: "DEC", ev1: "Dentist", ev1hora: "Thursday · 3:00 to 4:00 PM", agenda: "Google Calendar",
    pede: "Also add the meeting with the supplier tomorrow at 10 AM",
    pronto: "Done:", ev2: "Meeting with the supplier", ev2hora: "Tuesday · 10:00 to 11:00 AM",
    desfaz: "If that's not it, reply “undo”.", campo: "Message",
  },
  es: {
    avatar: "IA", nome: "Asistente", online: "en línea", hoje: "Hoy",
    entendi: "Entendí tu audio. Lo agendé en tu calendario:",
    mes: "DIC", ev1: "Dentista", ev1hora: "jueves · 15:00 a 16:00", agenda: "Google Calendar",
    pede: "Agrega también la reunión con el proveedor mañana a las 10",
    pronto: "Listo:", ev2: "Reunión con el proveedor", ev2hora: "martes · 10:00 a 11:00",
    desfaz: "Si no era eso, responde “deshacer”.", campo: "Mensaje",
  },
};

const idioma = process.argv[2] ?? "pt";
if (!textos[idioma]) throw new Error(`idioma "${idioma}" não existe; use pt, en ou es`);

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const de = process.env.PLAYWRIGHT_DE ?? path.join(raiz, "package.json");
const { chromium } = createRequire(de)("@playwright/test");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await page.goto("file://" + path.join(raiz, "docs/telas/whatsapp-exemplo.html"));
const semTexto = await page.evaluate((t) => {
  const faltou = [];
  for (const e of document.querySelectorAll("[data-t]")) {
    if (t[e.dataset.t] !== undefined) e.textContent = t[e.dataset.t];
    else faltou.push(e.dataset.t);
  }
  return faltou;
}, textos[idioma]);
if (idioma !== "pt" && semTexto.length) throw new Error(`sem tradução: ${semTexto.join(", ")}`);
const png = path.join(os.tmpdir(), `whatsapp-celular-${idioma}.png`);
await page.screenshot({ path: png });
await browser.close();

const webp = path.join(raiz, `public/work/telas/whatsapp-celular${idioma === "pt" ? "" : `-${idioma}`}.webp`);
execFileSync("python3", ["-c", `from PIL import Image; Image.open(${JSON.stringify(png)}).convert("RGB").save(${JSON.stringify(webp)}, quality=82, method=6)`]);
console.log("ok", webp);
