/**
 * Performance optimization utilities
 * Handles passive event listeners and performance monitoring
 */

// Add passive event listeners to improve scroll performance
export const addPassiveEventListeners = () => {
  // Override addEventListener to make certain events passive by default
  const supportsPassive = (() => {
    let supportsPassive = false;
    try {
      const opts = Object.defineProperty({}, 'passive', {
        get() {
          supportsPassive = true;
          return true;
        },
      });
      window.addEventListener('testPassive', () => {}, opts);
      window.removeEventListener('testPassive', () => {}, opts);
    } catch (e) {
      // Passive not supported
    }
    return supportsPassive;
  })();

  if (supportsPassive) {
    // List of events that should be passive
    const passiveEvents = ['touchstart', 'touchmove', 'wheel', 'mousewheel'];

    // Store original addEventListener
    const originalAddEventListener = EventTarget.prototype.addEventListener;

    // Override addEventListener
    EventTarget.prototype.addEventListener = function (
      type: string,
      listener: EventListenerOrEventListenerObject,
      options?: boolean | AddEventListenerOptions,
    ) {
      // Make certain events passive by default
      if (passiveEvents.includes(type) && typeof options !== 'object') {
        options = { passive: true };
      } else if (
        passiveEvents.includes(type) &&
        typeof options === 'object' &&
        options.passive === undefined
      ) {
        options.passive = true;
      }

      return originalAddEventListener.call(this, type, listener, options);
    };
  }
};

// Performance monitoring utilities
export const performanceUtils = {
  // Debounce function for performance-critical operations
  debounce: <T extends (...args: any[]) => void>(
    func: T,
    wait: number,
    immediate = false,
  ): T => {
    let timeout: NodeJS.Timeout | null;
    return ((...args: any[]) => {
      const later = () => {
        timeout = null;
        if (!immediate) func.apply(undefined, args);
      };
      const callNow = immediate && !timeout;
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func.apply(undefined, args);
    }) as T;
  },

  // Throttle function for scroll/resize events
  throttle: <T extends (...args: any[]) => void>(func: T, limit: number): T => {
    let inThrottle: boolean;
    return ((...args: any[]) => {
      if (!inThrottle) {
        func.apply(undefined, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    }) as T;
  },

  // Request animation frame with fallback
  raf: (callback: FrameRequestCallback): number => {
    return window.requestAnimationFrame
      ? window.requestAnimationFrame(callback)
      : (window.setTimeout(callback, 16) as any);
  },

  // Cancel animation frame with fallback
  cancelRaf: (id: number): void => {
    if (window.cancelAnimationFrame) {
      window.cancelAnimationFrame(id);
    } else {
      window.clearTimeout(id);
    }
  },

  // Measure performance of operations
  measurePerformance: (name: string, operation: () => void): void => {
    if (performance && performance.mark && performance.measure) {
      const startMark = `${name}-start`;
      const endMark = `${name}-end`;

      performance.mark(startMark);
      operation();
      performance.mark(endMark);
      performance.measure(name, startMark, endMark);

      // Clean up marks
      performance.clearMarks(startMark);
      performance.clearMarks(endMark);
      performance.clearMeasures(name);
    } else {
      operation();
    }
  },

  // Batch DOM reads and writes
  batchDOMUpdates: (reads: (() => void)[], writes: (() => void)[]): void => {
    // Perform all reads first
    reads.forEach(read => read());

    // Then batch all writes in next frame
    performanceUtils.raf(() => {
      writes.forEach(write => write());
    });
  },
};

// Initialize passive event listeners on module load
if (typeof window !== 'undefined') {
  addPassiveEventListeners();
}
