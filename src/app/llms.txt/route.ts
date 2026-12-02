import { sites } from "@/content/site";
import { aboutText, siteUrl } from "@/lib/seo";

// Plain-text summary for LLM crawlers and answer engines (llmstxt.org).
const site = sites.pt;

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name} — ${site.role}`,
    "",
    `> ${site.seo.description}`,
    "",
    site.manifesto,
    "",
    "## Sobre",
    aboutText(site),
    "",
    "## Serviços",
    ...site.services.map((s) => `- **${s.title}**: ${s.desc}`),
    "",
    "## Projetos",
    ...site.work.map((p) => `- **${p.title}** (${p.category}, ${p.year}): ${p.desc} — ${p.metric}.${p.url ? ` ${p.url}` : ""}`),
    "",
    "## Números",
    ...site.stats.map((s) => `- ${s.value}${s.suffix.replace(" ", " ")} ${s.label}`),
    "",
    "## Tecnologias",
    site.stack.join(", "),
    "",
    "## Perguntas frequentes",
    ...site.faq.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Contato",
    `- WhatsApp: https://wa.me/${site.whatsapp.number}`,
    `- E-mail: ${site.email}`,
    ...site.socials.map((s) => `- ${s.label}: ${s.href}`),
    `- Site: ${siteUrl}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
