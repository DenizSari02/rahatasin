import type { FaqItem } from "@/lib/content";

export function FaqList({ items, className = "" }: { items: FaqItem[]; className?: string }) {
  return (
    <div className={`divide-y divide-navy/10 rounded-xl border border-navy/10 bg-white ${className}`}>
      {items.map((item) => (
        <details key={item.question} className="faq-item group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy">
            <span>{item.question}</span>
            <span className="faq-chevron text-accent" aria-hidden="true">
              ⌄
            </span>
          </summary>
          <div className="faq-panel">
            <div className="faq-panel-inner">
              <p className="mt-2 text-sm leading-6 text-muted">{item.answer}</p>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
