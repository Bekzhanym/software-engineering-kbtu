import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';

// Node 25+ ships its own global localStorage that shadows jsdom's one and is
// undefined in tests — point it back at the jsdom implementation.
const jsdomWindow = (globalThis as { jsdom?: { window: Window } }).jsdom?.window;
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: jsdomWindow?.localStorage ?? window.localStorage,
});

if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
});

afterEach(() => cleanup());
