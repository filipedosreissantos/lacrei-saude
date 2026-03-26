import React from 'react';
import { render, screen, fireEvent } from '@/test-utils';
import Button from '@/components/Button';

// Mock next/link
jest.mock('next/link', () => {
  return function MockLink({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  };
});

describe('Button', () => {
  it('renders with children text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    fireEvent.click(screen.getByRole('button', { name: 'Click me' }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders as a link when href is provided', () => {
    render(<Button href="/about">Go to about</Button>);
    const link = screen.getByRole('link', { name: 'Go to about' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/about');
  });

  it('renders as a disabled button when disabled', () => {
    render(<Button disabled>Disabled</Button>);
    const button = screen.getByRole('button', { name: 'Disabled' });
    expect(button).toBeDisabled();
  });

  it('applies aria-label when provided', () => {
    render(<Button ariaLabel="Custom label">Text</Button>);
    expect(screen.getByLabelText('Custom label')).toBeInTheDocument();
  });

  it('renders a button element when href is provided but disabled', () => {
    render(
      <Button href="/about" disabled>
        Disabled link
      </Button>
    );
    expect(screen.getByRole('button', { name: 'Disabled link' })).toBeInTheDocument();
  });
});
