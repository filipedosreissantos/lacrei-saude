import React from 'react';
import { render, screen, fireEvent } from '@/test-utils';
import ServiceCard from '@/components/ServiceCard';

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

const defaultProps = {
  icon: '🩺',
  title: 'Consultas Inclusivas',
  description: 'Profissionais capacitados para atender com respeito.',
  details: 'Detalhes completos sobre o serviço oferecido.',
};

describe('ServiceCard', () => {
  it('renders title and description', () => {
    render(<ServiceCard {...defaultProps} />);
    expect(screen.getByText('Consultas Inclusivas')).toBeInTheDocument();
    expect(
      screen.getByText('Profissionais capacitados para atender com respeito.')
    ).toBeInTheDocument();
  });

  it('shows "Saiba mais" button initially', () => {
    render(<ServiceCard {...defaultProps} />);
    expect(
      screen.getByLabelText('Ver detalhes sobre Consultas Inclusivas')
    ).toBeInTheDocument();
    expect(screen.getByText('Saiba mais')).toBeInTheDocument();
  });

  it('expands to show details when "Saiba mais" is clicked', () => {
    render(<ServiceCard {...defaultProps} />);
    const expandButton = screen.getByText('Saiba mais');

    fireEvent.click(expandButton);

    expect(screen.getByText('Detalhes completos sobre o serviço oferecido.')).toBeInTheDocument();
    expect(screen.getByText('Ver menos')).toBeInTheDocument();
  });

  it('collapses details when "Ver menos" is clicked', () => {
    render(<ServiceCard {...defaultProps} />);

    // Expand
    fireEvent.click(screen.getByText('Saiba mais'));
    expect(screen.getByText('Ver menos')).toBeInTheDocument();

    // Collapse
    fireEvent.click(screen.getByText('Ver menos'));
    expect(screen.getByText('Saiba mais')).toBeInTheDocument();
  });

  it('updates aria-label on toggle', () => {
    render(<ServiceCard {...defaultProps} />);

    const button = screen.getByLabelText('Ver detalhes sobre Consultas Inclusivas');
    fireEvent.click(button);

    expect(
      screen.getByLabelText('Ocultar detalhes sobre Consultas Inclusivas')
    ).toBeInTheDocument();
  });

  it('renders icon', () => {
    render(<ServiceCard {...defaultProps} />);
    expect(screen.getByText('🩺')).toBeInTheDocument();
  });
});
