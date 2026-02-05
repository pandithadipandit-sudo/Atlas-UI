import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';

/**
 * The Card component is a versatile container used to group and display related content.
 * It supports different variants, interactive states, and a compound component pattern
 * with Header, Body, and Footer subcomponents.
 *
 * ## Features
 * - Three visual variants (elevated, outlined, filled)
 * - Interactive mode with hover effects
 * - Compound component pattern for structured content
 * - Flexible padding options
 * - Responsive and accessible
 */
const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A flexible container component for grouping related content with support for headers, body, and footers.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['elevated', 'outlined', 'filled'],
      description: 'Visual style variant of the card',
    },
    interactive: {
      control: 'boolean',
      description: 'Whether the card should have hover effects and be clickable',
    },
    padding: {
      control: 'select',
      options: ['none', 'small', 'medium', 'large'],
      description: 'Padding size inside the card',
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic card
export const Basic: Story = {
  args: {
    children: (
      <>
        <Card.Header>
          <h3>Card Title</h3>
        </Card.Header>
        <Card.Body>
          <p>
            This is a basic card with header and body. It can contain any content you need
            to display in a structured way.
          </p>
        </Card.Body>
      </>
    ),
  },
};

// Card with all sections
export const Complete: Story = {
  args: {
    children: (
      <>
        <Card.Header>
          <h3>Complete Card</h3>
        </Card.Header>
        <Card.Body>
          <p>
            This card demonstrates all available sections: header, body, and footer.
            Each section is optional and can be used independently.
          </p>
        </Card.Body>
        <Card.Footer>
          <button
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
            }}
          >
            Action
          </button>
          <button
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: 'transparent',
              color: '#6b7280',
              border: '1px solid #e5e7eb',
              borderRadius: '0.375rem',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
        </Card.Footer>
      </>
    ),
  },
};

// Variants
export const Elevated: Story = {
  args: {
    variant: 'elevated',
    children: (
      <>
        <Card.Header>
          <h3>Elevated Card</h3>
        </Card.Header>
        <Card.Body>
          <p>This card uses the elevated variant with a shadow effect.</p>
        </Card.Body>
      </>
    ),
  },
};

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    children: (
      <>
        <Card.Header>
          <h3>Outlined Card</h3>
        </Card.Header>
        <Card.Body>
          <p>This card uses the outlined variant with a border.</p>
        </Card.Body>
      </>
    ),
  },
};

export const Filled: Story = {
  args: {
    variant: 'filled',
    children: (
      <>
        <Card.Header>
          <h3>Filled Card</h3>
        </Card.Header>
        <Card.Body>
          <p>This card uses the filled variant with a background color.</p>
        </Card.Body>
      </>
    ),
  },
};

// Interactive
export const Interactive: Story = {
  args: {
    interactive: true,
    onClick: () => alert('Card clicked!'),
    children: (
      <>
        <Card.Header>
          <h3>Interactive Card</h3>
        </Card.Header>
        <Card.Body>
          <p>
            This card is interactive. Hover over it to see the effect, and click to trigger
            an action.
          </p>
        </Card.Body>
      </>
    ),
  },
};

// Padding variants
export const NoPadding: Story = {
  args: {
    padding: 'none',
    children: (
      <div style={{ padding: '1rem', backgroundColor: '#f3f4f6' }}>
        <p style={{ margin: 0 }}>Card with no padding. Content must handle its own spacing.</p>
      </div>
    ),
  },
};

export const SmallPadding: Story = {
  args: {
    padding: 'small',
    children: <p style={{ margin: 0 }}>Card with small padding.</p>,
  },
};

export const MediumPadding: Story = {
  args: {
    padding: 'medium',
    children: <p style={{ margin: 0 }}>Card with medium padding (default).</p>,
  },
};

export const LargePadding: Story = {
  args: {
    padding: 'large',
    children: <p style={{ margin: 0 }}>Card with large padding.</p>,
  },
};

// Real-world examples
export const ProductCard: Story = {
  args: {
    variant: 'elevated',
    interactive: true,
    children: (
      <>
        <div style={{ width: '100%', height: '200px', backgroundColor: '#e5e7eb' }} />
        <Card.Body>
          <h3 style={{ margin: '0 0 0.5rem 0' }}>Product Name</h3>
          <p style={{ margin: '0 0 1rem 0', color: '#6b7280' }}>
            A brief description of the product with key features and benefits.
          </p>
          <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: '700', color: '#111827' }}>
            $99.99
          </p>
        </Card.Body>
        <Card.Footer>
          <button
            style={{
              flex: 1,
              padding: '0.75rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
              fontWeight: '500',
            }}
          >
            Add to Cart
          </button>
        </Card.Footer>
      </>
    ),
  },
};

export const UserProfileCard: Story = {
  args: {
    variant: 'outlined',
    children: (
      <>
        <Card.Header>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: '#3b82f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: '600',
                fontSize: '1.25rem',
              }}
            >
              JD
            </div>
            <div>
              <h3 style={{ margin: 0 }}>John Doe</h3>
              <p style={{ margin: 0, color: '#6b7280', fontSize: '0.875rem' }}>
                @johndoe
              </p>
            </div>
          </div>
        </Card.Header>
        <Card.Body>
          <p>
            Software engineer passionate about building great user experiences. Love React,
            TypeScript, and open source.
          </p>
        </Card.Body>
        <Card.Footer>
          <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
            <strong>1,234</strong> followers
          </div>
          <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
            <strong>567</strong> following
          </div>
        </Card.Footer>
      </>
    ),
  },
};

// Multiple cards showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
      <Card variant="elevated">
        <Card.Body>
          <h4 style={{ margin: '0 0 0.5rem 0' }}>Elevated</h4>
          <p style={{ margin: 0 }}>Card with shadow</p>
        </Card.Body>
      </Card>
      <Card variant="outlined">
        <Card.Body>
          <h4 style={{ margin: '0 0 0.5rem 0' }}>Outlined</h4>
          <p style={{ margin: 0 }}>Card with border</p>
        </Card.Body>
      </Card>
      <Card variant="filled">
        <Card.Body>
          <h4 style={{ margin: '0 0 0.5rem 0' }}>Filled</h4>
          <p style={{ margin: 0 }}>Card with background</p>
        </Card.Body>
      </Card>
    </div>
  ),
};
