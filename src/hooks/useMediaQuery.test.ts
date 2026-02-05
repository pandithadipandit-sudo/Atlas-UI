import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useMediaQuery, BREAKPOINTS } from './useMediaQuery';

// Mock matchMedia
const createMatchMediaMock = (matches: boolean) => {
  const listeners: Array<(event: MediaQueryListEvent) => void> = [];
  
  return {
    matches,
    media: '',
    onchange: null,
    addListener: vi.fn((listener: (event: MediaQueryListEvent) => void) => {
      listeners.push(listener);
    }),
    removeListener: vi.fn((listener: (event: MediaQueryListEvent) => void) => {
      const index = listeners.indexOf(listener);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }),
    addEventListener: vi.fn((event: string, listener: (event: MediaQueryListEvent) => void) => {
      if (event === 'change') {
        listeners.push(listener);
      }
    }),
    removeEventListener: vi.fn((event: string, listener: (event: MediaQueryListEvent) => void) => {
      if (event === 'change') {
        const index = listeners.indexOf(listener);
        if (index > -1) {
          listeners.splice(index, 1);
        }
      }
    }),
    dispatchEvent: vi.fn(),
    // Helper to trigger change events
    triggerChange: (newMatches: boolean) => {
      listeners.forEach(listener => {
        listener({ matches: newMatches, media: '' } as MediaQueryListEvent);
      });
    },
    listeners,
  };
};

describe('useMediaQuery', () => {
  let matchMediaMock: ReturnType<typeof createMatchMediaMock>;

  beforeEach(() => {
    matchMediaMock = createMatchMediaMock(false);
    window.matchMedia = vi.fn(() => matchMediaMock as unknown as MediaQueryList);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('Initial State', () => {
    it('returns false when media query does not match', () => {
      matchMediaMock = createMatchMediaMock(false);
      window.matchMedia = vi.fn(() => matchMediaMock as unknown as MediaQueryList);

      const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'));
      expect(result.current).toBe(false);
    });

    it('returns true when media query matches', () => {
      matchMediaMock = createMatchMediaMock(true);
      window.matchMedia = vi.fn(() => matchMediaMock as unknown as MediaQueryList);

      const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'));
      expect(result.current).toBe(true);
    });

    it('calls window.matchMedia with correct query', () => {
      const query = '(min-width: 1024px)';
      renderHook(() => useMediaQuery(query));
      expect(window.matchMedia).toHaveBeenCalledWith(query);
    });
  });

  describe('Predefined Breakpoints', () => {
    it('works with mobile breakpoint', () => {
      const { result } = renderHook(() => useMediaQuery('mobile'));
      expect(window.matchMedia).toHaveBeenCalledWith(BREAKPOINTS.mobile);
      expect(result.current).toBe(false);
    });

    it('works with tablet breakpoint', () => {
      const { result } = renderHook(() => useMediaQuery('tablet'));
      expect(window.matchMedia).toHaveBeenCalledWith(BREAKPOINTS.tablet);
      expect(result.current).toBe(false);
    });

    it('works with desktop breakpoint', () => {
      const { result } = renderHook(() => useMediaQuery('desktop'));
      expect(window.matchMedia).toHaveBeenCalledWith(BREAKPOINTS.desktop);
      expect(result.current).toBe(false);
    });

    it('works with xs breakpoint', () => {
      const { result } = renderHook(() => useMediaQuery('xs'));
      expect(window.matchMedia).toHaveBeenCalledWith(BREAKPOINTS.xs);
      expect(result.current).toBe(false);
    });

    it('works with darkMode breakpoint', () => {
      const { result } = renderHook(() => useMediaQuery('darkMode'));
      expect(window.matchMedia).toHaveBeenCalledWith(BREAKPOINTS.darkMode);
      expect(result.current).toBe(false);
    });

    it('works with reducedMotion breakpoint', () => {
      const { result } = renderHook(() => useMediaQuery('reducedMotion'));
      expect(window.matchMedia).toHaveBeenCalledWith(BREAKPOINTS.reducedMotion);
      expect(result.current).toBe(false);
    });

    it('works with portrait orientation', () => {
      const { result } = renderHook(() => useMediaQuery('portrait'));
      expect(window.matchMedia).toHaveBeenCalledWith(BREAKPOINTS.portrait);
      expect(result.current).toBe(false);
    });

    it('works with touch device detection', () => {
      const { result } = renderHook(() => useMediaQuery('touch'));
      expect(window.matchMedia).toHaveBeenCalledWith(BREAKPOINTS.touch);
      expect(result.current).toBe(false);
    });
  });

  describe('Dynamic Updates', () => {
    it('updates when media query match changes', async () => {
      matchMediaMock = createMatchMediaMock(false);
      window.matchMedia = vi.fn(() => matchMediaMock as unknown as MediaQueryList);

      const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'));
      
      expect(result.current).toBe(false);
      
      // Trigger media query change
      matchMediaMock.triggerChange(true);
      
      await waitFor(() => {
        expect(result.current).toBe(true);
      });
    });

    it('updates from true to false', async () => {
      matchMediaMock = createMatchMediaMock(true);
      window.matchMedia = vi.fn(() => matchMediaMock as unknown as MediaQueryList);

      const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'));
      
      expect(result.current).toBe(true);
      
      matchMediaMock.triggerChange(false);
      
      await waitFor(() => {
        expect(result.current).toBe(false);
      });
    });

    it('handles multiple updates', async () => {
      matchMediaMock = createMatchMediaMock(false);
      window.matchMedia = vi.fn(() => matchMediaMock as unknown as MediaQueryList);

      const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'));
      
      expect(result.current).toBe(false);
      
      matchMediaMock.triggerChange(true);
      await waitFor(() => expect(result.current).toBe(true));
      
      matchMediaMock.triggerChange(false);
      await waitFor(() => expect(result.current).toBe(false));
      
      matchMediaMock.triggerChange(true);
      await waitFor(() => expect(result.current).toBe(true));
    });
  });

  describe('Event Listener Management', () => {
    it('adds event listener on mount', () => {
      renderHook(() => useMediaQuery('(min-width: 768px)'));
      expect(matchMediaMock.addEventListener).toHaveBeenCalledWith('change', expect.any(Function));
    });

    it('removes event listener on unmount', () => {
      const { unmount } = renderHook(() => useMediaQuery('(min-width: 768px)'));
      
      const addedListener = matchMediaMock.addEventListener.mock.calls[0]?.[1];
      
      unmount();
      
      expect(matchMediaMock.removeEventListener).toHaveBeenCalledWith('change', addedListener);
    });

    it('updates listener when query changes', () => {
      const { rerender } = renderHook(
        ({ query }) => useMediaQuery(query),
        { initialProps: { query: '(min-width: 768px)' } }
      );
      
      expect(matchMediaMock.addEventListener).toHaveBeenCalledTimes(1);
      
      // Change the query
      rerender({ query: '(min-width: 1024px)' });
      
      // Should remove old listener and add new one
      expect(matchMediaMock.removeEventListener).toHaveBeenCalled();
      expect(matchMediaMock.addEventListener).toHaveBeenCalledTimes(2);
    });
  });

  describe('Fallback for Older Browsers', () => {
    it('uses addListener if addEventListener is not available', () => {
      const legacyMock = {
        ...matchMediaMock,
        addEventListener: undefined,
      };
      window.matchMedia = vi.fn(() => legacyMock as unknown as MediaQueryList);

      renderHook(() => useMediaQuery('(min-width: 768px)'));
      
      expect(legacyMock.addListener).toHaveBeenCalled();
    });

    it('uses removeListener if removeEventListener is not available', () => {
      const legacyMock = {
        ...matchMediaMock,
        addEventListener: undefined,
        removeEventListener: undefined,
      };
      window.matchMedia = vi.fn(() => legacyMock as unknown as MediaQueryList);

      const { unmount } = renderHook(() => useMediaQuery('(min-width: 768px)'));
      
      unmount();
      
      expect(legacyMock.removeListener).toHaveBeenCalled();
    });
  });

  describe('Custom Queries', () => {
    it('works with custom media query string', () => {
      const customQuery = '(max-width: 500px) and (orientation: landscape)';
      renderHook(() => useMediaQuery(customQuery));
      expect(window.matchMedia).toHaveBeenCalledWith(customQuery);
    });

    it('works with print media query', () => {
      const printQuery = 'print';
      renderHook(() => useMediaQuery(printQuery));
      expect(window.matchMedia).toHaveBeenCalledWith(printQuery);
    });
  });

  describe('Multiple Instances', () => {
    it('can track multiple different queries independently', async () => {
      const mock1 = createMatchMediaMock(true);
      const mock2 = createMatchMediaMock(false);
      
      window.matchMedia = vi.fn((query: string) => {
        if (query === '(min-width: 768px)') {
          return mock1 as unknown as MediaQueryList;
        }
        return mock2 as unknown as MediaQueryList;
      });

      const { result: result1 } = renderHook(() => useMediaQuery('(min-width: 768px)'));
      const { result: result2 } = renderHook(() => useMediaQuery('(min-width: 1024px)'));
      
      expect(result1.current).toBe(true);
      expect(result2.current).toBe(false);
    });
  });
});
