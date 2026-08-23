"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function RouteViewTracker({
  origin,
  destination,
  routeSlug,
}: {
  origin: string;
  destination: string;
  routeSlug: string;
}) {
  useEffect(() => {
    trackEvent("route_page_view", { origin, destination, routeSlug });
  }, [origin, destination, routeSlug]);

  return null;
}
