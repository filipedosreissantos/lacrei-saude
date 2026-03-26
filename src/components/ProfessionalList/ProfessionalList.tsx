'use client';

import React from 'react';
import styled from 'styled-components';
import type { Professional } from '@/mocks/data';
import Button from '@/components/Button';

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
`;

const Card = styled.article`
  background-color: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  border: 1px solid ${({ theme }) => theme.colors.gray200};
  text-align: center;
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.md};
    transform: translateY(-2px);
  }
`;

const Avatar = styled.div`
  font-size: 3rem;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Name = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const Specialty = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.primary};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const Location = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textLight};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const Rating = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

interface ProfessionalListProps {
  professionals: Professional[];
}

export default function ProfessionalList({ professionals }: ProfessionalListProps) {
  return (
    <CardGrid>
      {professionals.map((pro) => (
        <Card key={pro.id}>
          <Avatar aria-hidden="true">{pro.avatar}</Avatar>
          <Name>{pro.name}</Name>
          <Specialty>{pro.specialty}</Specialty>
          <Location>{pro.location}</Location>
          <Rating aria-label={`Avaliação: ${pro.rating} de 5 estrelas`}>
            {'★'.repeat(Math.floor(pro.rating))}
            {pro.rating % 1 !== 0 && '☆'} {pro.rating}
          </Rating>
          <Button variant="outline" size="sm" ariaLabel={`Agendar consulta com ${pro.name}`}>
            Agendar consulta
          </Button>
        </Card>
      ))}
    </CardGrid>
  );
}
