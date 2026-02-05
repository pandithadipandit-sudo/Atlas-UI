import { useState, useCallback } from 'react';

/**
 * Return type for useToggle hook
 */
export interface UseToggleReturn {
  /**
   * Current toggle state
   */
  value: boolean;
  
  /**
   * Function to set toggle to true
   */
  setTrue: () => void;
  
  /**
   * Function to set toggle to false
   */
  setFalse: () => void;
  
  /**
   * Function to toggle between true and false
   */
  toggle: () => void;
  
  /**
   * Function to set toggle to a specific value
   */
  setValue: (value: boolean) => void;
}

/**
 * A hook for managing boolean state with convenient toggle functions
 * 
 * @param initialValue - Initial boolean value (default: false)
 * @returns Object containing value and helper functions
 * 
 * @example
 * ```tsx
 * const { value, toggle, setTrue, setFalse } = useToggle(false);
 * 
 * return (
 *   <div>
 *     <p>Value: {value ? 'On' : 'Off'}</p>
 *     <button onClick={toggle}>Toggle</button>
 *     <button onClick={setTrue}>Turn On</button>
 *     <button onClick={setFalse}>Turn Off</button>
 *   </div>
 * );
 * ```
 */
export function useToggle(initialValue = false): UseToggleReturn {
  const [value, setValue] = useState<boolean>(initialValue);

  // Memoized functions to avoid unnecessary re-renders
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  const toggle = useCallback(() => setValue((prev) => !prev), []);

  return {
    value,
    setTrue,
    setFalse,
    toggle,
    setValue,
  };
}
