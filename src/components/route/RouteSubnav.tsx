"use client";

const links = [
  { href: "#kapsam", label: "Rota" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#fiyatlar", label: "Fiyatlandırma" },
  { href: "#sss", label: "SSS" },
  { href: "#teklif-form", label: "Teklif Al" },
];

export function RouteSubnav() {
  return (
    <nav className="sticky top-[4.5rem] z-40 border-b border-navy/10 bg-[color:var(--background)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
        {links.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/55 transition-colors hover:text-navy"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}