'use client';

import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import Button from '@/components/Button';
import Accordion from '@/components/Accordion';
import ContactForm from '@/components/ContactForm';
import ProfessionalList from '@/components/ProfessionalList';
import {
  fetchFAQ,
  fetchProfessionals,
  type FAQItem,
  type Professional,
} from '@/mocks/data';

const PageHero = styled.section`
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.secondary} 0%,
    #3a1a5c 100%
  );
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing['4xl']} ${({ theme }) => theme.spacing.xl};
  text-align: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing['2xl']} ${({ theme }) => theme.spacing.md};
  }
`;

const PageHeroContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes['4xl']};
  font-weight: ${({ theme }) => theme.fontWeights.extrabold};
  margin-bottom: ${({ theme }) => theme.spacing.md};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes['2xl']};
  }
`;

const PageSubtitle = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  opacity: 0.9;
  line-height: 1.7;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes.md};
  }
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

const MissionGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing['3xl']};
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

const MissionText = styled.div``;

const MissionTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const MissionParagraph = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.md};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.8;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const ValueCard = styled.div`
  background-color: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadows.sm};
  border-top: 4px solid ${({ theme }) => theme.colors.primary};
`;

const ValueIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ValueTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const ValueText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

const TimelineContainer = styled.div`
  max-width: 700px;
  margin: 0 auto;
`;

const TimelineItem = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xl};
  padding-bottom: ${({ theme }) => theme.spacing.xl};
  position: relative;

  &:not(:last-child)::after {
    content: '';
    position: absolute;
    left: 19px;
    top: 44px;
    bottom: 0;
    width: 2px;
    background-color: ${({ theme }) => theme.colors.gray200};
  }
`;

const TimelineDot = styled.div`
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background-color: ${({ theme }) => theme.colors.primaryLight};
  border: 3px solid ${({ theme }) => theme.colors.primary};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.primary};
`;

const TimelineContent = styled.div``;

const TimelineYear = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.primary};
`;

const TimelineTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const TimelineText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

const FAQContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const ContactSection = styled.section`
  padding: ${({ theme }) => theme.spacing['4xl']} ${({ theme }) => theme.spacing.xl};
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.primaryLight} 0%,
    ${({ theme }) => theme.colors.white} 100%
  );

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing['2xl']} ${({ theme }) => theme.spacing.md};
  }
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing['3xl']};
  max-width: 1280px;
  margin: 0 auto;
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

const ContactInfo = styled.div``;

const ContactTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ContactText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.md};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.7;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

export default function QuemSomosClient() {
  const [faqData, setFaqData] = useState<FAQItem[]>([]);
  const [professionalsData, setProfessionalsData] = useState<Professional[]>([]);

  useEffect(() => {
    fetchFAQ().then(setFaqData);
    fetchProfessionals().then(setProfessionalsData);
  }, []);

  return (
    <>
      {/* Page Hero */}
      <PageHero aria-labelledby="page-title">
        <PageHeroContainer>
          <PageTitle id="page-title">Quem Somos</PageTitle>
          <PageSubtitle>
            Somos uma plataforma de saúde que acredita que cuidado de qualidade é um direito
            de todas as pessoas, independente de quem sejam ou quem amem.
          </PageSubtitle>
        </PageHeroContainer>
      </PageHero>

      {/* Mission Section */}
      <Section aria-labelledby="mission-title">
        <SectionContainer>
          <MissionGrid>
            <MissionText>
              <MissionTitle id="mission-title">Nossa Missão</MissionTitle>
              <MissionParagraph>
                A Lacrei Saúde nasceu da necessidade de criar um espaço seguro onde a
                comunidade LGBTQIA+ pudesse acessar saúde de qualidade sem medo de
                discriminação.
              </MissionParagraph>
              <MissionParagraph>
                Conectamos pacientes a profissionais capacitados, promovendo um atendimento
                humanizado que respeita a identidade e as necessidades de cada pessoa.
              </MissionParagraph>
              <Button variant="primary" size="md" href="#contato">
                Fale conosco
              </Button>
            </MissionText>
            <ValuesGrid>
              <ValueCard>
                <ValueIcon aria-hidden="true">🤝</ValueIcon>
                <ValueTitle>Acolhimento</ValueTitle>
                <ValueText>Cada pessoa é recebida com respeito e empatia.</ValueText>
              </ValueCard>
              <ValueCard>
                <ValueIcon aria-hidden="true">🔒</ValueIcon>
                <ValueTitle>Segurança</ValueTitle>
                <ValueText>Ambiente seguro e livre de preconceitos.</ValueText>
              </ValueCard>
              <ValueCard>
                <ValueIcon aria-hidden="true">🌈</ValueIcon>
                <ValueTitle>Diversidade</ValueTitle>
                <ValueText>Celebramos a pluralidade de identidades.</ValueText>
              </ValueCard>
              <ValueCard>
                <ValueIcon aria-hidden="true">💡</ValueIcon>
                <ValueTitle>Inovação</ValueTitle>
                <ValueText>Tecnologia a serviço do cuidado inclusivo.</ValueText>
              </ValueCard>
            </ValuesGrid>
          </MissionGrid>
        </SectionContainer>
      </Section>

      {/* Timeline */}
      <SectionAlt aria-labelledby="timeline-title">
        <SectionContainer>
          <SectionHeader>
            <SectionTitle id="timeline-title">Nossa Trajetória</SectionTitle>
            <SectionSubtitle>
              Cada passo dado com propósito e compromisso com a saúde inclusiva.
            </SectionSubtitle>
          </SectionHeader>
          <TimelineContainer>
            <TimelineItem>
              <TimelineDot aria-hidden="true">1</TimelineDot>
              <TimelineContent>
                <TimelineYear>2022</TimelineYear>
                <TimelineTitle>Fundação da Lacrei Saúde</TimelineTitle>
                <TimelineText>
                  Nasce a plataforma com a missão de transformar o acesso à saúde para a comunidade LGBTQIA+.
                </TimelineText>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineDot aria-hidden="true">2</TimelineDot>
              <TimelineContent>
                <TimelineYear>2023</TimelineYear>
                <TimelineTitle>Expansão da rede de profissionais</TimelineTitle>
                <TimelineText>
                  Mais de 200 profissionais capacitados em atendimento inclusivo se juntam à plataforma.
                </TimelineText>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineDot aria-hidden="true">3</TimelineDot>
              <TimelineContent>
                <TimelineYear>2024</TimelineYear>
                <TimelineTitle>Alcance nacional</TimelineTitle>
                <TimelineText>
                  A Lacrei Saúde já atende em mais de 50 cidades brasileiras, impactando milhares de vidas.
                </TimelineText>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineDot aria-hidden="true">4</TimelineDot>
              <TimelineContent>
                <TimelineYear>2025</TimelineYear>
                <TimelineTitle>Novas funcionalidades</TimelineTitle>
                <TimelineText>
                  Lançamento de telemedicina e programa de capacitação contínua para profissionais.
                </TimelineText>
              </TimelineContent>
            </TimelineItem>
          </TimelineContainer>
        </SectionContainer>
      </SectionAlt>

      {/* Professionals Section */}
      <Section aria-labelledby="professionals-title" id="profissionais">
        <SectionContainer>
          <SectionHeader>
            <SectionTitle id="professionals-title">Nossos Profissionais</SectionTitle>
            <SectionSubtitle>
              Profissionais qualificados e comprometidos com atendimento inclusivo.
            </SectionSubtitle>
          </SectionHeader>
          <ProfessionalList professionals={professionalsData} />
        </SectionContainer>
      </Section>

      {/* FAQ Section */}
      <SectionAlt aria-labelledby="faq-title" id="faq">
        <SectionContainer>
          <SectionHeader>
            <SectionTitle id="faq-title">Perguntas Frequentes</SectionTitle>
            <SectionSubtitle>
              Tire suas dúvidas sobre a Lacrei Saúde.
            </SectionSubtitle>
          </SectionHeader>
          <FAQContainer>
            <Accordion items={faqData} />
          </FAQContainer>
        </SectionContainer>
      </SectionAlt>

      {/* Contact Section */}
      <ContactSection id="contato" aria-labelledby="contact-title">
        <ContactGrid>
          <ContactInfo>
            <ContactTitle id="contact-title">Fale Conosco</ContactTitle>
            <ContactText>
              Tem alguma dúvida ou sugestão? Quer fazer parte da nossa rede de profissionais?
              Entre em contato e nossa equipe responderá o mais breve possível.
            </ContactText>
            <ContactText>
              Estamos aqui para garantir que cada pessoa tenha acesso a um cuidado de saúde
              digno e respeitoso.
            </ContactText>
          </ContactInfo>
          <ContactForm />
        </ContactGrid>
      </ContactSection>
    </>
  );
}
