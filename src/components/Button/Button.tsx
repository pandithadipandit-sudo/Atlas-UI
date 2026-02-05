import { forwardRef } from 'react';
import { ButtonProps } from './types';
import './Button.css';

/**
 * Button component - A versatile, accessible button with multiple variants and sizes
 * 
 * @example
 * ```tsx
 * <Button variant="primary" size="medium" onClick={handleClick}>
 *   Click me
 * </Button>
 * ```
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'medium',
      fullWidth = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      className = '',
      children,
      type = 'button',
      ...rest
    },
    ref
  ) => {
    // Construct class names based on props
    const classNames = [
      'atlas-button',
      `atlas-button--${variant}`,
      `atlas-button--${size}`,
      fullWidth ? 'atlas-button--full-width' : '',
      isLoading ? 'atlas-button--loading' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    // Button is disabled when explicitly disabled or loading
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        type={type}
        className={classNames}
        disabled={isDisabled}
        aria-busy={isLoading}
        aria-disabled={isDisabled}
        {...rest}
      >
        {isLoading && (
          <span className="atlas-button__spinner" aria-label="Loading">
            <svg
              className="atlas-button__spinner-icon"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                className="atlas-button__spinner-circle"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
            </svg>
          </span>
        )}
        {!isLoading && leftIcon && (
          <span className="atlas-button__icon atlas-button__icon--left">
            {leftIcon}
          </span>
        )}
        <span className="atlas-button__text">{children}</span>
        {!isLoading && rightIcon && (
          <span className="atlas-button__icon atlas-button__icon--right">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
