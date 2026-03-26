'use client';

import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';

const FooterWrapper = styled.footer`
  background-color: ${({ theme }) => theme.colors.gray700};
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing['3xl']} 0 ${({ theme }) => theme.spacing.xl};
`;

const FooterContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 0 ${({ theme }) => theme.spacing.md};
  }
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: ${({ theme }) => theme.spacing['2xl']};
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

const FooterSection = styled.div``;

const FooterLogo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const LogoIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.extrabold};
`;

const LogoName = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  font-size: ${({ theme }) => theme.fontSizes.xl};
`;

const FooterDescription = styled.p`
  color: ${({ theme }) => theme.colors.gray300};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: 1.7;
  max-width: 360px;
`;

const FooterTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.white};
`;

const FooterLinkList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const FooterLink = styled(Link)`
  color: ${({ theme }) => theme.colors.gray300};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  text-decoration: none;
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.white};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
    border-radius: ${({ theme }) => theme.borderRadius.sm};
  }
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${({ theme }) => theme.colors.gray600};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const FooterBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    text-align: center;
  }
`;

const Copyright = styled.p`
  color: ${({ theme }) => theme.colors.gray400};
  font-size: ${({ theme }) => theme.fontSizes.xs};
`;

const SocialLinks = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
`;

const SocialLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background-color: ${({ theme }) => theme.colors.gray600};
  color: ${({ theme }) => theme.colors.gray300};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  transition: all ${({ theme }) => theme.transitions.fast};
  text-decoration: none;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }
`;

export default function Footer() {
  return (
    <FooterWrapper role="contentinfo">
      <FooterContainer>
        <FooterGrid>
          <FooterSection>
            <FooterLogo>
              <LogoIcon aria-hidden="true">L</LogoIcon>
              <LogoName>Lacrei Saúde</LogoName>
            </FooterLogo>
            <FooterDescription>
              Cuidado de saúde inclusivo e acolhedor para a comunidade LGBTQIA+.
              Cada pessoa merece se sentir segura ao buscar atendimento.
            </FooterDescription>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Navegação</FooterTitle>
            <FooterLinkList role="list">
              <li>
                <FooterLink href="/">Início</FooterLink>
              </li>
              <li>
                <FooterLink href="/quem-somos">Quem Somos</FooterLink>
              </li>
              <li>
                <FooterLink href="/quem-somos#contato">Buscar Cuidado</FooterLink>
              </li>
            </FooterLinkList>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Recursos</FooterTitle>
            <FooterLinkList role="list">
              <li>
                <FooterLink href="/quem-somos#faq">Perguntas Frequentes</FooterLink>
              </li>
              <li>
                <FooterLink href="/quem-somos#contato">Fale Conosco</FooterLink>
              </li>
            </FooterLinkList>
          </FooterSection>
        </FooterGrid>

        <Divider />

        <FooterBottom>
          <Copyright>
            &copy; {new Date().getFullYear()} Lacrei Saúde. Todos os direitos reservados.
          </Copyright>
          <SocialLinks>
            <SocialLink
              href="https://www.instagram.com/lacaboratorio/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Lacrei Saúde"
            >
              IG
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/company/lacreisaude/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn da Lacrei Saúde"
            >
              IN
            </SocialLink>
          </SocialLinks>
        </FooterBottom>
      </FooterContainer>
    </FooterWrapper>
  );
}
