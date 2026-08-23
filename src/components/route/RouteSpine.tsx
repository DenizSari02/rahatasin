function TruckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor" aria-hidden="true">
      <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h9A1.5 1.5 0 0 1 15 7.5V9h2.2c.5 0 1 .24 1.28.64l1.9 2.7c.17.24.27.53.27.83V16a1.5 1.5 0 0 1-1.5 1.5h-.6a2.25 2.25 0 0 1-4.4 0h-4.2a2.25 2.25 0 0 1-4.4 0H4.5A1.5 1.5 0 0 1 3 16zM6.75 17.1a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2m9.6 0a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2M15 10.5V12h4.05l-1.22-1.73A.5.5 0 0 0 17.42 10z" />
    </svg>
  );
}

export function RouteSpine({
  from,
  to,
  tone = "dark",
}: {
  from: string;
  to: string;
  tone?: "dark" | "light";
}) {
  const label = tone === "light" ? "text-white" : "text-navy";
  const truck = tone === "light" ? "text-white" : "text-navy";

  return (
    <div className="route-spine" aria-label={`${from} – ${to} nakliyat güzergahı`}>
      <p className={`truncate text-right text-sm font-semibold uppercase tracking-[0.14em] sm:text-base ${label}`}>
        {from}
      </p>
      <div className="route-spine-track">
        <span className="route-spine-dot" />
        <span className="route-spine-bar">
          <span className="route-spine-line" />
          <span className={`route-spine-truck ${truck}`}>
            <TruckIcon />
          </span>
        </span>
        <span className="route-spine-dot" />
      </div>
      <p className={`truncate text-left text-sm font-semibold uppercase tracking-[0.14em] sm:text-base ${label}`}>
        {to}
      </p>
    </div>
  );
}
