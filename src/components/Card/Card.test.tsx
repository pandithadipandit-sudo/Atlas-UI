import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Card, CardHeader, CardBody, CardFooter } from './Card';

describe('Card', () => {
  describe('Rendering', () => {
    it('renders with children', () => {
      render(<Card>Card content</Card>);
      expect(screen.getByText('Card content')).toBeInTheDocument();
    });

    it('applies default variant when not specified', () => {
      const { container } = render(<Card>Content</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('atlas-card--elevated');
    });

    it('applies default padding when not specified', () => {
      const { container } = render(<Card>Content</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('atlas-card--padding-medium');
    });

    it('applies custom className along with default classes', () => {
      const { container } = render(<Card className="custom-class">Content</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('atlas-card');
      expect(card).toHaveClass('custom-class');
    });
  });

  describe('Variants', () => {
    it('renders elevated variant correctly', () => {
      const { container } = render(<Card variant="elevated">Content</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('atlas-card--elevated');
    });

    it('renders outlined variant correctly', () => {
      const { container } = render(<Card variant="outlined">Content</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('atlas-card--outlined');
    });

    it('renders filled variant correctly', () => {
      const { container } = render(<Card variant="filled">Content</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('atlas-card--filled');
    });
  });

  describe('Padding', () => {
    it('applies none padding correctly', () => {
      const { container } = render(<Card padding="none">Content</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('atlas-card--padding-none');
    });

    it('applies small padding correctly', () => {
      const { container } = render(<Card padding="small">Content</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('atlas-card--padding-small');
    });

    it('applies medium padding correctly', () => {
      const { container } = render(<Card padding="medium">Content</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('atlas-card--padding-medium');
    });

    it('applies large padding correctly', () => {
      const { container } = render(<Card padding="large">Content</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('atlas-card--padding-large');
    });
  });

  describe('Interactive', () => {
    it('applies interactive class when interactive is true', () => {
      const { container } = render(<Card interactive>Content</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('atlas-card--interactive');
    });

    it('does not apply interactive class by default', () => {
      const { container } = render(<Card>Content</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).not.toHaveClass('atlas-card--interactive');
    });

    it('calls onClick handler when clicked', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      const { container } = render(
        <Card onClick={handleClick} interactive>
          Clickable Card
        </Card>
      );
      
      const card = container.firstChild as HTMLElement;
      await user.click(card);
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('CardHeader', () => {
    it('renders header content', () => {
      render(
        <Card>
          <CardHeader>Header Content</CardHeader>
        </Card>
      );
      expect(screen.getByText('Header Content')).toBeInTheDocument();
    });

    it('applies correct class', () => {
      const { container } = render(
        <Card>
          <CardHeader>Header</CardHeader>
        </Card>
      );
      const header = container.querySelector('.atlas-card__header');
      expect(header).toBeInTheDocument();
    });

    it('accepts custom className', () => {
      const { container } = render(
        <Card>
          <CardHeader className="custom-header">Header</CardHeader>
        </Card>
      );
      const header = container.querySelector('.atlas-card__header');
      expect(header).toHaveClass('custom-header');
    });
  });

  describe('CardBody', () => {
    it('renders body content', () => {
      render(
        <Card>
          <CardBody>Body Content</CardBody>
        </Card>
      );
      expect(screen.getByText('Body Content')).toBeInTheDocument();
    });

    it('applies correct class', () => {
      const { container } = render(
        <Card>
          <CardBody>Body</CardBody>
        </Card>
      );
      const body = container.querySelector('.atlas-card__body');
      expect(body).toBeInTheDocument();
    });

    it('accepts custom className', () => {
      const { container } = render(
        <Card>
          <CardBody className="custom-body">Body</CardBody>
        </Card>
      );
      const body = container.querySelector('.atlas-card__body');
      expect(body).toHaveClass('custom-body');
    });
  });

  describe('CardFooter', () => {
    it('renders footer content', () => {
      render(
        <Card>
          <CardFooter>Footer Content</CardFooter>
        </Card>
      );
      expect(screen.getByText('Footer Content')).toBeInTheDocument();
    });

    it('applies correct class', () => {
      const { container } = render(
        <Card>
          <CardFooter>Footer</CardFooter>
        </Card>
      );
      const footer = container.querySelector('.atlas-card__footer');
      expect(footer).toBeInTheDocument();
    });

    it('accepts custom className', () => {
      const { container } = render(
        <Card>
          <CardFooter className="custom-footer">Footer</CardFooter>
        </Card>
      );
      const footer = container.querySelector('.atlas-card__footer');
      expect(footer).toHaveClass('custom-footer');
    });
  });

  describe('Compound Component Pattern', () => {
    it('renders all sections together', () => {
      render(
        <Card>
          <Card.Header>Header</Card.Header>
          <Card.Body>Body</Card.Body>
          <Card.Footer>Footer</Card.Footer>
        </Card>
      );
      
      expect(screen.getByText('Header')).toBeInTheDocument();
      expect(screen.getByText('Body')).toBeInTheDocument();
      expect(screen.getByText('Footer')).toBeInTheDocument();
    });

    it('allows using subcomponents via Card.* syntax', () => {
      render(
        <Card>
          <Card.Header>Compound Header</Card.Header>
          <Card.Body>Compound Body</Card.Body>
        </Card>
      );
      
      expect(screen.getByText('Compound Header')).toBeInTheDocument();
      expect(screen.getByText('Compound Body')).toBeInTheDocument();
    });

    it('works with partial sections', () => {
      render(
        <Card>
          <Card.Header>Only Header</Card.Header>
        </Card>
      );
      
      expect(screen.getByText('Only Header')).toBeInTheDocument();
    });
  });

  describe('Ref Forwarding', () => {
    it('forwards ref to card div element', () => {
      const ref = vi.fn();
      render(<Card ref={ref}>Content</Card>);
      expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
    });

    it('forwards ref to header div element', () => {
      const ref = vi.fn();
      render(
        <Card>
          <CardHeader ref={ref}>Header</CardHeader>
        </Card>
      );
      expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
    });

    it('forwards ref to body div element', () => {
      const ref = vi.fn();
      render(
        <Card>
          <CardBody ref={ref}>Body</CardBody>
        </Card>
      );
      expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
    });

    it('forwards ref to footer div element', () => {
      const ref = vi.fn();
      render(
        <Card>
          <CardFooter ref={ref}>Footer</CardFooter>
        </Card>
      );
      expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
    });
  });

  describe('Accessibility', () => {
    it('supports custom aria attributes', () => {
      const { container } = render(
        <Card aria-label="Custom card">Content</Card>
      );
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveAttribute('aria-label', 'Custom card');
    });

    it('supports role attribute for interactive cards', () => {
      const { container } = render(
        <Card interactive role="button" tabIndex={0}>
          Clickable Content
        </Card>
      );
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveAttribute('role', 'button');
      expect(card).toHaveAttribute('tabIndex', '0');
    });
  });
});
