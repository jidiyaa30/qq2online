export const GA_ID = "G-HGBN7XTS41";

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
}

export function trackEvent(action: string, params?: Record<string, string>) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, params);
  }
}

export function trackCTAClick(location: string) {
  trackEvent("cta_click", {
    event_category: "engagement",
    event_label: location,
    link_url: "https://share.qq2game.org/share/agent/AA0R99AX",
  });
}

export function trackExternalLink(url: string, location: string) {
  trackEvent("external_link_click", {
    event_category: "outbound",
    event_label: location,
    link_url: url,
  });
}

export function trackNavClick(page: string) {
  trackEvent("navigation_click", {
    event_category: "navigation",
    event_label: page,
  });
}
