import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { getRouteBySlug } from "@/lib/routes";
import { routeDescription, routeTitle } from "@/lib/seo";
import {
  classifySearchConsole,
  loadSearchConsoleData,
  suggestedDescription,
  suggestedTitle,
  type ClassifiedQuery,
} from "@/lib/search-console";

const ORDER = ["HIGH_IMPRESSIONS_LOW_CTR", "STRIKING_DISTANCE", "NEAR_PAGE_ONE", "WINNER", "LOW_SIGNAL"] as const;

function actionsFor(row: ClassifiedQuery): string[] {
  if (row.classification === "HIGH_IMPRESSIONS_LOW_CTR") {
    return ["title CTR testi", "meta description netleştir", "H1 ile title uyumunu koru"];
  }
  if (row.classification === "STRIKING_DISTANCE") {
    return ["3 alakalı internal link", "lokasyona özel bilgiyi genişlet", "fiyat bölümünü görünür tut"];
  }
  if (row.classification === "NEAR_PAGE_ONE") {
    return ["ilgili rota/hub iç link", "SSS’yi rota sorularıyla hizala"];
  }
  if (row.classification === "WINNER") {
    return ["mevcut title’ı bozma", "iç linklerle destekle"];
  }
  return ["yeterli veri yok; içerik uydurma"];
}

function main() {
  const rows = loadSearchConsoleData();
  const classified = classifySearchConsole(rows);
  const generatedAt = new Date().toISOString();

  if (rows.length === 0) {
    const md = [
      "# SEO opportunities",
      "",
      `Oluşturulma: ${generatedAt}`,
      "",
      "No Search Console data available",
      "",
      "Veri eklemek için `data/search-console.example.json` dosyasını kopyalayıp `data/search-console.json` olarak doldurun.",
      "Alanlar: route, query, impressions, clicks, ctr, position.",
      "Bu komut production içeriğini değiştirmez.",
      "",
    ].join("\n");
    mkdirSync(join(process.cwd(), "reports"), { recursive: true });
    writeFileSync(join(process.cwd(), "reports", "seo-opportunities.md"), md, "utf8");
    console.log(md);
    return;
  }

  const highPriority = classified.filter((item) =>
    ["HIGH_IMPRESSIONS_LOW_CTR", "STRIKING_DISTANCE", "NEAR_PAGE_ONE"].includes(item.classification),
  );

  const md = [
    "# SEO opportunities",
    "",
    `Oluşturulma: ${generatedAt}`,
    "",
    `Satır: **${rows.length}** · Fırsat sınıfı: **${highPriority.length}**`,
    "",
    "Öneriler test içindir; otomatik clickbait üretilmez.",
    "",
    ...ORDER.flatMap((cls) => {
      const items = classified.filter((row) => row.classification === cls);
      if (items.length === 0) return [`## ${cls}`, "", "- Yok", ""];
      return [
        `## ${cls}`,
        "",
        ...items.slice(0, 40).flatMap((row) => {
          const route = getRouteBySlug(row.route.replace(/^\//, ""));
          const currentTitle = route ? routeTitle(route) : "(rota bulunamadı)";
          const currentDesc = route ? routeDescription(route) : "";
          const h1 = route ? `${route.from.name} ${route.to.name} Evden Eve Nakliyat` : row.route;
          return [
            `### ${h1}`,
            "",
            `- Query: ${row.query}`,
            `- Position: ${row.position.toFixed(1)} · Impressions: ${row.impressions.toLocaleString("tr-TR")} · CTR: ${(row.ctr * 100).toFixed(1)}%`,
            `- Suggested actions: ${actionsFor(row).join("; ")}`,
            ...(cls === "HIGH_IMPRESSIONS_LOW_CTR" && route
              ? [
                  `- Eski title: ${currentTitle}`,
                  `- Title önerisi: ${suggestedTitle(currentTitle, h1)}`,
                  `- Meta önerisi: ${suggestedDescription(h1, route.from.name, route.to.name)}`,
                  currentDesc ? `- Mevcut description: ${currentDesc}` : "",
                ].filter(Boolean)
              : []),
            "",
          ];
        }),
      ];
    }),
  ].join("\n");

  mkdirSync(join(process.cwd(), "reports"), { recursive: true });
  writeFileSync(join(process.cwd(), "reports", "seo-opportunities.md"), md, "utf8");
  writeFileSync(join(process.cwd(), "reports", "seo-opportunities.json"), JSON.stringify({ rows: classified }, null, 2), "utf8");
  console.log(md.split("\n").slice(0, 60).join("\n"));
  console.log("\nYazıldı: reports/seo-opportunities.md");
}

main();
