import type { CampsiteConfig } from "../types";

/**
 * Karwendelcamp — Scharnitz, Tirol.
 * Honest config, 100 % aus raw/digest abgeleitet. Bilderarm (5 echte Fotos):
 * keine eigene Galerie/Ausstattungs-Galerie, Ausstattung steht in USPs + Trust-Text.
 * Design FIX: kein theme (Original-Palette), heroVariant "center".
 */
const IMG = "/campsites/karwendelcamp";

const karwendelcamp: CampsiteConfig = {
  name: "Karwendelcamp",
  shortName: "Karwendelcamp",
  slug: "karwendelcamp",
  ort: "Scharnitz",
  region: "Tirol",
  brandKind: "Camping im Karwendel",
  regionLong: "Alpenpark Karwendel · Olympiaregion Seefeld · Tirol",

  heroVariant: "center",

  claim: "Dein Urlaub mitten im Karwendel",
  claimEmphasis: "mitten im Karwendel",
  emailDetail: "euer Bergpanorama direkt über den Stellplätzen",
  intro:
    "Ein kleiner, familiärer Campingplatz mitten im Alpenpark Karwendel: 2008 neu errichtet, mit Stellplätzen für Wohnwagen, Wohnmobil und Zelt — und beheizten Camping-Pods. Innsbruck erreichst du in rund 25 Kilometern.",

  logo: { src: `${IMG}/logo-10931037d3.png`, alt: "Karwendelcamp Logo" },

  statement: {
    text: "Rundherum nur die Gipfel des Karwendels — und mittendrin dein Stellplatz.",
    emphasis: "die Gipfel des Karwendels",
  },

  pillars: [
    {
      title: "Mitten im Karwendel",
      text: "Der Platz liegt im größten Naturschutzgebiet der Nördlichen Kalkalpen, dem Alpenpark Karwendel.",
      image: { src: `${IMG}/gallery-03832d8b75.webp`, alt: "Wanderer und Kuh auf einer Almwiese im Alpenpark Karwendel vor den Karwendelgipfeln" },
    },
    {
      title: "Beheizte Camping-Pods",
      text: "Isolierte Pods für zwei mit Doppelbett, Infrarotheizung, TV und Kühlschrank — ab drei Nächten.",
      image: { src: `${IMG}/gallery-2aa8b2b5df.webp`, alt: "Beheizte Camping-Pods aus Holz am Karwendelcamp" },
    },
    {
      title: "Komfort im Grünen",
      text: "30 Stellplätze mit CEE-Steckdose, inkludierte Duschen mit Fußbodenheizung, gratis WLAN und Fahrradverleih direkt am Platz.",
      image: { src: `${IMG}/award-fe38207aef.png`, alt: "Stellplätze des Karwendelcamp Scharnitz mit Wohnmobilen vor dem Bergpanorama des Karwendels" },
    },
  ],

  usps: [
    "WLAN gratis",
    "Duschen inkludiert",
    "Stellplätze mit Strom",
    "Fahrradverleih am Platz",
    "2 Min zur Langlaufloipe",
    "Hunde willkommen",
  ],

  trust: {
    heading: "Klein, familiär und gut ausgestattet",
    headingEmphasis: "familiär",
    intro:
      "Auf dem kleinen, modern ausgestatteten Platz findest du 30 Stromsäulen, gratis WLAN, inkludierte Duschen mit Fußbodenheizung, Geschirrwaschraum, Waschmaschine und Trockner — dazu Gasflaschenservice und einen großen Parkplatz.",
  },

  awards: [],

  saison: { von: "April", bis: "November" },

  hero: {
    aerial: { src: `${IMG}/gallery-375181b958.webp`, alt: "Stellplätze des Karwendelcamp mit Wohnmobilen vor dem Bergpanorama des Karwendels" },
  },

  // Ausstattung als eigene Bild-Sektion entfällt (keine geeigneten Fotos) — Inhalt in USPs + Trust.
  camping: {
    heading: "Ausstattung & Komfort",
    intro: "Alles, was ein entspannter Campingtag im Karwendel braucht.",
    features: [],
  },

  anreise: {
    heading: "Anreise nach Scharnitz",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die Seefelder Straße (B 177) bis Scharnitz — Innsbruck liegt rund 25 km, München etwa 100 km entfernt.",
      },
      {
        title: "Mit der Bahn",
        text: "Der Bahnhof Scharnitz liegt an der Mittenwaldbahn Innsbruck–Garmisch — von dort sind es nur wenige Minuten zum Platz.",
      },
      {
        title: "Anreise & Schlüssel",
        text: "Kommst du nach 19 Uhr an, gib uns kurz Bescheid — der Schlüssel wird dann für dich hinterlegt.",
      },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Karwendelcamp",
    headingEmphasis: "Karwendelcamp",
    intro: "Ein paar Eindrücke vom Platz und seiner Umgebung im Alpenpark Karwendel.",
    tag: "Scharnitz · Tirol",
    images: [],
  },

  booking: {
    heading: "Sichere dir deinen Platz im Karwendel",
    headingEmphasis: "im Karwendel",
    intro:
      "Wähle Zeitraum und Personen — wir bestätigen deine Anfrage persönlich per E-Mail; telefonische Reservierungen sind leider nicht möglich.",
    pricesArePlaceholder: false,
    priceNote:
      "ab-Preise pro Nacht für 2 Personen · Stellplatz zzgl. Strompauschale € 2,50 · Pod zzgl. Strom € 0,90/kWh · zzgl. Ortstaxe € 5 pro Person · Saison 01.04.–30.11.",
    highlight: {
      title: "Direkt im Alpenpark",
      text: "Wander-, Bike- und Loipenstart liegen nur wenige Minuten vom Stellplatz entfernt.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 34, perExtraGuest: 12 },
      { id: "pod", label: "Camping-Pod", perNight: 62, perExtraGuest: 12 },
    ],
  },

  kontakt: {
    tel: "+43 676 7019144",
    telHref: "tel:+436767019144",
    mail: "office@karwendelcamp.at",
    facebook: "https://www.facebook.com/Karwendel-Camp-280808261996227/",
    adresse: "Oberdorf 390 · 6108 Scharnitz · Tirol",
    coords: { lat: 47.3885361, lng: 11.2609853 },
  },

  languages: ["DE", "EN", "IT", "NL"],

  nav: [
    { label: "Übersicht", href: "#top" },
    { label: "Preise", href: "#booking" },
    { label: "Anfahrt", href: "#anreise" },
  ],
};

export default karwendelcamp;
