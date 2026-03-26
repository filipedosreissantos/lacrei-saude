import type { Metadata } from 'next';
import QuemSomosClient from './QuemSomosClient';

export const metadata: Metadata = {
  title: 'Quem Somos',
  description:
    'Conheça a Lacrei Saúde: nossa missão, valores e histórico de soluções inclusivas para a comunidade LGBTQIA+.',
};

export default function QuemSomos() {
  return <QuemSomosClient />;
}
