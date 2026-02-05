import { forwardRef } from 'react';
import { CardProps, CardHeaderProps, CardBodyProps, CardFooterProps } from './types';
import './Card.css';

/**
 * Card component - A flexible container for grouping related content
 * 
 * @example
 * ```tsx
 * <Card variant="elevated" interactive>
 *   <Card.Header>
 *     <h3>Card Title</h3>
 *   </Card.Header>
 *   <Card.Body>
 *     <p>Card content goes here</p>
 *   </Card.Body>
 *   <Card.Footer>
 *     <Button>Action</Button>
 *   </Card.Footer>
 * </Card>
 * ```
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'elevated',
      interactive = false,
      padding = 'medium',
      className = '',
      children,
      ...rest
    },
    ref
  ) => {
    const classNames = [
      'atlas-card',
      `atlas-card--${variant}`,
      `atlas-card--padding-${padding}`,
      interactive ? 'atlas-card--interactive' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div ref={ref} className={classNames} {...rest}>
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

/**
 * CardHeader - Header section of a card
 * Typically contains title and optional actions
 */
export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className = '', children, ...rest }, ref) => {
    const classNames = ['atlas-card__header', className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classNames} {...rest}>
        {children}
      </div>
    );
  }
);

CardHeader.displayName = 'CardHeader';

/**
 * CardBody - Main content area of a card
 */
export const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className = '', children, ...rest }, ref) => {
    const classNames = ['atlas-card__body', className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classNames} {...rest}>
        {children}
      </div>
    );
  }
);

CardBody.displayName = 'CardBody';

/**
 * CardFooter - Footer section of a card
 * Typically contains actions or additional information
 */
export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className = '', children, ...rest }, ref) => {
    const classNames = ['atlas-card__footer', className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classNames} {...rest}>
        {children}
      </div>
    );
  }
);

CardFooter.displayName = 'CardFooter';

// Attach subcomponents to main Card component for compound component pattern
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
