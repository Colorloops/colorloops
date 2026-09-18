import '@testing-library/jest-dom/vitest'

class MockIntersectionObserver {
  readonly root = null
  readonly rootMargin = '0px'
  readonly thresholds = []

  constructor(_: IntersectionObserverCallback, __?: IntersectionObserverInit) {}

  disconnect() {}
  observe() {}
  takeRecords(): IntersectionObserverEntry[] {
    return []
  }
  unobserve() {}
}

globalThis.IntersectionObserver = MockIntersectionObserver as unknown as typeof IntersectionObserver
