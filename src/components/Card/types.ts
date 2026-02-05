import { HTMLAttributes, ReactNode } from 'react';

/**
 * Card variant types for different visual styles
 */
export type CardVariant = 'elevated' | 'outlined' | 'filled';

/**
 * Props for the Card component
 * Extends native div attributes for full HTML div support
 */
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Visual variant of the card
   * @default 'elevated'
   */
  variant?: CardVariant;
  
  /**
   * Whether the card should be interactive (hoverable)
   * Adds hover effects and cursor pointer
   * @default false
   */
  interactive?: boolean;
  
  /**
   * Padding size inside the card
   * @default 'medium'
   */
  padding?: 'none' | 'small' | 'medium' | 'large';
  
  /**
   * Card content
   */
  children: ReactNode;
}

/**
 * Props for CardHeader subcomponent
 */
export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Header content
   */
  children: ReactNode;
}

/**
 * Props for CardBody subcomponent
 */
export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Body content
   */
  children: ReactNode;
}

/**
 * Props for CardFooter subcomponent
 */
export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Footer content
   */
  children: ReactNode;
}
