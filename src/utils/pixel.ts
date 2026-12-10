declare global {
  interface Window {
    fbq?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
  }
}

export type MetaPixelStandardEvent = 'InitiateCheckout' | 'Contact';

export function trackMetaPixelEvent(eventName: MetaPixelStandardEvent): boolean {
  if (typeof globalThis === 'undefined') return false;
  const fbqFn = (globalThis as { fbq?: unknown }).fbq;
  if (typeof fbqFn !== 'function') return false;

  (fbqFn as (command: string, eventName: string) => void)('track', eventName);
  return true;
}

export function trackInitiateCheckout(): boolean {
  return trackMetaPixelEvent('InitiateCheckout');
}

export function trackContact(): boolean {
  return trackMetaPixelEvent('Contact');
}
