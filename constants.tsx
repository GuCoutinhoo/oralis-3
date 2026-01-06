
import React from 'react';
import { 
  Stethoscope, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  Smartphone,
  CheckCircle2,
  HeartPulse,
  Award,
  Zap,
  Cpu,
  Microscope,
  Scan
} from 'lucide-react';
import { ServiceItem, DifferentialItem, TestimonialItem } from './types';

export const WHATSAPP_LINK = "https://wa.me/5511999999999";

// Cor Teal 600 para ícones: #0d9488
const ICON_COLOR = "#0d9488";

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: '1',
    title: 'Scanner 3D iTero',
    description: 'Adeus às moldagens desconfortáveis. Mapeamento digital completo em minutos.',
    icon: <Scan className="w-6 h-6" style={{ color: ICON_COLOR }} />
  },
  {
    id: '2',
    title: 'Planejamento Digital',
    description: 'Veja o resultado final do seu sorriso antes mesmo de começar o tratamento.',
    icon: <Cpu className="w-6 h-6" style={{ color: ICON_COLOR }} />
  },
  {
    id: '3',
    title: 'Microscopia Clínica',
    description: 'Máxima precisão em procedimentos minimamente invasivos e conservadores.',
    icon: <Microscope className="w-6 h-6" style={{ color: ICON_COLOR }} />
  },
  {
    id: '4',
    title: 'Sedação Consciente',
    description: 'Experiência 100% sem dor e sem ansiedade para pacientes com fobia.',
    icon: <Zap className="w-6 h-6" style={{ color: ICON_COLOR }} />
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'implantes',
    title: 'Implantes Guiados',
    description: 'Cirurgias planejadas por computador com cortes milimétricos e recuperação ultra rápida.',
    icon: <Stethoscope className="w-8 h-8" style={{ color: ICON_COLOR }} />
  },
  {
    id: 'alinhadores',
    title: 'Invisalign® Diamond',
    description: 'Nível máximo de excelência em alinhadores transparentes com a tecnologia SmartTrack.',
    icon: <Sparkles className="w-8 h-8" style={{ color: ICON_COLOR }} />
  },
  {
    id: 'clareamento',
    title: 'Laser Bio-Ativo',
    description: 'Clareamento de consultório com laser frio, eliminando a sensibilidade pós-operatória.',
    icon: <HeartPulse className="w-8 h-8" style={{ color: ICON_COLOR }} />
  },
  {
    id: 'facetas',
    title: 'Lentes de Contato E.Max',
    description: 'Porcelanas ultra finas reforçadas por dissilicato de lítio para naturalidade absoluta.',
    icon: <CheckCircle2 className="w-8 h-8" style={{ color: ICON_COLOR }} />
  },
  {
    id: 'protese',
    title: 'Reabilitação Oral 4K',
    description: 'Próteses desenhadas em CAD/CAM com fidelidade microscópica à sua mordida.',
    icon: <Award className="w-8 h-8" style={{ color: ICON_COLOR }} />
  },
  {
    id: 'periodontia',
    title: 'Plástica Gengival',
    description: 'Refinamento do arco gengival com laser para um sorriso perfeitamente harmônico.',
    icon: <ShieldCheck className="w-8 h-8" style={{ color: ICON_COLOR }} />
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: '1',
    name: 'Roberto Silva',
    initials: 'RS',
    rating: 5,
    text: 'A tecnologia da clínica é surreal. Fiz o escaneamento e vi meu novo sorriso na hora. O atendimento via WhatsApp é nota 10.'
  },
  {
    id: '2',
    name: 'Ana Claudia',
    initials: 'AC',
    rating: 5,
    text: 'Procurei a clínica para o Invisalign e fiquei impressionada com o padrão. Tudo muito limpo, moderno e profissional.'
  },
  {
    id: '3',
    name: 'Marcelo Costa',
    initials: 'MC',
    rating: 5,
    text: 'Melhor experiência odontológica da vida. Procedimento indolor e equipe extremamente técnica.'
  }
];

export const GALLERY_CASES = [
  {
    id: '1',
    category: 'Lentes de Contato',
    title: 'Transformação Estética',
    imageBefore: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400',
    imageAfter: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '2',
    category: 'Implantes',
    title: 'Reabilitação Funcional',
    imageBefore: 'https://images.unsplash.com/photo-1445527815219-ecbfec67492e?auto=format&fit=crop&q=80&w=400',
    imageAfter: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=400'
  }
];
