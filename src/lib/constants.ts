/** Enlace de WhatsApp: reemplaza el numero por el tuyo (codigo pais sin +). */
export const WHATSAPP_NUMBER = "5491112345678";
export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hola Ignacio, quiero consultar por un proyecto web. Podemos hablar?",
);
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export const EMAIL = "hola@devstudio.dev";

export const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#portfolio", label: "Casos" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#contacto", label: "Contacto" },
] as const;
