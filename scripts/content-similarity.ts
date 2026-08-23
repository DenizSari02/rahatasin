import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { analyzeContentSimilarity, criticalIndexablePairs } from "@/lib/content-similarity";

function main() {
  const pairs = analyzeContentSimilarity();
  const critical = criticalIndexablePairs(pairs);
  const byBand = {
    CRITICAL: pairs.filter((item) => item.band === "CRITICAL"),
    HIGH: pairs.filter((item) => item.band === "HIGH"),
    MEDIUM: pairs.filter((item) => item.band === "MEDIUM"),
    LOW: pairs.filter((item) => item.band === "LOW"),
  };

  const md = [
    "# Content similarity",
    "",
    `Oluşturulma: ${new Date().toISOString()}`,
    "",
    "Jaccard, şehir adları ve “nakliyat/nakliye/izmir” çıkarıldıktan sonra ölçülür.",
    "CRITICAL sayfalar otomatik kelime eklenerek değiştirilmez; noindex değerlendirmesi için raporlanır.",
    "",
    "## Özet",
    "",
    `- CRITICAL: **${byBand.CRITICAL.length}** (indexable çift: ${critical.length})`,
    `- HIGH: **${byBand.HIGH.length}**`,
    `- MEDIUM: **${byBand.MEDIUM.length}**`,
    `- LOW (rapor eşiği ≥ 0.62): **${byBand.LOW.length}**`,
    "",
    "## CRITICAL",
    "",
    ...(byBand.CRITICAL.length
      ? byBand.CRITICAL.map(
          (item) =>
            `- \`/${item.a}\` ↔ \`/${item.b}\` (${item.score}) indexable: ${item.indexableA}/${item.indexableB}`,
        )
      : ["- Yok"]),
    "",
    "## HIGH",
    "",
    ...(byBand.HIGH.length
      ? byBand.HIGH.slice(0, 40).map((item) => `- \`/${item.a}\` ↔ \`/${item.b}\` (${item.score})`)
      : ["- Yok"]),
    "",
    "## MEDIUM (ilk 30)",
    "",
    ...(byBand.MEDIUM.length
      ? byBand.MEDIUM.slice(0, 30).map((item) => `- \`/${item.a}\` ↔ \`/${item.b}\` (${item.score})`)
      : ["- Yok"]),
    "",
  ].join("\n");

  mkdirSync(join(process.cwd(), "reports"), { recursive: true });
  writeFileSync(join(process.cwd(), "reports", "content-similarity.md"), md, "utf8");
  writeFileSync(join(process.cwd(), "reports", "content-similarity.json"), JSON.stringify({ pairs }, null, 2), "utf8");
  console.log(md);
  console.log("\nYazıldı: reports/content-similarity.md");
}

main();
