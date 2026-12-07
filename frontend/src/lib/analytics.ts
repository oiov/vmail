declare global {
  interface Window {
    umami?: {
      track: (eventName: string, data?: Record<string, string | number | boolean>) => void;
    };
  }
}

export function trackEvent(
  eventName: string,
  data?: Record<string, string | number | boolean>,
): void {
  try {
    window.umami?.track(eventName, data);
  } catch {
    // Never block UX if analytics is blocked or unavailable.
  }
}
