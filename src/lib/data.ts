import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Globe,
  LayoutTemplate,
  ShoppingCart,
  Sparkles,
  Workflow,
} from "lucide-react";

export type ServiceItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: ServiceItem[] = [
  {
    title: "Desarrollo web a medida",
    description:
      "Sitios y aplicaciones con arquitectura clara, codigo mantenible y una base tecnica lista para crecer con tu negocio.",
    icon: Globe,
  },
  {
    title: "Landing pages de conversion",
    description:
      "Paginas enfocadas en vender mejor, con mensajes claros, ritmo visual cuidado y una experiencia veloz desde el primer scroll.",
    icon: LayoutTemplate,
  },
  {
    title: "Ecommerce escalable",
    description:
      "Tiendas online optimizadas para mostrar, vender y administrar productos con una experiencia de compra simple y confiable.",
    icon: ShoppingCart,
  },
  {
    title: "Automatizacion de procesos",
    description:
      "Integraciones entre herramientas, formularios, CRMs y APIs para reducir tareas manuales y mejorar tiempos de respuesta.",
    icon: Workflow,
  },
  {
    title: "Sistemas internos y dashboards",
    description:
      "Paneles y herramientas de gestion con foco en operacion, orden y lectura rapida de datos para equipos que necesitan eficiencia.",
    icon: Sparkles,
  },
  {
    title: "IA y agentes utiles",
    description:
      "Asistentes, flujos con IA y experiencias conversacionales conectadas a procesos reales para atencion, soporte y ventas.",
    icon: Bot,
  },
];

export const benefits = [
  {
    title: "Webs ultrarapidas",
    description: "Carga agil, imagenes optimizadas y una experiencia que se siente inmediata desde el primer segundo.",
  },
  {
    title: "Responsive real",
    description: "Interfaces cuidadas en mobile, tablet y desktop para que tu marca se vea bien en cualquier pantalla.",
  },
  {
    title: "SEO tecnico",
    description: "Estructura semantica, metadatos y buenas practicas para mejorar visibilidad y facilitar indexacion.",
  },
  {
    title: "Base escalable",
    description: "Componentes reutilizables y una estructura ordenada para sumar nuevas funciones sin rehacer todo.",
  },
  {
    title: "Automatizacion util",
    description: "Procesos mas simples, menos tareas repetidas y flujos conectados que le ahorran tiempo a tu negocio.",
  },
];

export type PortfolioProject = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    title: "Pulse Analytics",
    description: "Dashboard SaaS con metricas en tiempo real, visualizacion clara y una interfaz enfocada en lectura rapida.",
    tags: ["Next.js", "TypeScript", "Dashboard"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Dashboard con graficos y paneles de analitica",
  },
  {
    title: "North Commerce",
    description: "Ecommerce headless con catalogo dinamico, checkout optimizado y una experiencia pensada para conversion.",
    tags: ["React", "Stripe", "Ecommerce"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Experiencia de compra online en tienda moderna",
  },
  {
    title: "Aurora Bank",
    description: "Landing institucional con narrativa visual, animaciones suaves y foco fuerte en confianza y rendimiento.",
    tags: ["Landing", "Motion", "SEO"],
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Aplicacion financiera mostrada en un telefono",
  },
  {
    title: "Flowdesk",
    description: "Sistema interno para tickets, notificaciones y seguimiento operativo con interfaz limpia y ordenada.",
    tags: ["Sistema", "WebSockets", "API"],
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Persona trabajando con codigo en una laptop",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  image: string;
  imageAlt: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Marina Costa",
    role: "CEO",
    company: "Estudio Costa",
    quote:
      "Pasamos de una pagina correcta a una landing que transmitia valor de verdad. Mejoro la claridad del mensaje y la conversion.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    imageAlt: "Retrato de Marina Costa",
  },
  {
    name: "Lucas Mendez",
    role: "Founder",
    company: "North Commerce",
    quote:
      "El proyecto se sintio ordenado desde el primer dia. Hubo criterio de producto, muy buena ejecucion y atencion al detalle.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    imageAlt: "Retrato de Lucas Mendez",
  },
  {
    name: "Valentina Ruiz",
    role: "Product Lead",
    company: "Pulse Analytics",
    quote:
      "Necesitabamos una base solida para escalar y eso fue exactamente lo que recibimos. Codigo prolijo, tiempos claros y buen criterio visual.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
    imageAlt: "Retrato de Valentina Ruiz",
  },
];
