export interface SiteConfig {
  templateId?: 'classic' | 'ecommerce';
  siteName: string;
  siteDomain: string;
  tagline: string;
  description: string;
  contactEmail: string;
  // Métadonnées SEO prioritaires (optimisation mot-clé "Meilleur", sans branding)
  primaryKeyword?: string;
  homeSeoTitle?: string;
  homeH1?: string;
  homeTagline?: string;
  homeDescription?: string;
  store?: {
    eyebrow?: string;
    heroImage?: string;
    heroBadges?: string[];
    cartLabel?: string;
    favLabel?: string;
    favShort?: string;
    guideHubTitle?: string;
    guideHubSubtitle?: string;
  };
  affiliate: {
    amazonTag: string;
    disclaimer: string;
  };
  theme: {
    primaryColor: string;
    primaryHoverColor: string;
    accentColor: string;
  };
  features?: {
    objectiveRatings?: boolean;
    exitIntent?: boolean;
  };
}

const defaultDomain = "https://meilleur-batterie-lithium-camping-car.fr";
const envDomain = typeof process !== 'undefined' ? process.env?.SITE_URL : undefined;
const resolvedDomain = (envDomain ? (envDomain.startsWith('http') ? envDomain : 'https://' + envDomain) : defaultDomain).replace(/\/$/, '');
const resolvedHost = resolvedDomain.replace(/^https?:\/\//, '');

export const siteConfig: SiteConfig = {
  templateId: "classic",
  siteName: "Lithium Camping-Car Lab",
  siteDomain: resolvedDomain,
  tagline: "Comparatifs indépendants et guides d'achat pour l'autonomie électrique en camping-car",
  description: "Trouvez la meilleure batterie lithium LiFePO4 pour votre camping-car grâce à nos comparatifs indépendants : 100Ah, 200Ah, sous siège et chargeurs DC-DC.",
  contactEmail: "contact@" + resolvedHost,
  primaryKeyword: "Meilleur batterie lithium camping car",
  homeSeoTitle: "Meilleur batterie lithium camping car : Comparatif, Tests & Guide",
  homeH1: "Meilleur batterie lithium camping car",
  homeTagline: "Comparatifs indépendants et guides d'achat pour l'autonomie électrique en camping-car",
  homeDescription: "Trouvez la meilleure batterie lithium LiFePO4 pour votre camping-car grâce à nos comparatifs indépendants : 100Ah, 200Ah, sous siège et chargeurs DC-DC.",
  affiliate: {
    amazonTag: "amazonwp0b-21",
    disclaimer: "En tant que Partenaire Amazon, ce site réalise un bénéfice sur les achats remplissant les conditions requises, sans surcoût pour vous."
  },
  theme: {
    primaryColor: "#0F4C5C",
    primaryHoverColor: "#09333E",
    accentColor: "#D97706"
  },
  features: {
    objectiveRatings: true
  }
};
