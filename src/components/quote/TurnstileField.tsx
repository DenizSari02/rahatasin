"use client";

import { publicEnv } from "@/lib/env";
import Script from "next/script";
import { useEffect, useRef } from "react";

type Props = {
  onToken: (token: string) => void;
};

type TurnstileApi = {
  render: (
    element: HTMLElement,
    options: {
      sitekey: string;
      appearance?: string;
      size?: string;
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
  reset?: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export function TurnstileField({ onToken }: Props) {
  const siteKey = publicEnv.turnstileSiteKey;
  const hostRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const tokenCb = useRef(onToken);
  tokenCb.current = onToken;

  useEffect(() => {
    if (!siteKey || !hostRef.current || widgetId.current) return;

    function render() {
      if (!siteKey || !hostRef.current || !window.turnstile || widgetId.current) return;
      widgetId.current = window.turnstile.render(hostRef.current, {
        sitekey: siteKey,
        appearance: "interaction-only",
        size: "flexible",
        callback: (token) => tokenCb.current(token),
        "expired-callback": () => tokenCb.current(""),
        "error-callback": () => tokenCb.current(""),
      });
    }

    if (window.turnstile) render();
    const timer = window.setInterval(() => {
      if (window.turnstile) {
        render();
        window.clearInterval(timer);
      }
    }, 300);
    return () => window.clearInterval(timer);
  }, [siteKey]);

  if (!siteKey) return null;

  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      <div ref={hostRef} className="min-h-0" />
    </>
  );
}

export function hasTurnstileSiteKey(): boolean {
  return Boolean(publicEnv.turnstileSiteKey);
}
