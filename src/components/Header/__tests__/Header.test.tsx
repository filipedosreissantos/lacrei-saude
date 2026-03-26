import React from 'react';
import { render, screen, fireEvent } from '@/test-utils';
import Header from '@/components/Header';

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

// Mock next/navigation
jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('Header', () => {
  it('renders the logo with link to home', () => {
    render(<Header />);
    const logo = screen.getByLabelText('Lacrei Saúde - Página inicial');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute('href', '/');
  });

  it('renders navigation links', () => {
    render(<Header />);
    expect(screen.getByText('Início')).toBeInTheDocument();
    expect(screen.getByText('Quem Somos')).toBeInTheDocument();
    expect(screen.getByText('Buscar Cuidado')).toBeInTheDocument();
  });

  it('renders skip-to-content link for accessibility', () => {
    render(<Header />);
    const skipLink = screen.getByText('Pular para o conteúdo principal');
    expect(skipLink).toBeInTheDocument();
    expect(skipLink).toHaveAttribute('href', '#main-content');
  });

  it('renders hamburger menu button for mobile', () => {
    render(<Header />);
    const menuButton = screen.getByLabelText('Abrir menu');
    expect(menuButton).toBeInTheDocument();
  });

  it('toggles menu on hamburger button click', () => {
    render(<Header />);
    const menuButton = screen.getByLabelText('Abrir menu');

    fireEvent.click(menuButton);
    expect(screen.getByLabelText('Fechar menu')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Fechar menu'));
    expect(screen.getByLabelText('Abrir menu')).toBeInTheDocument();
  });

  it('marks current page in navigation with aria-current', () => {
    render(<Header />);
    const homeLink = screen.getByText('Início');
    expect(homeLink).toHaveAttribute('aria-current', 'page');
  });

  it('has proper navigation landmark', () => {
    render(<Header />);
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' });
    expect(nav).toBeInTheDocument();
  });
});
