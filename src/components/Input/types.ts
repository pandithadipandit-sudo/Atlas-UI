import { InputHTMLAttributes, ReactNode } from 'react';

/**
 * Input size options
 */
export type InputSize = 'small' | 'medium' | 'large';

/**
 * Input variant for different states
 */
export type InputVariant = 'default' | 'error' | 'success';

/**
 * Props for the Input component
 * Extends native input attributes for full HTML input support
 */
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * Size of the input
   * @default 'medium'
   */
  size?: InputSize;
  
  /**
   * Visual variant indicating state
   * @default 'default'
   */
  variant?: InputVariant;
  
  /**
   * Label text for the input
   */
  label?: string;
  
  /**
   * Helper text displayed below the input
   */
  helperText?: string;
  
  /**
   * Error message - automatically sets variant to 'error'
   */
  error?: string;
  
  /**
   * Whether the input should take full width of its container
   * @default false
   */
  fullWidth?: boolean;
  
  /**
   * Icon or element to display before the input
   */
  leftElement?: ReactNode;
  
  /**
   * Icon or element to display after the input
   */
  rightElement?: ReactNode;
  
  /**
   * Whether the label is required (shows asterisk)
   * @default false
   */
  required?: boolean;
}
