// AI Generated: Claude - 2026-11-29
import { vi } from "vitest";

/** Minimal in-memory localStorage for the test environment. */
export class LocalStorageMock {
  store: Record<string, string> = {};
  getItem(key: string) {
    return this.store[key] ?? null;
  }
  setItem(key: string, value: string) {
    this.store[key] = value;
  }
  removeItem(key: string) {
    delete this.store[key];
  }
  clear() {
    this.store = {};
  }
}

/**
 * Install a fresh LocalStorageMock as `globalThis.localStorage`.
 * jsdom's Window.localStorage is getter-only under Vitest 5, so it must be
 * stubbed rather than assigned.
 */
export function stubLocalStorage(): LocalStorageMock {
  const storage = new LocalStorageMock();
  vi.stubGlobal("localStorage", storage);
  return storage;
}
