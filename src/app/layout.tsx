import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import StyledComponentsRegistry from '@/lib/registry';
import ThemeWrapper from '@/lib/ThemeWrapper';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-nunito',
});

export const metadata: Metadata = {
  title: {
    default: 'Lacrei Saúde — Cuidado Inclusivo para a Comunidade LGBTQIA+',
    template: '%s | Lacrei Saúde',
  },
  description:
    'Plataforma de saúde inclusiva que conecta a comunidade LGBTQIA+ a profissionais de saúde capacitados para oferecer atendimento acolhedor e seguro.',
  keywords: ['saúde LGBTQIA+', 'atendimento inclusivo', 'Lacrei Saúde', 'saúde mental', 'consultas'],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Lacrei Saúde',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={nunito.variable}>
      <body className={nunito.className}>
        <StyledComponentsRegistry>
          <ThemeWrapper>
            <Header />
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </ThemeWrapper>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
