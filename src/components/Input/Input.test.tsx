import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';

describe('Input', () => {
  describe('Rendering', () => {
    it('renders input element', () => {
      render(<Input placeholder="Test input" />);
      expect(screen.getByPlaceholderText('Test input')).toBeInTheDocument();
    });

    it('renders with label', () => {
      render(<Input label="Username" />);
      expect(screen.getByLabelText('Username')).toBeInTheDocument();
    });

    it('renders with helper text', () => {
      render(<Input helperText="This is helper text" />);
      expect(screen.getByText('This is helper text')).toBeInTheDocument();
    });

    it('renders with error message', () => {
      render(<Input error="This is an error" />);
      expect(screen.getByText('This is an error')).toBeInTheDocument();
    });

    it('shows error instead of helper text when both provided', () => {
      render(<Input error="Error message" helperText="Helper text" />);
      expect(screen.getByText('Error message')).toBeInTheDocument();
      expect(screen.queryByText('Helper text')).not.toBeInTheDocument();
    });
  });

  describe('Sizes', () => {
    it('applies small size correctly', () => {
      render(<Input size="small" data-testid="input" />);
      const input = screen.getByTestId('input');
      expect(input).toHaveClass('atlas-input--small');
    });

    it('applies medium size by default', () => {
      render(<Input data-testid="input" />);
      const input = screen.getByTestId('input');
      expect(input).toHaveClass('atlas-input--medium');
    });

    it('applies large size correctly', () => {
      render(<Input size="large" data-testid="input" />);
      const input = screen.getByTestId('input');
      expect(input).toHaveClass('atlas-input--large');
    });
  });

  describe('Variants', () => {
    it('applies default variant by default', () => {
      const { container } = render(<Input />);
      const inputContainer = container.querySelector('.atlas-input-container');
      expect(inputContainer).toHaveClass('atlas-input-container--default');
    });

    it('applies error variant when error prop is provided', () => {
      const { container } = render(<Input error="Error message" />);
      const inputContainer = container.querySelector('.atlas-input-container');
      expect(inputContainer).toHaveClass('atlas-input-container--error');
    });

    it('applies success variant correctly', () => {
      const { container } = render(<Input variant="success" />);
      const inputContainer = container.querySelector('.atlas-input-container');
      expect(inputContainer).toHaveClass('atlas-input-container--success');
    });

    it('error prop overrides variant prop', () => {
      const { container } = render(<Input variant="success" error="Error" />);
      const inputContainer = container.querySelector('.atlas-input-container');
      expect(inputContainer).toHaveClass('atlas-input-container--error');
      expect(inputContainer).not.toHaveClass('atlas-input-container--success');
    });
  });

  describe('States', () => {
    it('handles disabled state correctly', () => {
      render(<Input disabled data-testid="input" />);
      const input = screen.getByTestId('input');
      expect(input).toBeDisabled();
    });

    it('applies disabled class to container when disabled', () => {
      const { container } = render(<Input disabled />);
      const inputContainer = container.querySelector('.atlas-input-container');
      expect(inputContainer).toHaveClass('atlas-input-container--disabled');
    });

    it('shows required asterisk when required', () => {
      render(<Input label="Email" required />);
      expect(screen.getByLabelText('required')).toBeInTheDocument();
      expect(screen.getByText('*')).toBeInTheDocument();
    });
  });

  describe('Layout', () => {
    it('applies full width class when fullWidth is true', () => {
      const { container } = render(<Input fullWidth />);
      const wrapper = container.querySelector('.atlas-input-wrapper');
      expect(wrapper).toHaveClass('atlas-input-wrapper--full-width');
    });

    it('does not apply full width class by default', () => {
      const { container } = render(<Input />);
      const wrapper = container.querySelector('.atlas-input-wrapper');
      expect(wrapper).not.toHaveClass('atlas-input-wrapper--full-width');
    });
  });

  describe('Elements', () => {
    it('renders left element when provided', () => {
      render(<Input leftElement={<span data-testid="left-icon">←</span>} />);
      expect(screen.getByTestId('left-icon')).toBeInTheDocument();
    });

    it('renders right element when provided', () => {
      render(<Input rightElement={<span data-testid="right-icon">→</span>} />);
      expect(screen.getByTestId('right-icon')).toBeInTheDocument();
    });

    it('renders both elements when provided', () => {
      render(
        <Input
          leftElement={<span data-testid="left-icon">←</span>}
          rightElement={<span data-testid="right-icon">→</span>}
        />
      );
      expect(screen.getByTestId('left-icon')).toBeInTheDocument();
      expect(screen.getByTestId('right-icon')).toBeInTheDocument();
    });

    it('applies correct classes when elements are present', () => {
      const { container } = render(
        <Input
          leftElement={<span>←</span>}
          rightElement={<span>→</span>}
        />
      );
      const inputContainer = container.querySelector('.atlas-input-container');
      expect(inputContainer).toHaveClass('atlas-input-container--has-left');
      expect(inputContainer).toHaveClass('atlas-input-container--has-right');
    });
  });

  describe('Interactions', () => {
    it('accepts user input', async () => {
      const user = userEvent.setup();
      render(<Input data-testid="input" />);
      const input = screen.getByTestId('input') as HTMLInputElement;
      
      await user.type(input, 'Hello World');
      
      expect(input.value).toBe('Hello World');
    });

    it('calls onChange handler', async () => {
      const handleChange = vi.fn();
      const user = userEvent.setup();
      
      render(<Input onChange={handleChange} data-testid="input" />);
      const input = screen.getByTestId('input');
      
      await user.type(input, 'a');
      
      expect(handleChange).toHaveBeenCalled();
    });

    it('calls onFocus handler', async () => {
      const handleFocus = vi.fn();
      const user = userEvent.setup();
      
      render(<Input onFocus={handleFocus} data-testid="input" />);
      const input = screen.getByTestId('input');
      
      await user.click(input);
      
      expect(handleFocus).toHaveBeenCalledTimes(1);
    });

    it('calls onBlur handler', async () => {
      const handleBlur = vi.fn();
      const user = userEvent.setup();
      
      render(<Input onBlur={handleBlur} data-testid="input" />);
      const input = screen.getByTestId('input');
      
      await user.click(input);
      await user.tab();
      
      expect(handleBlur).toHaveBeenCalledTimes(1);
    });

    it('does not accept input when disabled', async () => {
      const handleChange = vi.fn();
      const user = userEvent.setup();
      
      render(<Input onChange={handleChange} disabled data-testid="input" />);
      const input = screen.getByTestId('input') as HTMLInputElement;
      
      await user.type(input, 'a');
      
      expect(handleChange).not.toHaveBeenCalled();
      expect(input.value).toBe('');
    });
  });

  describe('Input Types', () => {
    it('supports email type', () => {
      render(<Input type="email" data-testid="input" />);
      expect(screen.getByTestId('input')).toHaveAttribute('type', 'email');
    });

    it('supports password type', () => {
      render(<Input type="password" data-testid="input" />);
      expect(screen.getByTestId('input')).toHaveAttribute('type', 'password');
    });

    it('supports number type', () => {
      render(<Input type="number" data-testid="input" />);
      expect(screen.getByTestId('input')).toHaveAttribute('type', 'number');
    });

    it('defaults to text type', () => {
      render(<Input data-testid="input" />);
      expect(screen.getByTestId('input')).toHaveAttribute('type', 'text');
    });
  });

  describe('Ref Forwarding', () => {
    it('forwards ref to input element', () => {
      const ref = vi.fn();
      render(<Input ref={ref} />);
      expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
    });

    it('allows focusing input via ref', () => {
      const ref = { current: null as HTMLInputElement | null };
      render(<Input ref={ref} data-testid="input" />);
      
      ref.current?.focus();
      
      expect(screen.getByTestId('input')).toHaveFocus();
    });
  });

  describe('Accessibility', () => {
    it('links label to input with htmlFor', () => {
      render(<Input label="Username" />);
      const input = screen.getByLabelText('Username');
      expect(input).toBeInTheDocument();
    });

    it('uses custom id when provided', () => {
      render(<Input id="custom-id" label="Test" />);
      const input = screen.getByLabelText('Test');
      expect(input).toHaveAttribute('id', 'custom-id');
    });

    it('generates unique id when not provided', () => {
      const { rerender } = render(<Input label="First" />);
      const firstInput = screen.getByLabelText('First');
      const firstId = firstInput.getAttribute('id');
      
      rerender(<Input label="Second" />);
      const secondInput = screen.getByLabelText('Second');
      const secondId = secondInput.getAttribute('id');
      
      expect(firstId).not.toBe(secondId);
    });

    it('sets aria-invalid when error is present', () => {
      render(<Input error="Error message" data-testid="input" />);
      expect(screen.getByTestId('input')).toHaveAttribute('aria-invalid', 'true');
    });

    it('sets aria-required when required', () => {
      render(<Input required data-testid="input" />);
      expect(screen.getByTestId('input')).toHaveAttribute('aria-required', 'true');
    });

    it('links error message with aria-describedby', () => {
      render(<Input error="Error message" data-testid="input" id="test-input" />);
      const input = screen.getByTestId('input');
      const describedBy = input.getAttribute('aria-describedby');
      expect(describedBy).toBe('test-input-error');
    });

    it('links helper text with aria-describedby', () => {
      render(<Input helperText="Helper text" data-testid="input" id="test-input" />);
      const input = screen.getByTestId('input');
      const describedBy = input.getAttribute('aria-describedby');
      expect(describedBy).toBe('test-input-helper-text');
    });

    it('prioritizes error over helper text in aria-describedby', () => {
      render(
        <Input
          error="Error"
          helperText="Helper"
          data-testid="input"
          id="test-input"
        />
      );
      const input = screen.getByTestId('input');
      const describedBy = input.getAttribute('aria-describedby');
      expect(describedBy).toBe('test-input-error');
    });
  });

  describe('Custom className', () => {
    it('applies custom className to input element', () => {
      render(<Input className="custom-class" data-testid="input" />);
      expect(screen.getByTestId('input')).toHaveClass('atlas-input');
      expect(screen.getByTestId('input')).toHaveClass('custom-class');
    });
  });
});
