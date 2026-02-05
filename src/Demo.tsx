import React from 'react';
import { Button, Card, Input, useToggle, useMediaQuery } from './index';
import './styles/global.css';

/**
 * Demo application showcasing Atlas UI components
 * This serves as a quick reference and testing ground for the component library
 */
export function Demo() {
  const { value: isModalOpen, toggle: toggleModal } = useToggle(false);
  const { value: isLoading, toggle: toggleLoading } = useToggle(false);
  const isMobile = useMediaQuery('mobile');
  const isDarkMode = useMediaQuery('darkMode');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toggleLoading();
    setTimeout(() => {
      toggleLoading();
      alert('Form submitted!');
    }, 2000);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Atlas UI Demo</h1>
        <p style={{ color: '#6b7280', fontSize: '1.125rem' }}>
          Production-ready React components built with TypeScript
        </p>
        <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
          Device: {isMobile ? 'Mobile' : 'Desktop'} | Theme: {isDarkMode ? 'Dark' : 'Light'}
        </div>
      </header>

      {/* Buttons Section */}
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.875rem', marginBottom: '1.5rem' }}>Buttons</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
          <Button size="small">Small</Button>
          <Button size="medium">Medium</Button>
          <Button size="large">Large</Button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Button isLoading={isLoading} onClick={toggleLoading}>
            {isLoading ? 'Loading...' : 'Toggle Loading'}
          </Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      {/* Cards Section */}
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.875rem', marginBottom: '1.5rem' }}>Cards</h2>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '1.5rem' }}>
          <Card variant="elevated">
            <Card.Header>
              <h3>Elevated Card</h3>
            </Card.Header>
            <Card.Body>
              <p>This card has a shadow effect for depth and hierarchy.</p>
            </Card.Body>
          </Card>

          <Card variant="outlined">
            <Card.Header>
              <h3>Outlined Card</h3>
            </Card.Header>
            <Card.Body>
              <p>This card uses a border instead of shadow.</p>
            </Card.Body>
          </Card>

          <Card variant="filled">
            <Card.Header>
              <h3>Filled Card</h3>
            </Card.Header>
            <Card.Body>
              <p>This card has a background color.</p>
            </Card.Body>
          </Card>
        </div>

        <div style={{ marginTop: '1.5rem' }}>
          <Card interactive onClick={toggleModal}>
            <Card.Body>
              <h3 style={{ marginBottom: '0.5rem' }}>Interactive Card</h3>
              <p style={{ margin: 0 }}>Click me to see the toggle state!</p>
              <p style={{ marginTop: '0.5rem', fontWeight: 600, color: '#3b82f6' }}>
                State: {isModalOpen ? 'Open' : 'Closed'}
              </p>
            </Card.Body>
          </Card>
        </div>
      </section>

      {/* Form Section */}
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.875rem', marginBottom: '1.5rem' }}>Form Example</h2>
        <Card variant="outlined">
          <Card.Header>
            <h3>Contact Form</h3>
          </Card.Header>
          <Card.Body>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <Input
                label="Full Name"
                placeholder="John Doe"
                required
                fullWidth
              />
              
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                helperText="We'll never share your email with anyone."
                required
                fullWidth
              />
              
              <Input
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 000-0000"
                fullWidth
              />
              
              <Input
                label="Message"
                placeholder="Your message here..."
                fullWidth
              />
            </form>
          </Card.Body>
          <Card.Footer>
            <Button type="submit" variant="primary" isLoading={isLoading} onClick={handleSubmit}>
              Submit
            </Button>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </Card.Footer>
        </Card>
      </section>

      {/* Input Variants Section */}
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.875rem', marginBottom: '1.5rem' }}>Input States</h2>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: '1.5rem' }}>
          <Input
            label="Default Input"
            placeholder="Enter text..."
          />
          
          <Input
            label="Success State"
            variant="success"
            defaultValue="valid@email.com"
            helperText="This email is available!"
          />
          
          <Input
            label="Error State"
            error="This field is required"
          />
          
          <Input
            label="Disabled Input"
            disabled
            defaultValue="Cannot edit this"
          />
        </div>
      </section>

      {/* Footer */}
      <footer style={{ marginTop: '4rem', padding: '2rem', textAlign: 'center', borderTop: '1px solid #e5e7eb' }}>
        <p style={{ color: '#6b7280' }}>
          Built with ❤️ using Atlas UI
        </p>
        <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Button variant="ghost" size="small">Documentation</Button>
          <Button variant="ghost" size="small">GitHub</Button>
          <Button variant="ghost" size="small">npm</Button>
        </div>
      </footer>
    </div>
  );
}
