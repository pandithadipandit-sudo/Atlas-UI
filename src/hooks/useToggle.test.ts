import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useToggle } from './useToggle';

describe('useToggle', () => {
  describe('Initial State', () => {
    it('defaults to false when no initial value provided', () => {
      const { result } = renderHook(() => useToggle());
      expect(result.current.value).toBe(false);
    });

    it('uses provided initial value of true', () => {
      const { result } = renderHook(() => useToggle(true));
      expect(result.current.value).toBe(true);
    });

    it('uses provided initial value of false', () => {
      const { result } = renderHook(() => useToggle(false));
      expect(result.current.value).toBe(false);
    });
  });

  describe('setTrue', () => {
    it('sets value to true', () => {
      const { result } = renderHook(() => useToggle(false));
      
      act(() => {
        result.current.setTrue();
      });
      
      expect(result.current.value).toBe(true);
    });

    it('keeps value as true when already true', () => {
      const { result } = renderHook(() => useToggle(true));
      
      act(() => {
        result.current.setTrue();
      });
      
      expect(result.current.value).toBe(true);
    });

    it('maintains referential equality between renders', () => {
      const { result, rerender } = renderHook(() => useToggle());
      
      const firstSetTrue = result.current.setTrue;
      
      rerender();
      
      expect(result.current.setTrue).toBe(firstSetTrue);
    });
  });

  describe('setFalse', () => {
    it('sets value to false', () => {
      const { result } = renderHook(() => useToggle(true));
      
      act(() => {
        result.current.setFalse();
      });
      
      expect(result.current.value).toBe(false);
    });

    it('keeps value as false when already false', () => {
      const { result } = renderHook(() => useToggle(false));
      
      act(() => {
        result.current.setFalse();
      });
      
      expect(result.current.value).toBe(false);
    });

    it('maintains referential equality between renders', () => {
      const { result, rerender } = renderHook(() => useToggle());
      
      const firstSetFalse = result.current.setFalse;
      
      rerender();
      
      expect(result.current.setFalse).toBe(firstSetFalse);
    });
  });

  describe('toggle', () => {
    it('toggles from false to true', () => {
      const { result } = renderHook(() => useToggle(false));
      
      act(() => {
        result.current.toggle();
      });
      
      expect(result.current.value).toBe(true);
    });

    it('toggles from true to false', () => {
      const { result } = renderHook(() => useToggle(true));
      
      act(() => {
        result.current.toggle();
      });
      
      expect(result.current.value).toBe(false);
    });

    it('toggles multiple times correctly', () => {
      const { result } = renderHook(() => useToggle(false));
      
      act(() => {
        result.current.toggle();
      });
      expect(result.current.value).toBe(true);
      
      act(() => {
        result.current.toggle();
      });
      expect(result.current.value).toBe(false);
      
      act(() => {
        result.current.toggle();
      });
      expect(result.current.value).toBe(true);
    });

    it('maintains referential equality between renders', () => {
      const { result, rerender } = renderHook(() => useToggle());
      
      const firstToggle = result.current.toggle;
      
      rerender();
      
      expect(result.current.toggle).toBe(firstToggle);
    });
  });

  describe('setValue', () => {
    it('sets value to true', () => {
      const { result } = renderHook(() => useToggle(false));
      
      act(() => {
        result.current.setValue(true);
      });
      
      expect(result.current.value).toBe(true);
    });

    it('sets value to false', () => {
      const { result } = renderHook(() => useToggle(true));
      
      act(() => {
        result.current.setValue(false);
      });
      
      expect(result.current.value).toBe(false);
    });

    it('can set value multiple times', () => {
      const { result } = renderHook(() => useToggle());
      
      act(() => {
        result.current.setValue(true);
      });
      expect(result.current.value).toBe(true);
      
      act(() => {
        result.current.setValue(false);
      });
      expect(result.current.value).toBe(false);
      
      act(() => {
        result.current.setValue(true);
      });
      expect(result.current.value).toBe(true);
    });
  });

  describe('Return Object', () => {
    it('returns all expected properties', () => {
      const { result } = renderHook(() => useToggle());
      
      expect(result.current).toHaveProperty('value');
      expect(result.current).toHaveProperty('setTrue');
      expect(result.current).toHaveProperty('setFalse');
      expect(result.current).toHaveProperty('toggle');
      expect(result.current).toHaveProperty('setValue');
    });

    it('has functions that are callable', () => {
      const { result } = renderHook(() => useToggle());
      
      expect(typeof result.current.setTrue).toBe('function');
      expect(typeof result.current.setFalse).toBe('function');
      expect(typeof result.current.toggle).toBe('function');
      expect(typeof result.current.setValue).toBe('function');
    });
  });

  describe('Complex Scenarios', () => {
    it('can be used with multiple instances independently', () => {
      const { result: result1 } = renderHook(() => useToggle(false));
      const { result: result2 } = renderHook(() => useToggle(true));
      
      expect(result1.current.value).toBe(false);
      expect(result2.current.value).toBe(true);
      
      act(() => {
        result1.current.setTrue();
      });
      
      expect(result1.current.value).toBe(true);
      expect(result2.current.value).toBe(true);
      
      act(() => {
        result2.current.setFalse();
      });
      
      expect(result1.current.value).toBe(true);
      expect(result2.current.value).toBe(false);
    });
  });
});
