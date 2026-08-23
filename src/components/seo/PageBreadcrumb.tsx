import Link from "next/link";
import type { BreadcrumbItem } from "@/lib/breadcrumbs";

export function PageBreadcrumb({
  items,
  tone = "light",
}: {
  items: BreadcrumbItem[];
  tone?: "light" | "dark";
}) {
  const muted = tone === "light" ? "text-white/70" : "text-muted";
  const current = tone === "light" ? "text-white" : "text-navy";
  const hover = tone === "light" ? "hover:text-white" : "hover:text-navy";

  return (
    <nav aria-label="Breadcrumb" className={`mb-8 text-[11px] tracking-[0.04em] ${muted} opacity-80`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.path}-${item.name}`} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {last ? (
                <span className={current}>{item.name}</span>
              ) : (
                <Link href={item.path} className={hover}>
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
