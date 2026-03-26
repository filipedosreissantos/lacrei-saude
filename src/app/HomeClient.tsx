'use client';

import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import Button from '@/components/Button';
import ServiceCard from '@/components/ServiceCard';
import Testimonials from '@/components/Testimonials';
import ProfessionalList from '@/components/ProfessionalList';
import {
  fetchServices,
  fetchTestimonials,
  fetchProfessionals,
  type ServiceInfo,
  type Testimonial,
  type Professional,
} from '@/mocks/data';

const HeroSection = styled.section`
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primary} 0%,
    ${({ theme }) => theme.colors.primaryDark} 100%
  );
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing['4xl']} ${({ theme }) => theme.spacing.xl};
  text-align: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing['2xl']} ${({ theme }) => theme.spacing.md};
  }
`;

const HeroContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const HeroTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes['5xl']};
  font-weight: ${({ theme }) => theme.fontWeights.extrabold};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  line-height: 1.1;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes['3xl']};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.fontSizes['2xl']};
  }
`;

const HeroSubtitle = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  opacity: 0.9;
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
  line-height: 1.6;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes.md};
  }
`;

const HeroActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  justify-content: center;
  flex-wrap: wrap;
`;

const Section = styled.section`
  padding: ${({ theme }) => theme.spacing['4xl']} ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing['2xl']} ${({ theme }) => theme.spacing.md};
  }
`;

const SectionAlt = styled(Section)`
  background-color: ${({ theme }) => theme.colors.backgroundAlt};
`;

const SectionContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
`;

const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['3xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes['2xl']};
  }
`;

const SectionSubtitle = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 600px;
  margin: 0 auto;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
`;

const StatsSection = styled.section`
  background-color: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing['3xl']} ${({ theme }) => theme.spacing.xl};
`;

const StatsGrid = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: ${({ theme }) => theme.fontSizes['4xl']};
  font-weight: ${({ theme }) => theme.fontWeights.extrabold};
  margin-bottom: ${({ theme }) => theme.spacing.xs};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.fontSizes['2xl']};
  }
`;

const StatLabel = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.md};
  opacity: 0.9;
`;

const CTASection = styled.section`
  padding: ${({ theme }) => theme.spacing['4xl']} ${({ theme }) => theme.spacing.xl};
  text-align: center;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primaryLight} 0%,
    ${({ theme }) => theme.colors.secondaryLight} 100%
  );

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing['2xl']} ${({ theme }) => theme.spacing.md};
  }
`;

const CTATitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['3xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.md};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes['2xl']};
  }
`;

const CTAText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

export default function HomePage() {
  const [servicesData, setServicesData] = useState<ServiceInfo[]>([]);
  const [testimonialsData, setTestimonialsData] = useState<Testimonial[]>([]);
  const [professionalsData, setProfessionalsData] = useState<Professional[]>([]);

  useEffect(() => {
    fetchServices().then(setServicesData);
    fetchTestimonials().then(setTestimonialsData);
    fetchProfessionals().then(setProfessionalsData);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <HeroSection aria-labelledby="hero-title">
        <HeroContainer>
          <HeroTitle id="hero-title">
            Cuidado de saúde para quem você é
          </HeroTitle>
          <HeroSubtitle>
            A Lacrei Saúde conecta a comunidade LGBTQIA+ a profissionais de saúde
            capacitados. Aqui, cada pessoa se sente segura ao buscar cuidado.
          </HeroSubtitle>
          <HeroActions>
            <Button variant="secondary" size="lg" href="/quem-somos#profissionais">
              Encontrar profissional
            </Button>
            <Button variant="outline" size="lg" href="/quem-somos">
              Saiba mais
            </Button>
          </HeroActions>
        </HeroContainer>
      </HeroSection>

      {/* Services Section */}
      <Section aria-labelledby="services-title">
        <SectionContainer>
          <SectionHeader>
            <SectionTitle id="services-title">Nossos Serviços</SectionTitle>
            <SectionSubtitle>
              Cuidar da saúde é um direito de todas as pessoas. Conheça como podemos te ajudar.
            </SectionSubtitle>
          </SectionHeader>
          <ServicesGrid>
            {servicesData.map((service) => (
              <ServiceCard
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.description}
                details={service.details}
              />
            ))}
          </ServicesGrid>
        </SectionContainer>
      </Section>

      {/* Stats Section */}
      <StatsSection aria-label="Números da Lacrei Saúde">
        <StatsGrid>
          <div>
            <StatNumber>5.000+</StatNumber>
            <StatLabel>Consultas realizadas</StatLabel>
          </div>
          <div>
            <StatNumber>500+</StatNumber>
            <StatLabel>Profissionais parceiros</StatLabel>
          </div>
          <div>
            <StatNumber>98%</StatNumber>
            <StatLabel>Satisfação dos pacientes</StatLabel>
          </div>
          <div>
            <StatNumber>50+</StatNumber>
            <StatLabel>Cidades atendidas</StatLabel>
          </div>
        </StatsGrid>
      </StatsSection>

      {/* Professionals Section */}
      <SectionAlt aria-labelledby="professionals-title">
        <SectionContainer>
          <SectionHeader>
            <SectionTitle id="professionals-title">Profissionais em Destaque</SectionTitle>
            <SectionSubtitle>
              Conheça alguns dos profissionais que fazem parte da nossa rede de cuidado.
            </SectionSubtitle>
          </SectionHeader>
          <ProfessionalList professionals={professionalsData} />
        </SectionContainer>
      </SectionAlt>

      {/* Testimonials Section */}
      <Section aria-labelledby="testimonials-title">
        <SectionContainer>
          <SectionHeader>
            <SectionTitle id="testimonials-title">Depoimentos</SectionTitle>
            <SectionSubtitle>
              Veja o que nossa comunidade diz sobre a Lacrei Saúde.
            </SectionSubtitle>
          </SectionHeader>
          <Testimonials items={testimonialsData} />
        </SectionContainer>
      </Section>

      {/* CTA Section */}
      <CTASection aria-labelledby="cta-title">
        <CTATitle id="cta-title">Pronto para cuidar da sua saúde?</CTATitle>
        <CTAText>
          Encontre profissionais que te acolhem e respeitam. Sua jornada de cuidado começa aqui.
        </CTAText>
        <Button variant="primary" size="lg" href="/quem-somos#contato">
          Comece agora
        </Button>
      </CTASection>
    </>
  );
}
