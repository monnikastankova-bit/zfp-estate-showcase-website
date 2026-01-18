// ============= NEW PROJECT DATA STRUCTURE =============
// This is the new format for project detail pages
// GPS coordinates are stored but NEVER displayed in UI

import type { IconKey } from "@/components/Icon";

import panskaVodaImg1 from "@/assets/projects/panska-voda-1.png";
import panskaVodaImg2 from "@/assets/projects/panska-voda-2.png";

// Panská Voda gallery images
import letniKuchyneImg from "@/assets/projects/panska-voda/letni-kuchyne.jpg";
import ohnisteImg from "@/assets/projects/panska-voda/ohniste.jpg";

// Poštorná images
import postornaHeroImg from "@/assets/projects/postorna-main.png";

export type ProjectStatusV2 = "Připravovaný" | "Dokončeno" | "Realizováno" | "Prodej posledních jednotek";

export type ProjectTabKey =
  | "prehled"
  | "lokalita"
  | "koncept"
  | "bydleni"
  | "investice"
  | "galerie"
  | "mapa"
  | "zajem";

export type FeatureCardData = {
  title: string;
  desc?: string;
  icon: IconKey;
};

export type BlockRichText = { type: "richText"; text: string };
export type BlockCards = { type: "cards"; columns?: 2 | 3 | 4; items: FeatureCardData[] };
export type BlockQuote = { type: "quote"; quote: string; by?: string };
export type BlockGalleryPlaceholders = { type: "galleryPlaceholders"; groups: { title: string; count: number }[] };
export type BlockGalleryImages = { type: "galleryImages"; title: string; images: string[] };
export type BlockContactPerson = { type: "contactPerson"; name: string; email: string; phone: string; website?: string };
export type BlockInterestForm = { type: "interestForm"; subject: string; toEmail: string; allowAttachments?: boolean };
export type BlockSinglePinMap = { type: "singlePinMap"; pinId: string };

export type ProjectBlock =
  | BlockRichText
  | BlockCards
  | BlockQuote
  | BlockGalleryPlaceholders
  | BlockGalleryImages
  | BlockContactPerson
  | BlockInterestForm
  | BlockSinglePinMap;

export type ProjectSection = {
  key: ProjectTabKey;
  label: string;            // label in top project menu
  heading?: string;         // big section heading
  lead?: string;            // intro text
  blocks?: ProjectBlock[];
};

export type MapPin = {
  id: string;
  lat: number;
  lng: number;
  label: string;
};

export type ProjectV2 = {
  id: string;
  slug: string;
  name: string;
  status: ProjectStatusV2;
  isPublicGpsHidden: true;     // hard rule - never show coords in UI
  meta: {
    developer: string;
    investor: string;
    architect: string;
    totalArea: string;
    units: string;
  };
  mapPin: MapPin;
  coverImage: string;
  galleryImages: string[];
  sections: ProjectSection[];
};

export const projectsV2: ProjectV2[] = [
  {
    id: "panska-voda",
    slug: "panska-voda",
    name: "Rezidence Panská voda",
    status: "Připravovaný",
    isPublicGpsHidden: true,
    meta: {
      developer: "ZFP Estate s.r.o.",
      investor: "ZFP GROUP a.s.",
      architect: "Ján Strucla",
      totalArea: "24 402 m²",
      units: "12",
    },
    mapPin: {
      id: "pin-panska-voda",
      // TODO: fill real coords here. DO NOT show as text in UI.
      lat: 49.062064783993236,
      lng: 15.118309286276382,
      label: "Rezidence Panská voda",
    },
    coverImage: panskaVodaImg1,
    galleryImages: [panskaVodaImg1, panskaVodaImg2],
    sections: [
      {
        key: "prehled",
        label: "Přehled",
        heading: "PŘEHLED",
        lead:
          "Rezidence Panská voda vzniká v jedinečném prostředí přírodního parku Česká Kanada – v krajině, která si zachovala čistotu, intimitu a kouzlo.",
        blocks: [
          {
            type: "richText",
            text:
              "Vodní hladina, šum lesa a otevřený horizont přinášejí svobodu, jakou jinde nenajdete. Opravdový luxus vychází z harmonie s přírodou – prostor k nadechnutí, návratu k sobě a životnímu stylu.",
          },
          {
            type: "cards",
            columns: 3,
            items: [
              { title: "Celková plocha projektu", desc: "24 402 m²", icon: "sparkles" },
              { title: "Počet jednotek", desc: "12", icon: "building" },
              { title: "Architekt", desc: "Ján Strucla", icon: "award" },
              { title: "Developer", desc: "ZFP Estate s.r.o.", icon: "briefcase" },
              { title: "Investor", desc: "ZFP GROUP a.s.", icon: "trendingUp" },
              { title: "Stav", desc: "Připravovaný", icon: "clock" },
            ],
          },
        ],
      },

      {
        key: "lokalita",
        label: "Lokalita",
        heading: "LOKALITA",
        lead:
          "Tento projekt vyrůstá v jedinečném prostředí přírodního parku České Kanady – krajině, která si zachovala svou čistotu, intimitu a kouzlo.",
        blocks: [
          {
            type: "cards",
            columns: 3,
            items: [
              { title: "Česká Kanada", desc: "přírodní park & klid", icon: "trees" },
              { title: "Voda & les", desc: "přirozená intimita místa", icon: "droplets" },
              { title: "Outdoor", desc: "prostor pro aktivní relax", icon: "mountain" },
            ],
          },
          {
            type: "cards",
            columns: 3,
            items: [
              { title: "Bizoní farma", icon: "mapPin" },
              { title: "Peršlák", icon: "mapPin" },
              { title: "Jindřichův Hradec", icon: "mapPin" },
              { title: "Golfresort Monachus", icon: "mapPin" },
              { title: "Golf Course Šiškův Mlýn", icon: "mapPin" },
              { title: "Rybník Vajgar", icon: "mapPin" },
            ],
          },
        ],
      },

      {
        key: "koncept",
        label: "Koncept a architektura",
        heading: "KONCEPT A ARCHITEKTURA",
        blocks: [
          {
            type: "richText",
            text:
              "Architektura propojuje moderní design s respektem ke krajině a místu – dlouhá dřevostavba s velkorysým prosklením orientovaným k hladině jezera. Důraz na propojení interiéru s exteriérem: terasy, zahrady navazující na přírodní porost. Čisté linie, světlo a výhled do živé galerie přírody.",
          },
          {
            type: "quote",
            quote:
              "Prostor, klid, bezpečí. Žádná auta, jen příroda. Tady je to investice do životního stylu – nic podobného jinde nekoupíte.",
            by: "Ján Strucla",
          },
          {
            type: "cards",
            columns: 3,
            items: [
              { title: "Dřevostavba", desc: "nadčasový materiál", icon: "leaf" },
              { title: "Prosklení", desc: "světlo & horizont", icon: "sparkles" },
              { title: "Terasy a zahrady", desc: "přirozené napojení", icon: "trees" },
            ],
          },
        ],
      },

      {
        key: "bydleni",
        label: "Bydlení",
        heading: "BYDLENÍ",
        blocks: [
          {
            type: "cards",
            columns: 3,
            items: [
              { title: "Apartmány Duplex", desc: "5+kk / 140 m²", icon: "home" },
              { title: "3 koupelny", desc: "nadstandardní vybavení", icon: "bath" },
              { title: "Galerie v patře", desc: "velkorysý prostor", icon: "sparkles" },
              { title: "Krbová kamna", desc: "atmosféra & teplo", icon: "flame" },
              { title: "Soukromé parkování", desc: "přístup z parkování", icon: "car" },
              { title: "Zázemí resortu", desc: "recepce & služby", icon: "key" },
            ],
          },
          {
            type: "cards",
            columns: 3,
            items: [
              { title: "Apartmány Comfort", desc: "3+kk / 80 m²", icon: "sofa" },
              { title: "2 koupelny", desc: "nadstandard", icon: "bath" },
              { title: "Možnost vybavení", desc: "designový nábytek", icon: "sparkles" },
              { title: "Krbová kamna", desc: "komfort", icon: "flame" },
              { title: "Soukromé parkování", desc: "vlastní místo", icon: "car" },
              { title: "Materiály", desc: "prémiové provedení", icon: "award" },
            ],
          },
          {
            type: "cards",
            columns: 3,
            items: [
              { title: "Správa a údržba", desc: "úklid, zimní údržba, zeleň", icon: "shield" },
              { title: "Food delivery / catering", desc: "komfortní servis", icon: "chefHat" },
              { title: "Sauna & relax", desc: "panoramatický výhled", icon: "sauna" },
              { title: "Úložiště kol/lyží", desc: "zázemí pro sport", icon: "bike" },
              { title: "Ohniště & letní kuchyně", desc: "atmosféra", icon: "flame" },
              { title: "Zabezpečení", desc: "kamerový systém", icon: "camera" },
            ],
          },
        ],
      },

      {
        key: "investice",
        label: "Investice a hodnota",
        heading: "INVESTICE A HODNOTA",
        blocks: [
          {
            type: "richText",
            text:
              "Nemovitost v projektu Panská voda je investicí do exkluzivního životního stylu na jediném místě svého druhu – v srdci přírodního parku Česká Kanada. Tady se nové domy stavět nesmí a podobná šance se už nemusí opakovat.",
          },
          {
            type: "richText",
            text:
              "Díky krátkodobému pronájmu můžete mít výnos ve chvílích, kdy sami nemovitost nevyužíváte.",
          },
          {
            type: "cards",
            columns: 3,
            items: [
              { title: "Limitovaná nabídka", desc: "výjimečná lokalita", icon: "award" },
              { title: "Ochrana hodnoty", desc: "stabilita v čase", icon: "shield" },
              { title: "Pronájem", desc: "výnos při nevyužití", icon: "trendingUp" },
              { title: "Soukromí", desc: "klid & bezpečí", icon: "key" },
              { title: "Životní styl", desc: "příroda & komfort", icon: "sparkles" },
              { title: "Diskrétní lokalita", desc: "exkluzivita", icon: "leaf" },
            ],
          },
        ],
      },

      {
        key: "galerie",
        label: "Galerie",
        heading: "GALERIE",
        blocks: [
          {
            type: "galleryImages",
            title: "Zázemí (ohniště, letní kuchyně)",
            images: [ohnisteImg, letniKuchyneImg],
          },
        ],
      },

      {
        key: "mapa",
        label: "Mapa",
        heading: "MAPA",
        blocks: [{ type: "singlePinMap", pinId: "pin-panska-voda" }],
      },

      {
        key: "zajem",
        label: "Zájem",
        heading: "ZÁJEM",
        blocks: [
          {
            type: "interestForm",
            subject: "Panská voda – zájem o projekt",
            toEmail: "m.stankova@zfpakademie.cz",
            allowAttachments: true,
          },
          {
            type: "contactPerson",
            name: "Michal Novotný",
            email: "m.novotny@zfpa.cz",
            phone: "736 24 26 24",
            website: "www.panskavoda.cz",
          },
        ],
      },
    ],
  },
  
  // ============= REZIDENCE POŠTORNÁ =============
  {
    id: "postorna",
    slug: "postorna",
    name: "Rezidence Poštorná",
    status: "Připravovaný",
    isPublicGpsHidden: true,
    meta: {
      developer: "ZFP Estate s.r.o.",
      investor: "ZFP GROUP a.s.",
      architect: "–",
      totalArea: "–",
      units: "10–14",
    },
    mapPin: {
      id: "pin-postorna",
      lat: 48.7476,
      lng: 16.8879,
      label: "Rezidence Poštorná",
    },
    coverImage: postornaHeroImg,
    galleryImages: [postornaHeroImg],
    sections: [
      {
        key: "prehled",
        label: "Přehled",
        heading: "Rezidence Poštorná",
        lead: "Klidné rodinné bydlení v srdci jižní Moravy",
        blocks: [
          {
            type: "richText",
            text: "Rezidence Poštorná je připravovaný rezidenční projekt zaměřený na moderní, klidné a udržitelné bydlení pro rodiny. Koncept projektu vychází z propojení kvalitní architektury, přírodních materiálů a důrazu na soukromí, bezpečí a dlouhodobou hodnotu.",
          },
          {
            type: "cards",
            columns: 3,
            items: [
              { title: "Typ projektu", desc: "Rodinné bydlení", icon: "home" },
              { title: "Lokalita", desc: "Poštorná, Břeclav", icon: "mapPin" },
              { title: "Stav", desc: "Připravovaný projekt", icon: "clock" },
              { title: "Developer", desc: "ZFP Estate s.r.o.", icon: "briefcase" },
              { title: "Investor", desc: "ZFP GROUP a.s.", icon: "trendingUp" },
              { title: "Počet jednotek", desc: "10–14", icon: "building" },
            ],
          },
        ],
      },

      {
        key: "lokalita",
        label: "Lokalita",
        heading: "LOKALITA",
        lead: "Poštorná nabízí ideální kombinaci klidného bydlení a dobré dostupnosti.",
        blocks: [
          {
            type: "cards",
            columns: 2,
            items: [
              { title: "Klidná rezidenční čtvrť", desc: "Poštorná je stabilní městská část Břeclavi s převážně rodinnou zástavbou a minimální tranzitní dopravou.", icon: "shield" },
              { title: "Výborná dostupnost", desc: "Rychlé spojení do centra Břeclavi, dobrá dostupnost Brna i Rakouska.", icon: "car" },
              { title: "Občanská vybavenost", desc: "Školka, škola, obchody, lékařská péče a sportovní zázemí v dosahu několika minut.", icon: "building" },
              { title: "Příroda a volný čas", desc: "Blízkost lužních lesů, cyklostezek a vinařské krajiny jižní Moravy.", icon: "trees" },
            ],
          },
        ],
      },

      {
        key: "koncept",
        label: "Koncept a architektura",
        heading: "KONCEPT A ARCHITEKTURA",
        blocks: [
          {
            type: "cards",
            columns: 2,
            items: [
              { title: "Moderní rodinná architektura", desc: "Čisté linie, nadčasový vzhled a důraz na funkčnost.", icon: "sparkles" },
              { title: "Dřevostavba (předpoklad)", desc: "Udržitelný konstrukční systém s důrazem na zdravé vnitřní prostředí.", icon: "leaf" },
              { title: "Nízkopodlažní řešení", desc: "Maximálně 2 nadzemní podlaží pro zachování měřítka lokality.", icon: "home" },
              { title: "Soukromí a zeleň", desc: "Zahrady, zelené pásy a promyšlené odstupy mezi objekty.", icon: "trees" },
            ],
          },
        ],
      },

      {
        key: "bydleni",
        label: "Bydlení",
        heading: "BYDLENÍ",
        lead: "Přibližně 10–14 rodinných jednotek, dispozice převážně 3+kk a 4+kk. Vlastní zahrada nebo terasa u každé jednotky.",
        blocks: [
          {
            type: "cards",
            columns: 3,
            items: [
              { title: "Rodinné dispozice", desc: "Navrženo s ohledem na každodenní potřeby rodin.", icon: "users" },
              { title: "Soukromé venkovní prostory", desc: "Zahrady, terasy, dostatek denního světla.", icon: "sun" },
              { title: "Parkování", desc: "Parkovací stání u každé jednotky.", icon: "car" },
            ],
          },
        ],
      },

      {
        key: "investice",
        label: "Investice a hodnota",
        heading: "INVESTICE A HODNOTA",
        blocks: [
          {
            type: "cards",
            columns: 3,
            items: [
              { title: "Stabilní lokalita", desc: "Poštorná dlouhodobě patří k vyhledávaným částem Břeclavi.", icon: "award" },
              { title: "Udržitelné řešení", desc: "Energeticky úsporné domy s nízkými provozními náklady.", icon: "leaf" },
              { title: "Rodinný charakter", desc: "Typ bydlení s vysokou poptávkou a dlouhodobou hodnotou.", icon: "trendingUp" },
            ],
          },
        ],
      },

      {
        key: "galerie",
        label: "Galerie",
        heading: "GALERIE",
        blocks: [
          {
            type: "richText",
            text: "Vizualizace projektu budou doplněny v další fázi přípravy.",
          },
        ],
      },

      {
        key: "mapa",
        label: "Mapa",
        heading: "MAPA",
        blocks: [{ type: "singlePinMap", pinId: "pin-postorna" }],
      },

      {
        key: "zajem",
        label: "Zájem",
        heading: "Máte zájem o projekt Rezidence Poštorná?",
        lead: "Projekt je ve fázi přípravy. Pokud chcete být mezi prvními, kdo získají detailní informace, zanechte nám kontakt.",
        blocks: [
          {
            type: "interestForm",
            subject: "Rezidence Poštorná – zájem o projekt",
            toEmail: "m.stankova@zfpakademie.cz",
            allowAttachments: false,
          },
        ],
      },
    ],
  },
];

// Helper functions
export const getProjectV2BySlug = (slug: string): ProjectV2 | undefined => {
  return projectsV2.find((p) => p.slug === slug);
};

export const getProjectV2MapPin = (project: ProjectV2): MapPin => {
  return project.mapPin;
};
