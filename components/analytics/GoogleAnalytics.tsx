"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_MEASUREMENT_ID, trackEvent } from "@/lib/analytics";

export function GoogleAnalytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const pagePath = window.location.pathname;

      if (/wa\.me|whatsapp\.com/i.test(href)) {
        trackEvent("whatsapp_click", { link_url: href, page_path: pagePath });
        trackEvent("generate_lead", { method: "whatsapp", page_path: pagePath });
      } else if (href.startsWith("tel:")) {
        trackEvent("phone_click", { link_url: href, page_path: pagePath });
        trackEvent("generate_lead", { method: "phone", page_path: pagePath });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", { link_url: href, page_path: pagePath });
      } else if (href === "/book-a-call" || href.startsWith("/book-a-call?")) {
        trackEvent("book_call_click", { link_url: href, page_path: pagePath });
      } else if (
        href.startsWith("/pr-readiness-review") ||
        href.startsWith("/citizenship-readiness-review")
      ) {
        trackEvent("readiness_cta_click", { link_url: href, page_path: pagePath });
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
