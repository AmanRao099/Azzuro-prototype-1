"use client";

import Script from "next/script";
import { useEffect } from "react";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/**
 * Pushes an event for anything marked with data-event (searches, questions, rooms, WhatsApp taps).
 * Tag Manager loads only when an ID is set, and only after the page has finished loading.
 */
export function Analytics() {
  useEffect(() => {
    if (!GTM_ID) return;
    const w = window as unknown as { dataLayer?: unknown[] };
    const push = (e: Event) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-event]");
      if (!el || (e.type === "click" && el.tagName === "FORM")) return;
      const source = (e as SubmitEvent).submitter ?? el;
      (w.dataLayer ??= []).push({ event: el.dataset.event, lp_source: source.dataset.from });
    };
    document.addEventListener("click", push);
    document.addEventListener("submit", push);
    return () => {
      document.removeEventListener("click", push);
      document.removeEventListener("submit", push);
    };
  }, []);

  if (!GTM_ID) return null;
  return (
    <Script id="gtm" strategy="lazyOnload">
      {`(function(w,d,i){w.dataLayer=w.dataLayer||[];w.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+i;d.head.appendChild(s)})(window,document,${JSON.stringify(GTM_ID)})`}
    </Script>
  );
}
