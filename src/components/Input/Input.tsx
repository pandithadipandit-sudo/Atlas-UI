import { forwardRef, useId } from 'react';
import { InputProps } from './types';
import './Input.css';

/**
 * Input component - A versatile, accessible form input with labels, validation states, and icons
 * 
 * @example
 * ```tsx
 * <Input
 *   label="Email"
 *   type="email"
 *   placeholder="Enter your email"
 *   required
 * />
 * ```
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = 'medium',
      variant: variantProp,
      label,
      helperText,
      error,
      fullWidth = false,
      leftElement,
      rightElement,
      required = false,
      disabled,
      className = '',
      id: idProp,
      'aria-describedby': ariaDescribedBy,
      ...rest
    },
    ref
  ) => {
    // Generate unique IDs for accessibility
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const helperTextId = `${id}-helper-text`;
    const errorId = `${id}-error`;

    // Determine variant based on error prop
    const variant = error ? 'error' : variantProp ?? 'default';

    // Construct wrapper class names
    const wrapperClassNames = [
      'atlas-input-wrapper',
      fullWidth ? 'atlas-input-wrapper--full-width' : '',
    ]
      .filter(Boolean)
      .join(' ');

    // Construct container class names
    const containerClassNames = [
      'atlas-input-container',
      `atlas-input-container--${size}`,
      `atlas-input-container--${variant}`,
      disabled ? 'atlas-input-container--disabled' : '',
      leftElement ? 'atlas-input-container--has-left' : '',
      rightElement ? 'atlas-input-container--has-right' : '',
    ]
      .filter(Boolean)
      .join(' ');

    // Construct input class names
    const inputClassNames = [
      'atlas-input',
      `atlas-input--${size}`,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    // Build aria-describedby for accessibility
    const describedBy = [
      error ? errorId : helperText ? helperTextId : null,
      ariaDescribedBy,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={wrapperClassNames}>
        {label && (
          <label htmlFor={id} className="atlas-input-label">
            {label}
            {required && (
              <span className="atlas-input-label__required" aria-label="required">
                {' '}*
              </span>
            )}
          </label>
        )}
        
        <div className={containerClassNames}>
          {leftElement && (
            <div className="atlas-input__element atlas-input__element--left">
              {leftElement}
            </div>
          )}
          
          <input
            ref={ref}
            id={id}
            className={inputClassNames}
            disabled={disabled}
            aria-invalid={variant === 'error'}
            aria-describedby={describedBy || undefined}
            aria-required={required}
            {...rest}
          />
          
          {rightElement && (
            <div className="atlas-input__element atlas-input__element--right">
              {rightElement}
            </div>
          )}
        </div>
        
        {error && (
          <p id={errorId} className="atlas-input-message atlas-input-message--error">
            {error}
          </p>
        )}
        
        {!error && helperText && (
          <p id={helperTextId} className="atlas-input-message atlas-input-message--helper">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
