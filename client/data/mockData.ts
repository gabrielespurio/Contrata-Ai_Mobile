export interface Job {
  id: string;
  title: string;
  category: string;
  description: string;
  location: string;
  price?: string;
  createdAt: string;
  clientId: string;
  clientName: string;
  urgent?: boolean;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  jobCategory: string;
  status: "pending" | "accepted" | "rejected";
  appliedAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const categories: Category[] = [
  { id: "1", name: "Mecanico", icon: "tool" },
  { id: "2", name: "Jardinagem", icon: "scissors" },
  { id: "3", name: "Borracheiro", icon: "circle" },
  { id: "4", name: "Eletricista", icon: "zap" },
  { id: "5", name: "Pintor", icon: "edit-3" },
  { id: "6", name: "Limpeza", icon: "droplet" },
  { id: "7", name: "Encanador", icon: "droplet" },
  { id: "8", name: "Pedreiro", icon: "home" },
];

export const mockJobs: Job[] = [
  {
    id: "1",
    title: "Garçom no Sábado",
    category: "Atendimento",
    description: "Descrição: Garçom em restaurante no sábado de noite das 18h as 23h",
    location: "São Paulo, SP",
    price: "R$ 150,00",
    createdAt: "2025-01-28",
    clientId: "c1",
    clientName: "Restaurante Bom Sabor",
    urgent: true,
  },
  {
    id: "2",
    title: "Garçom no Sábado",
    category: "Atendimento",
    description: "Descrição: Garçom em restaurante no sábado de noite das 19h as 23h",
    location: "Rio de Janeiro, RJ",
    price: "R$ 180,00",
    createdAt: "2025-01-27",
    clientId: "c2",
    clientName: "Bar do João",
  },
  {
    id: "3",
    title: "Eletricista Residencial",
    category: "Eletricista",
    description: "Precisamos de eletricista para instalação de tomadas e interruptores em apartamento",
    location: "São Paulo, SP",
    price: "R$ 300,00",
    createdAt: "2025-01-26",
    clientId: "c3",
    clientName: "Maria Silva",
  },
  {
    id: "4",
    title: "Jardineiro para Condomínio",
    category: "Jardinagem",
    description: "Manutenção de jardim em condomínio residencial, duas vezes por semana",
    location: "Campinas, SP",
    price: "R$ 800,00/mês",
    createdAt: "2025-01-25",
    clientId: "c4",
    clientName: "Condomínio Verde",
  },
  {
    id: "5",
    title: "Pintor para Apartamento",
    category: "Pintor",
    description: "Pintura completa de apartamento de 2 quartos, incluindo sala e cozinha",
    location: "Belo Horizonte, MG",
    price: "R$ 2.500,00",
    createdAt: "2025-01-24",
    clientId: "c5",
    clientName: "Carlos Oliveira",
  },
];

export const mockScheduledServices = [
  {
    id: "s1",
    title: "Tech Think Consultoria",
    date: "Sexta, Julho",
    time: "9",
    status: "confirmed",
  },
];
