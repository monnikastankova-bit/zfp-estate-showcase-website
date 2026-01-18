// Project seed data - ZFP Estate
// All content from specification - NO improvisation

import merunkovaImg1 from "@/assets/projects/merunkova-1.png";
import merunkovaImg2 from "@/assets/projects/merunkova-2.png";
import zlateNavrsiImg1 from "@/assets/projects/zlate-navrsi-1.png";
import zlateNavrsiImg2 from "@/assets/projects/zlate-navrsi-2.png";
import panskaVodaImg1 from "@/assets/projects/panska-voda-1.png";
import panskaVodaImg2 from "@/assets/projects/panska-voda-2.png";
import postornaImg from "@/assets/projects/postorna-new.png";

export type ProjectType = "rezidencni" | "investicni" | "akvizicni" | "elite" | "pripravovany";
export type ProjectStatus = "pripravovany" | "ve_vystavbe" | "dokonceny" | "realizace_prodej";

export interface ProjectInfoCard {
  label: string;
  value: string;
}

export interface ProjectFeatureCard {
  icon?: string;
  title: string;
  description?: string;
}

export interface ProjectDetailContent {
  intro?: string;
  infoCards?: ProjectInfoCard[];
  featureCards?: ProjectFeatureCard[];
}

export interface Project {
  id: string;
  nazev: string;
  slug: string;
  typ_projektu: ProjectType;
  mesto: string;
  region: string;
  zeme: string;
  gps_lat: number;
  gps_lng: number;
  kratky_popis: string;
  detailni_popis: {
    prehled: string;
    lokalita: string;
    koncept?: string;
    bydleni?: string;
    investice?: string;
  };
  // New structured content for card-based layouts
  strukturovany_obsah?: {
    prehled?: ProjectDetailContent;
    lokalita?: ProjectDetailContent;
    koncept?: ProjectDetailContent;
    bydleni?: ProjectDetailContent;
    investice?: ProjectDetailContent;
  };
  stav_projektu: ProjectStatus;
  // Unified status display - single source of truth
  statusPrimary: string;
  statusSecondary?: string | null;
  web_projektu?: string;
  galerie: string[];
  coverImage: string;
  barva_pinu: string;
  // Image focal point for consistent cropping (e.g., "50% 35%")
  imageFocalPoint?: string;
  // Featured project flag
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "1",
    nazev: "Rezidence Meruňková",
    slug: "rezidence-merunkova",
    typ_projektu: "rezidencni",
    mesto: "Hradec Králové",
    region: "Královéhradecký kraj",
    zeme: "Česká republika",
    gps_lat: 50.2223067,
    gps_lng: 15.8010792,
    kratky_popis: "Nízkoenergetické byty v Hradci Králové na prodej. Projekt propojuje moderní bydlení s kompletním servisem ZFP Group.",
    detailni_popis: {
      prehled: "Nízkoenergetické byty v Hradci Králové na prodej. Projekt Rezidence Meruňková propojuje moderní bydlení s kompletním servisem ZFP Group – od výstavby až po financování.",
      lokalita: "Projekt se nachází v klidné části Hradce Králové – Plotiště nad Labem, ulice Meruňková.",
      koncept: "Seversky čistý styl s důrazem na nízkoenergetický standard a kvalitní dřevostavbu.",
      bydleni: "Prostorné balkony s dřevěnou podlahou, komora na patře, soukromé parkoviště.",
      investice: "Stabilní poptávka v Hradci Králové, nízkoenergetický standard pro dlouhodobou úsporu."
    },
    strukturovany_obsah: {
      prehled: {
        intro: "Nízkoenergetické byty v Hradci Králové na prodej. Projekt Rezidence Meruňková propojuje moderní bydlení s kompletním servisem ZFP Group – od výstavby až po financování.",
        infoCards: [
          { label: "Typ projektu", value: "Nízkoenergetické byty / rezidenční projekt" },
          { label: "Lokalita", value: "Hradec Králové – Plotiště nad Labem" },
          { label: "Konstrukce", value: "Dřevostavba (certifikace, důraz na kvalitu)" },
          { label: "Komfort", value: "Prostorné balkony s dřevěnou podlahou" },
          { label: "Zázemí", value: "Komora na patře + soukromé parkoviště" },
          { label: "Vzorový byt", value: "Interiér ve spolupráci s KARE Design" }
        ],
        featureCards: [
          { title: "Dům A", description: "Prodáno (kolaudace proběhla)" },
          { title: "Dům B", description: "Výstavba / kolaudace začátek 2026" },
          { title: "Domy C, D", description: "Plánované etapy (omezené jednotky)" }
        ]
      },
      lokalita: {
        intro: "Vše důležité do 10 minut",
        featureCards: [
          { icon: "tree", title: "Klidná lokalita", description: "Mimo hlavní ruch, nové rodinné domy v okolí" },
          { icon: "building", title: "Služby na místě", description: "Obchody, restaurace, MHD" },
          { icon: "map-pin", title: "Dostupnost", description: "Rychlé napojení (D11, nádraží, centrum)" },
          { icon: "home", title: "Rodiny a zázemí", description: "Školy/školky a zdravotní péče v dosahu" }
        ],
        infoCards: [
          { label: "Praktický lékař", value: "Ordinace Meruňková ~4 min pěšky" },
          { label: "ZŠ a MŠ", value: "~10 min pěšky" },
          { label: "Supermarket", value: "~8 min pěšky / ~3 min autem" },
          { label: "Zastávka MHD", value: "~3–6 min chůze" }
        ]
      },
      koncept: {
        featureCards: [
          { title: "Seversky čistý styl", description: "Moderní, nadčasový design" },
          { title: "Dřevostavba", description: "Rychlá výstavba, nízké tepelné ztráty" },
          { title: "Nízkoenergetický standard" },
          { title: "Kvalitní dozor a certifikace konstrukce" },
          { title: "Důraz na světlo a praktičnost" },
          { title: "Kompaktní domy s privátním parkováním" }
        ]
      },
      bydleni: {
        featureCards: [
          { title: "Prostorné balkony", description: "S dřevěnou podlahou" },
          { title: "Komora na patře", description: "U každého bytu" },
          { title: "Soukromé parkoviště", description: "U domu" },
          { title: "Různé dispozice", description: "Od menších po větší" },
          { title: "Vzorový byt", description: "Možnost prohlídky" },
          { title: "Klidné okolí", description: "Minimální provoz" }
        ]
      },
      investice: {
        featureCards: [
          { title: "Stabilní poptávka", description: "Po bydlení v Hradci Králové" },
          { title: "Nízkoenergetický standard", description: "Dlouhodobá úspora provozu" },
          { title: "Etapizace projektu", description: "Možnost vstupu v různých fázích" },
          { title: "Kombinace využití", description: "Vlastní bydlení i investice" },
          { title: "Kompletní servis", description: "Výstavba / prodej / financování" }
        ]
      }
    },
    stav_projektu: "realizace_prodej",
    statusPrimary: "Realizováno",
    statusSecondary: "Prodej posledních jednotek",
    web_projektu: "https://www.rezidencemerunkova.cz",
    galerie: [merunkovaImg1, merunkovaImg2],
    coverImage: merunkovaImg1,
    barva_pinu: "#C4A052",
    imageFocalPoint: "50% 40%"
  },
  {
    id: "2",
    nazev: "Pod Zlatým návrším",
    slug: "pod-zlatym-navrsim",
    typ_projektu: "investicni",
    mesto: "Špindlerův Mlýn",
    region: "Královéhradecký kraj",
    zeme: "Česká republika",
    gps_lat: 50.71471777152262,
    gps_lng: 15.580198691930073,
    kratky_popis: "Prémiové horské apartmány v srdci Krkonoš propojující architekturu, krajinu a investiční potenciál.",
    detailni_popis: {
      prehled: "Prémiový horský rezidenční a investiční projekt v srdci Krkonoš.",
      lokalita: "Lokalita Labská ve Špindlerově Mlýně patří k vyhledávaným oblastem díky své dostupnosti a celoročnímu využití.",
      bydleni: "Dispoziční řešení apartmánů reflektuje potřeby horského provozu.",
      investice: "Projekt kombinuje možnost vlastního užívání s investičním potenciálem."
    },
    strukturovany_obsah: {
      prehled: {
        intro: "Prémiový horský rezidenční a investiční projekt v srdci Krkonoš.",
        infoCards: [
          { label: "Typ projektu", value: "Prémiové horské apartmány" },
          { label: "Lokalita", value: "Špindlerův Mlýn – Labská" },
          { label: "Charakter", value: "Rezidenční & investiční" },
          { label: "Stav", value: "Připravovaný" }
        ]
      },
      lokalita: {
        featureCards: [
          { icon: "mountain", title: "Hory & příroda", description: "Přímý kontakt s krkonošskou krajinou" },
          { icon: "snowflake", title: "Zimní sezóna", description: "Bezprostřední blízkost lyžařských areálů" },
          { icon: "sun", title: "Letní aktivity", description: "Turistika, cyklistika, relax" },
          { icon: "map-pin", title: "Dostupnost", description: "Stabilní infrastruktura a dostupnost" }
        ]
      },
      koncept: {
        featureCards: [
          { title: "Citlivé zasazení do krajiny" },
          { title: "Přírodní materiály" },
          { title: "Práce se světlem" },
          { title: "Nadčasový horský design" },
          { title: "Klid a soukromí" },
          { title: "Dlouhodobá udržitelnost" }
        ]
      },
      bydleni: {
        featureCards: [
          { title: "Promyšlené dispozice" },
          { title: "Dostatek denního světla" },
          { title: "Kvalitní materiálové standardy" },
          { title: "Komfort pro krátkodobý i dlouhodobý pobyt" },
          { title: "Soukromí a funkční zázemí" }
        ]
      },
      investice: {
        featureCards: [
          { title: "Dlouhodobě silná lokalita" },
          { title: "Omezená nová výstavba v Krkonoších" },
          { title: "Potenciál růstu hodnoty" },
          { title: "Kombinace osobního užívání a výnosu" }
        ]
      }
    },
    stav_projektu: "dokonceny",
    statusPrimary: "Dokončeno",
    statusSecondary: "Prodej posledních jednotek",
    web_projektu: "https://www.podzlatymnavrsim.cz",
    galerie: [zlateNavrsiImg1, zlateNavrsiImg2],
    coverImage: zlateNavrsiImg1,
    barva_pinu: "#D4AF37",
    imageFocalPoint: "50% 45%"
  },
  {
    id: "3",
    nazev: "Panská Voda",
    slug: "panska-voda",
    typ_projektu: "pripravovany",
    mesto: "Číměř",
    region: "Jihočeský kraj",
    zeme: "Česká republika",
    gps_lat: 49.062064783993236,
    gps_lng: 15.118309286276382,
    kratky_popis: "Rezidenční projekt zasazený do přírody s respektem ke krajině a klidovému charakteru lokality.",
    detailni_popis: {
      prehled: `Panská Voda je rezidenční a rekreační projekt zasazený do krajiny České Kanady.`,
      lokalita: "Česká Kanada nabízí jedinečnou kombinaci přírody, ticha a dostupnosti.",
      koncept: "Důležitou roli hraje práce s krajinou – orientace objektů, výhledy, soukromí.",
      investice: "Panská Voda je určena klientům, kteří hledají klidový produkt s dlouhodobou perspektivou."
    },
    stav_projektu: "pripravovany",
    statusPrimary: "Připravovaný",
    statusSecondary: null,
    galerie: [panskaVodaImg1, panskaVodaImg2],
    coverImage: panskaVodaImg1,
    barva_pinu: "#8B7355",
    imageFocalPoint: "50% 50%"
  },
  {
    id: "4",
    nazev: "Poštorná",
    slug: "postorna",
    typ_projektu: "pripravovany",
    mesto: "Břeclav",
    region: "Jihomoravský kraj",
    zeme: "Česká republika",
    gps_lat: 48.74920280901082,
    gps_lng: 16.86982133147358,
    kratky_popis: "Připravovaný rezidenční projekt na jižní Moravě propojující moderní bydlení s charakterem regionu.",
    detailni_popis: {
      prehled: `Projekt Poštorná v Charvátské Nové Vsi je připravovaný rezidenční záměr.`,
      lokalita: "Charvátská Nová Ves je stabilní rezidenční lokalita v rámci Břeclavi.",
      koncept: "Navrhované objekty pracují s moderními principy bydlení.",
      investice: "Projekt je ve fázi přípravy."
    },
    stav_projektu: "pripravovany",
    statusPrimary: "Připravovaný",
    statusSecondary: null,
    galerie: [postornaImg],
    coverImage: postornaImg,
    barva_pinu: "#A0522D",
    imageFocalPoint: "50% 35%",
    featured: true
  }
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(p => p.slug === slug);
};

export const getProjectsByType = (type: ProjectType): Project[] => {
  return projects.filter(p => p.typ_projektu === type);
};

export const getProjectsByStatus = (status: ProjectStatus): Project[] => {
  return projects.filter(p => p.stav_projektu === status);
};

// CZ labels (master source) - will be translated via useT
export const statusLabels: Record<ProjectStatus, string> = {
  pripravovany: "Připravovaný",
  ve_vystavbe: "Ve výstavbě",
  dokonceny: "Dokončený",
  realizace_prodej: "Prodej posledních jednotek"
};

export const typeLabels: Record<ProjectType, string> = {
  rezidencni: "Rezidenční",
  investicni: "Investiční",
  akvizicni: "Akviziční",
  elite: "Elite",
  pripravovany: "Připravovaný"
};

// Fallback functions for non-translated contexts
export const getStatusLabel = (status: ProjectStatus): string => {
  return statusLabels[status];
};

export const getTypeLabel = (type: ProjectType): string => {
  return typeLabels[type];
};
