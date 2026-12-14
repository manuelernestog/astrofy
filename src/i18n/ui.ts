import { FiExternalLink } from "react-icons/fi";

export const languages = {
  en: "English",
  es: "Español",
};

export const defaultLang = "en";

export const ui = {
  en: {
    "my-projects": "My Projects",
    header: "Roberto Reyes's Portfolio",
    featured: "Featured Projects",
    "site.title": "Roberto Reyes | Web Engineer, Educator & UX Researcher",
    "site.description": `Web engineer and educator in Germany with 5+ years of experience building Web products. I have a master's degree in Human-Computer Interaction, and I love teaching.`,
    "toggle-sidebar": "Toggle Sidebar",
    "profile-photo-alt": "A photo of Roberto Reyes",
    linkedin: "My LinkedIn Profile",
    github: "My GitHub Profile",
    "ko-fi": "Support me on Ko-fi",
    "skip-to-content": "Skip to main content",
  },
  es: {
    "my-projects": "Mis Proyectos",
    header: "Portafolio de Roberto Reyes",
    featured: "Proyectos Destacados",
    "site.title": "Roberto Reyes | Ingeniero Web, Educador e Investigador UX",
    "site.description": `Ingeniero web y educador en Alemania con más de 5 años de experiencia en productos web. Tengo una maestría en Interacción Humano-Computadora, y amo la enseñanza.`,
    "toggle-sidebar": "Alternar barra lateral",
    "profile-photo-alt": "Una foto de Roberto Reyes",
    linkedin: "Mi perfil de LinkedIn",
    github: "Mi perfil de GitHub",
    "ko-fi": "Apóyame en Ko-fi",
    "skip-to-content": "Saltar al contenido principal",
  },
} as const;

export const showDefaultLang = false;

export type SidebarLink = {
  id: string;
  href: string;
  text: string;
  icon?: React.ComponentType;
  external?: boolean;
  useRawPath?: boolean;
};

const englishSidebarLinks: SidebarLink[] = [
  { id: "home", href: "/", text: "Home" },
  { id: "about", href: "/about", text: "About Me" },
  { id: "projects", href: "/projects", text: "Projects" },
  { id: "cv", href: "/cv", text: "Resumé" },
  {
    id: "blog",
    href: "https://blog.robruizr.dev/",
    text: "Blog",
    icon: FiExternalLink,
    external: true,
  },
  {
    id: "es",
    href: "/es/",
    text: "Cambiar a Español 🇲🇽",
    useRawPath: true,
  },
];

const spanishSidebarLinks: SidebarLink[] = [
  { id: "home", href: "/", text: "Inicio" },
  { id: "about", href: "/about", text: "Sobre Mí" },
  { id: "projects", href: "/projects", text: "Proyectos" },
  { id: "cv", href: "/cv", text: "Mi CV" },
  {
    id: "blog",
    href: "https://blog.robruizr.dev/",
    text: "Blog (inglés)",
    icon: FiExternalLink,
    external: true,
  },
  {
    id: "en",
    href: "/",
    text: "Switch to English 🇬🇧",
    useRawPath: true,
  },
];

export const sidebarLinks = {
  en: englishSidebarLinks,
  es: spanishSidebarLinks,
};
