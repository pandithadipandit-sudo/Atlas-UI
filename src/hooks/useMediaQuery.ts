import { useState, useEffect } from 'react';

/**
 * Predefined media query breakpoints
 */
export const BREAKPOINTS = {
  xs: '(max-width: 640px)',
  sm: '(min-width: 641px) and (max-width: 768px)',
  md: '(min-width: 769px) and (max-width: 1024px)',
  lg: '(min-width: 1025px) and (max-width: 1280px)',
  xl: '(min-width: 1281px)',
  // Utility breakpoints
  mobile: '(max-width: 768px)',
  tablet: '(min-width: 769px) and (max-width: 1024px)',
  desktop: '(min-width: 1025px)',
  // Orientation
  portrait: '(orientation: portrait)',
  landscape: '(orientation: landscape)',
  // Features
  touch: '(hover: none) and (pointer: coarse)',
  mouse: '(hover: hover) and (pointer: fine)',
  // Accessibility
  reducedMotion: '(prefers-reduced-motion: reduce)',
  darkMode: '(prefers-color-scheme: dark)',
  lightMode: '(prefers-color-scheme: light)',
} as const;

/**
 * Type for predefined breakpoint keys
 */
export type BreakpointKey = keyof typeof BREAKPOINTS;

/**
 * A hook for detecting media query matches
 * 
 * @param query - Media query string or predefined breakpoint key
 * @returns Boolean indicating if the media query matches
 * 
 * @example
 * ```tsx
 * // Using predefined breakpoint
 * const isMobile = useMediaQuery('mobile');
 * 
 * // Using custom query
 * const isLargeScreen = useMediaQuery('(min-width: 1200px)');
 * 
 * // Using multiple queries
 * const isDarkMode = useMediaQuery('darkMode');
 * const prefersReducedMotion = useMediaQuery('reducedMotion');
 * 
 * return (
 *   <div>
 *     {isMobile ? <MobileNav /> : <DesktopNav />}
 *   </div>
 * );
 * ```
 */
export function useMediaQuery(query: BreakpointKey | string): boolean {
  // Get the actual query string (handle predefined breakpoints)
  const mediaQuery = query in BREAKPOINTS 
    ? BREAKPOINTS[query as BreakpointKey] 
    : query;

  // Initialize state with current match status
  // Using a function to avoid calling window on server-side
  const [matches, setMatches] = useState<boolean>(() => {
    // Server-side rendering guard
    if (typeof window === 'undefined') {
      return false;
    }
    
    return window.matchMedia(mediaQuery).matches;
  });

  useEffect(() => {
    // Server-side rendering guard
    if (typeof window === 'undefined') {
      return;
    }

    const mediaQueryList = window.matchMedia(mediaQuery);
    
    // Update state with current match status
    setMatches(mediaQueryList.matches);

    // Handler for media query changes
    const handleChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Use addEventListener for better compatibility
    // Older browsers might use addListener
    if (mediaQueryList.addEventListener) {
      mediaQueryList.addEventListener('change', handleChange);
    } else {
      // Fallback for older browsers
      mediaQueryList.addListener(handleChange);
    }

    // Cleanup
    return () => {
      if (mediaQueryList.removeEventListener) {
        mediaQueryList.removeEventListener('change', handleChange);
      } else {
        // Fallback for older browsers
        mediaQueryList.removeListener(handleChange);
      }
    };
  }, [mediaQuery]);

  return matches;
}
