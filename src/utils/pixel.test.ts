import test from 'node:test';
import assert from 'node:assert/strict';
import { trackContact, trackInitiateCheckout } from './pixel.js';

test('Meta Pixel helpers safely return false when fbq is unavailable', () => {
  const originalFbq = (globalThis as { fbq?: unknown }).fbq;
  delete (globalThis as { fbq?: unknown }).fbq;

  assert.equal(trackInitiateCheckout(), false);
  assert.equal(trackContact(), false);

  if (originalFbq !== undefined) {
    (globalThis as { fbq?: unknown }).fbq = originalFbq;
  }
});

test('Meta Pixel helpers call fbq with InitiateCheckout and Contact events', () => {
  const originalFbq = (globalThis as { fbq?: unknown }).fbq;
  const calls: Array<[string, string]> = [];

  (globalThis as { fbq?: (command: string, eventName: string) => void }).fbq = (
    command,
    eventName
  ) => {
    calls.push([command, eventName]);
  };

  assert.equal(trackInitiateCheckout(), true);
  assert.equal(trackContact(), true);
  assert.deepEqual(calls, [
    ['track', 'InitiateCheckout'],
    ['track', 'Contact'],
  ]);

  if (originalFbq !== undefined) {
    (globalThis as { fbq?: unknown }).fbq = originalFbq;
  } else {
    delete (globalThis as { fbq?: unknown }).fbq;
  }
});
