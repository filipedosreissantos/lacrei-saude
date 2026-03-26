'use client';

import React from 'react';
import styled from 'styled-components';
import type { Testimonial } from '@/mocks/data';

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
`;

const TestimonialCard = styled.blockquote`
  background-color: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  border-left: 4px solid ${({ theme }) => theme.colors.primary};
  margin: 0;
`;

const QuoteText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.md};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.7;
  font-style: italic;
  margin-bottom: ${({ theme }) => theme.spacing.md};

  &::before {
    content: '"';
    font-size: ${({ theme }) => theme.fontSizes['3xl']};
    color: ${({ theme }) => theme.colors.primary};
    line-height: 0;
    vertical-align: -0.4em;
    margin-right: 4px;
  }
`;

const AuthorInfo = styled.footer`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const AuthorName = styled.cite`
  font-style: normal;
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

const AuthorRole = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textLight};
`;

interface TestimonialsProps {
  items: Testimonial[];
}

export default function Testimonials({ items }: TestimonialsProps) {
  return (
    <TestimonialsGrid>
      {items.map((item) => (
        <TestimonialCard key={item.id}>
          <QuoteText>{item.content}</QuoteText>
          <AuthorInfo>
            <div>
              <AuthorName>{item.name}</AuthorName>
              <br />
              <AuthorRole>{item.role}</AuthorRole>
            </div>
          </AuthorInfo>
        </TestimonialCard>
      ))}
    </TestimonialsGrid>
  );
}
