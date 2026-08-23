"use client";

import { trackEvent, type AnalyticsEvent, type AnalyticsParams } from "@/lib/analytics";

type Props = {
  href: string;
  event: AnalyticsEvent;
  params?: AnalyticsParams;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
};

export function TrackedCta({ href, event, params, className, children, external }: Props) {
  const newTab = external || href.startsWith("https://wa.me");

  return (
    <a
      href={href}
      className={className}
      onClick={() => trackEvent(event, params)}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
