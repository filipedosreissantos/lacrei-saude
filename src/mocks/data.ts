export interface Professional {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  location: string;
  avatar: string;
}

export interface ServiceInfo {
  id: string;
  icon: string;
  title: string;
  description: string;
  details: string;
}

export interface Testimonial {
  id: string;
  name: string;
  content: string;
  role: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const professionals: Professional[] = [
  {
    id: '1',
    name: 'Dra. Ana Beatriz',
    specialty: 'Clínica Geral',
    rating: 4.9,
    location: 'São Paulo, SP',
    avatar: '👩‍⚕️',
  },
  {
    id: '2',
    name: 'Dr. Carlos Eduardo',
    specialty: 'Psicologia',
    rating: 4.8,
    location: 'Rio de Janeiro, RJ',
    avatar: '👨‍⚕️',
  },
  {
    id: '3',
    name: 'Dra. Mariana Silva',
    specialty: 'Endocrinologia',
    rating: 5.0,
    location: 'Belo Horizonte, MG',
    avatar: '👩‍⚕️',
  },
];

export const services: ServiceInfo[] = [
  {
    id: '1',
    icon: '🩺',
    title: 'Consultas Inclusivas',
    description:
      'Profissionais capacitados para atender com respeito e acolhimento a comunidade LGBTQIA+.',
    details:
      'Nossa rede conta com profissionais treinados em saúde LGBTQIA+, garantindo atendimento sem preconceito. Todas as consultas seguem protocolos de acolhimento que respeitam identidade de gênero e orientação sexual.',
  },
  {
    id: '2',
    icon: '🧠',
    title: 'Saúde Mental',
    description:
      'Apoio psicológico especializado para questões de identidade, transição e bem-estar emocional.',
    details:
      'Contamos com psicólogos e psiquiatras com experiência em acolhimento LGBTQIA+, oferecendo terapia individual e em grupo. O suporte abrange desde questões de identidade de gênero até ansiedade e depressão.',
  },
  {
    id: '3',
    icon: '💊',
    title: 'Acompanhamento Hormonal',
    description:
      'Endocrinologistas experientes para acompanhamento seguro de terapia hormonal.',
    details:
      'Processo de hormonização com acompanhamento médico contínuo, incluindo exames regulares que garantem segurança e eficácia do tratamento, sempre respeitando o ritmo de cada pessoa.',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Alex R.',
    content:
      'Pela primeira vez me senti acolhido em uma consulta médica. A Lacrei mudou minha relação com a saúde.',
    role: 'Paciente',
  },
  {
    id: '2',
    name: 'Fernanda M.',
    content:
      'Encontrei profissionais que realmente entendem minhas necessidades. Recomendo para toda a comunidade.',
    role: 'Paciente',
  },
  {
    id: '3',
    name: 'Dr. Rafael T.',
    content:
      'Participar da rede Lacrei me tornou um profissional melhor. O treinamento é excepcional.',
    role: 'Profissional parceiro',
  },
];

export const faqItems: FAQItem[] = [
  {
    question: 'O que é a Lacrei Saúde?',
    answer:
      'A Lacrei Saúde é uma plataforma que conecta a comunidade LGBTQIA+ a profissionais de saúde capacitados para oferecer atendimento acolhedor, seguro e livre de discriminação.',
  },
  {
    question: 'Como encontro um profissional?',
    answer:
      'Você pode buscar profissionais por especialidade e localização diretamente em nossa plataforma. Todos os profissionais passam por um processo de capacitação em saúde LGBTQIA+.',
  },
  {
    question: 'O serviço é gratuito?',
    answer:
      'A busca por profissionais é gratuita. Os valores das consultas variam de acordo com cada profissional. Trabalhamos para ampliar o acesso a atendimento de qualidade.',
  },
  {
    question: 'Meus dados estão seguros?',
    answer:
      'Sim, a privacidade é nossa prioridade. Utilizamos os mais altos padrões de segurança para proteger suas informações pessoais e de saúde, em conformidade com a LGPD.',
  },
  {
    question: 'Como um profissional pode se cadastrar?',
    answer:
      'Profissionais de saúde podem se cadastrar em nossa plataforma e passar por nosso programa de capacitação. Buscamos profissionais comprometidos com o atendimento inclusivo.',
  },
];

// Simulated API fetch functions
export async function fetchProfessionals(): Promise<Professional[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return professionals;
}

export async function fetchServices(): Promise<ServiceInfo[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return services;
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return testimonials;
}

export async function fetchFAQ(): Promise<FAQItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return faqItems;
}
