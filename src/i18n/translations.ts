// i18n translations for Samos restaurant — German (default), English, Italian
// Adapted to the new clean design: hero + info bar + 3 featured dishes +
// story section + reservation form.

export type Lang = "de" | "en" | "it";

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: "de", label: "Deutsch", short: "DE" },
  { code: "en", label: "English", short: "EN" },
  { code: "it", label: "Italiano", short: "IT" },
];

export interface Dict {
  metaTitle: string;
  metaDescription: string;

  // Navbar
  navMenu: string;
  navStory: string;
  navReserve: string;
  navReserveBtn: string;
  navPhone: string;
  langLabel: string;
  openMenu: string;

  // Hero
  heroBadge: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitle: string;
  heroCtaReserve: string;
  heroCtaMenu: string;
  chefRecLabel: string;
  chefRecText: string;

  // Info bar
  infoAddressTitle: string;
  infoAddressSub: string;
  infoHoursTitle: string;
  infoHoursMonday: string;
  infoHoursTuesdayFriday: string;
  infoHoursSaturday: string;
  infoHoursSunday: string;
  infoHoursMondayStatus: string;
  infoHoursTuesdayFridayHours: string;
  infoHoursSaturdayHours: string;
  infoHoursSundayHours: string;
  infoWinesTitle: string;
  infoWinesSub: string;

  // Menu section
  menuPill: string;
  menuTitle: string;
  menuPlanLink: string;
  menuFeaturedLabel: string;
  menuAllergenInfo: string;
  menuAllergenLegend: string;
  menuAllergenLegendIntro: string;
  menuAllergenClose: string;
  menuAllergenNotes: string;
  menuAddTopping: string;
  menuOptionalPita: string;
  // Allergen legend entries
  allergenA: string;
  allergenB: string;
  allergenC: string;
  allergenD: string;
  allergenE: string;
  allergenF: string;
  allergenG: string;
  allergenH: string;
  allergenL: string;
  allergenM: string;
  allergenN: string;
  allergenO: string;
  allergenP: string;
  allergenR: string;
  // Featured dish translations (for the 3 highlighted cards above the full menu)
  featuredSamosTeller: { name: string; price: string; desc: string };
  featuredKretaTeller: { name: string; price: string; desc: string };
  featuredCalamari: { name: string; price: string; desc: string };

  // Story section
  storyPill: string;
  storyTitle: string;
  storyBody: string;
  storyImageBadge: string;
  storyStat1Title: string;
  storyStat1Sub: string;
  storyStat2Title: string;
  storyStat2Sub: string;
  storyStat3Title: string;
  storyStat3Sub: string;

  // Reservation
  reservePill: string;
  reserveTitle: string;
  reserveBody: string;
  reserveAddress: string;
  reservePhoneDisplay: string;

  // Form
  formName: string;
  formNamePlaceholder: string;
  formPhone: string;
  formPhonePlaceholder: string;
  formDate: string;
  formTime: string;
  formGuests: string;
  formGuestsMore: string;
  formGuestsMoreHelp: string;
  formRequired: string;
  formZone: string;
  formZoneRestaurant: string;
  formZoneTerrace: string;
  formDuration: string;
  formDuration60: string;
  formDuration120: string;
  formDuration180: string;
  formMondayClosed: string;
  formKitchenInfo: string;
  formKitchenTueFri: string;
  formKitchenSat: string;
  formKitchenSun: string;
  formTimePickFirst: string;
  formTimeClosedDay: string;
  formTimePick: string;
  formSubmitting: string;
  formError: string;
  formSubmit: string;
  formPrivacy: string;
  formNotes: string;
  formNotesPlaceholder: string;
  formSuccessTitle: string;
  formSuccessBody: string;
  formAgain: string;
  formTimeSlots: string[];

  selectLanguage: string;
  followUs: string;
  findUsOn: string;
}

export const translations: Record<Lang, Dict> = {
  de: {
    metaTitle: "Samos | Griechisches Restaurant",
    metaDescription:
      "Samos ist ein griechisches Restaurant mit Mezze, Fisch vom Grill, Inselweinen und Abenden wie an der Ägäis.",

    navMenu: "Speisekarte",
    navStory: "Geschichte",
    navReserve: "Reservierung",
    navReserveBtn: "Tisch reservieren",
    navPhone: "+43 670 777 4040",
    langLabel: "Sprache",
    openMenu: "Menü öffnen",

    heroBadge: "Griechische Insel-Taverne",
    heroTitleLine1: "Samos",
    heroTitleLine2: "Geschmack von Meer, Glut und Zitrone",
    heroSubtitle:
      "Mezze für den Tisch, frischer Fisch, griechische Weine und helle Abende wie an der Ägäis.",
    heroCtaReserve: "Tisch reservieren",
    heroCtaMenu: "Speisekarte ansehen",
    chefRecLabel: "Empfehlung des Küchenchefs",
    chefRecText:
      "Gegrillter Oktopus mit Fava, Kapern, roten Zwiebeln und Olivenöl mit Oregano.",

    infoAddressTitle: "Stritzing 8",
    infoAddressSub: "4710 St. Georgen, Österreich",
    infoHoursTitle: "Unsere Öffnungszeiten",
    infoHoursMonday: "Montag",
    infoHoursTuesdayFriday: "Di – Fr",
    infoHoursSaturday: "Sa",
    infoHoursSunday: "So & Feiertage",
    infoHoursMondayStatus: "Ruhetag",
    infoHoursTuesdayFridayHours: "09:00 – 23:00 Uhr",
    infoHoursSaturdayHours: "17:00 – 23:00 Uhr",
    infoHoursSundayHours: "09:00 – 15:00 Uhr",
    infoWinesTitle: "Weine von den Inseln",
    infoWinesSub: "Samos, Kreta, Santorini",

    menuPill: "Samos Spezialitäten",
    menuTitle: "Griechische Gerichte, gemacht zum Teilen.",
    menuPlanLink: "Abend planen",
    menuFeaturedLabel: "Empfehlungen des Hauses",
    menuAllergenInfo: "Allergen-Info",
    menuAllergenLegend: "Allergen-Übersicht",
    menuAllergenLegendIntro: "Buchstabencode für die Allergen-Kennzeichnung:",
    menuAllergenClose: "Schließen",
    menuAllergenNotes: "Hinweis: Trotz sorgfältiger Herstellung können neben gekennzeichneten Zutaten Spuren anderer Stoffe enthalten sein, die in der Küche verwendet werden.",
    menuAddTopping: "Jede zusätzliche Zutat (z.B. Salami etc.) +1,90 € · Pizza auf 2 Tellern +1,00 €",
    menuOptionalPita: "Auf Wunsch mit Pita-Knoblauch-Brot +3,50 €",
    allergenA: "Glutenhaltiges Getreide",
    allergenB: "Krebstiere",
    allergenC: "Eier",
    allergenD: "Fisch",
    allergenE: "Erdnüsse",
    allergenF: "Sojabohnen",
    allergenG: "Milch und Milcherzeugnisse (inkl. Laktose)",
    allergenH: "Schalenfrüchte",
    allergenL: "Sellerie",
    allergenM: "Senf",
    allergenN: "Sesamsamen",
    allergenO: "Schwefeldioxid und Sulfite",
    allergenP: "Lupinen",
    allergenR: "Weichtiere (Schnecken, Muscheln, Tintenfische)",
    featuredSamosTeller: {
      name: "Samos-Teller",
      price: "25,50 €",
      desc: "Gyros, Lammkotelett, Souvlaki-Spieß, Pommes und Zaziki — die ganze Insel auf einem Teller.",
    },
    featuredKretaTeller: {
      name: "Kreta-Teller",
      price: "27,50 €",
      desc: "Gyros, Souvlaki, Schopfsteak, Lammkotelett, Pommes und Zaziki. Für besonders hungrige Gäste.",
    },
    featuredCalamari: {
      name: "Baby-Calamari vom Grill",
      price: "26,90 €",
      desc: "9 Stück gegrillte Baby-Calamari mit feiner Knoblauch-Note und Pommes.",
    },

    storyPill: "Geschichte",
    storyTitle: "Eine urbane Taverne, inspiriert von der Insel Samos.",
    storyBody:
      "Samos verbindet die Ruhe griechischer Tischkultur mit frischer Küche: Fisch vom Grill, Kräuter, Zitrusnoten, geröstetes Gemüse und kleine Teller für die Mitte des Tisches.",
    storyImageBadge: "Abende mit Musik und kaltem Ouzo",
    storyStat1Title: "Fisch",
    storyStat1Sub: "jeden Abend vom Grill",
    storyStat2Title: "18",
    storyStat2Sub: "griechische Weinetiketten",
    storyStat3Title: "Terrasse",
    storyStat3Sub: "mit Urlaubsgefühl",

    reservePill: "Reservierungen",
    reserveTitle:
      "Wähle den Abend, den Tisch und die Menschen, mit denen du teilen willst.",
    reserveBody:
      "Für Gruppen ab 8 Personen ruf uns an, und wir bereiten ein Mezze-Menü für die Tischmitte vor.",
    reserveAddress: "Stritzing 8, 4710 St. Georgen",
    reservePhoneDisplay: "+43 670 777 4040",

    formName: "Name",
    formNamePlaceholder: "Ihr Name",
    formPhone: "Telefon",
    formPhonePlaceholder: "+43 …",
    formDate: "Datum",
    formTime: "Uhrzeit",
    formGuests: "Anzahl der Gäste",
    formGuestsMore: "Mehr — anrufen",
    formGuestsMoreHelp: "Für Gruppen über 14 Personen ruf uns bitte direkt an: +43 670 777 4040",
    formRequired: "Pflichtfeld",
    formZone: "Bereich",
    formZoneRestaurant: "Restaurant",
    formZoneTerrace: "Terrasse",
    formDuration: "Wie lange möchten Sie bleiben?",
    formDuration60: "60 Min",
    formDuration120: "2 Std",
    formDuration180: "3 Std",
    formMondayClosed: "Montag ist unser Ruhetag — bitte einen anderen Tag wählen.",
    formKitchenInfo: "Warme Küche:",
    formKitchenTueFri: "11:00 – 21:00 Uhr",
    formKitchenSat: "17:00 – 21:00 Uhr",
    formKitchenSun: "11:00 – 15:00 Uhr",
    formTimePickFirst: "— Zuerst Datum wählen —",
    formTimeClosedDay: "— Ruhetag (Montag) —",
    formTimePick: "— Uhrzeit wählen —",
    formSubmitting: "Wird gesendet…",
    formError: "Etwas ist schiefgelaufen. Bitte versuche es erneut oder ruf uns an.",
    formSubmit: "Reservierung senden",
    formPrivacy: "Mit dem Absenden akzeptieren Sie unsere Datenschutzerklärung.",
    formNotes: "Notizen (Allergien, Anlässe, etc.)",
    formNotesPlaceholder: "Sagen Sie uns, was wichtig ist…",
    formSuccessTitle: "Efharistó! Reservierung erhalten.",
    formSuccessBody:
      "Wir haben Ihre Anfrage für {people} Personen am {date} um {time} Uhr für {duration} im Bereich {zone} erhalten. Wir melden uns innerhalb von 30 Minuten zur Bestätigung.",
    formAgain: "Erneut reservieren",
    formTimeSlots: ["18:00", "19:00", "20:00", "21:00"],

    selectLanguage: "Sprache wechseln",
    followUs: "Folge uns:",
    findUsOn: "Finde uns auf",
  },

  en: {
    metaTitle: "Samos | Greek Restaurant",
    metaDescription:
      "Samos is a Greek restaurant with mezze, grilled fish, island wines and evenings like on the Aegean.",

    navMenu: "Menu",
    navStory: "Story",
    navReserve: "Reservation",
    navReserveBtn: "Book a table",
    navPhone: "+43 670 777 4040",
    langLabel: "Language",
    openMenu: "Open menu",

    heroBadge: "Greek island taverna",
    heroTitleLine1: "Samos",
    heroTitleLine2: "Taste of sea, embers and lemon",
    heroSubtitle:
      "Mezze for the table, fresh fish, Greek wines and bright evenings like on the Aegean.",
    heroCtaReserve: "Book a table",
    heroCtaMenu: "View the menu",
    chefRecLabel: "Chef's recommendation",
    chefRecText:
      "Grilled octopus with fava, capers, red onions and oregano olive oil.",

    infoAddressTitle: "Stritzing 8",
    infoAddressSub: "4710 St. Georgen, Austria",
    infoHoursTitle: "Our opening hours",
    infoHoursMonday: "Monday",
    infoHoursTuesdayFriday: "Tue – Fri",
    infoHoursSaturday: "Sat",
    infoHoursSunday: "Sun & holidays",
    infoHoursMondayStatus: "Closed",
    infoHoursTuesdayFridayHours: "09:00 – 23:00",
    infoHoursSaturdayHours: "17:00 – 23:00",
    infoHoursSundayHours: "09:00 – 15:00",
    infoWinesTitle: "Wines from the islands",
    infoWinesSub: "Samos, Crete, Santorini",

    menuPill: "Samos specialities",
    menuTitle: "Greek dishes, made for sharing.",
    menuPlanLink: "Plan the evening",
    menuFeaturedLabel: "House recommendations",
    menuAllergenInfo: "Allergen info",
    menuAllergenLegend: "Allergen overview",
    menuAllergenLegendIntro: "Letter code for the allergen labelling:",
    menuAllergenClose: "Close",
    menuAllergenNotes: "Note: Despite careful preparation, traces of other substances used in the kitchen may be present alongside the labelled ingredients.",
    menuAddTopping: "Any additional topping (e.g. salami) +€1.90 · Pizza on 2 plates +€1.00",
    menuOptionalPita: "Optional garlic pita +€3.50",
    allergenA: "Gluten-containing cereals",
    allergenB: "Crustaceans",
    allergenC: "Eggs",
    allergenD: "Fish",
    allergenE: "Peanuts",
    allergenF: "Soybeans",
    allergenG: "Milk and milk products (incl. lactose)",
    allergenH: "Nuts",
    allergenL: "Celery",
    allergenM: "Mustard",
    allergenN: "Sesame seeds",
    allergenO: "Sulphur dioxide and sulphites",
    allergenP: "Lupins",
    allergenR: "Molluscs (snails, mussels, squid)",
    featuredSamosTeller: {
      name: "Samos plate",
      price: "€25.50",
      desc: "Gyros, lamb chops, souvlaki skewer, fries and tzatziki — the whole island on one plate.",
    },
    featuredKretaTeller: {
      name: "Crete plate",
      price: "€27.50",
      desc: "Gyros, souvlaki, pork steak, lamb chops, fries and tzatziki. For especially hungry guests.",
    },
    featuredCalamari: {
      name: "Grilled baby calamari",
      price: "€26.90",
      desc: "9 grilled baby calamari with a fine garlic note and fries.",
    },

    storyPill: "Story",
    storyTitle: "An urban taverna, inspired by the island of Samos.",
    storyBody:
      "Samos blends the calm of Greek table culture with fresh cooking: grilled fish, herbs, citrus notes, roasted vegetables and small plates for the centre of the table.",
    storyImageBadge: "Evenings with music and cold ouzo",
    storyStat1Title: "Fish",
    storyStat1Sub: "grilled every evening",
    storyStat2Title: "18",
    storyStat2Sub: "Greek wine labels",
    storyStat3Title: "Terrace",
    storyStat3Sub: "with a holiday feel",

    reservePill: "Reservations",
    reserveTitle:
      "Choose the evening, the table and the people you want to share it with.",
    reserveBody:
      "For groups of 8 or more, call us and we'll prepare a mezze menu for the centre of the table.",
    reserveAddress: "Stritzing 8, 4710 St. Georgen",
    reservePhoneDisplay: "+43 670 777 4040",

    formName: "Name",
    formNamePlaceholder: "Your name",
    formPhone: "Phone",
    formPhonePlaceholder: "+43 …",
    formDate: "Date",
    formTime: "Time",
    formGuests: "Number of guests",
    formGuestsMore: "More — call us",
    formGuestsMoreHelp: "For groups over 14 people, please call us directly: +43 670 777 4040",
    formRequired: "required",
    formZone: "Area",
    formZoneRestaurant: "Restaurant",
    formZoneTerrace: "Terrace",
    formDuration: "How long would you like to stay?",
    formDuration60: "60 min",
    formDuration120: "2 hours",
    formDuration180: "3 hours",
    formMondayClosed: "Monday is our rest day — please choose another day.",
    formKitchenInfo: "Warm kitchen:",
    formKitchenTueFri: "11:00 – 21:00",
    formKitchenSat: "17:00 – 21:00",
    formKitchenSun: "11:00 – 15:00",
    formTimePickFirst: "— Pick a date first —",
    formTimeClosedDay: "— Closed (Monday) —",
    formTimePick: "— Pick a time —",
    formSubmitting: "Sending…",
    formError: "Something went wrong. Please try again or call us.",
    formSubmit: "Send reservation",
    formPrivacy: "By submitting you accept our privacy policy.",
    formNotes: "Notes (allergies, occasions, etc.)",
    formNotesPlaceholder: "Tell us anything important…",
    formSuccessTitle: "Efharistó! Reservation received.",
    formSuccessBody:
      "We've received your request for {people} people on {date} at {time} for {duration} in the {zone} area. We'll get back to you within 30 minutes to confirm.",
    formAgain: "Book again",
    formTimeSlots: ["18:00", "19:00", "20:00", "21:00"],

    selectLanguage: "Switch language",
    followUs: "Follow us:",
    findUsOn: "Find us on",
  },

  it: {
    metaTitle: "Samos | Ristorante Greco",
    metaDescription:
      "Samos è un ristorante greco con meze, pesce alla griglia, vini delle isole e sere come sull'Egeo.",

    navMenu: "Menù",
    navStory: "Storia",
    navReserve: "Prenotazione",
    navReserveBtn: "Prenota un tavolo",
    navPhone: "+43 670 777 4040",
    langLabel: "Lingua",
    openMenu: "Apri menu",

    heroBadge: "Taverna delle isole greche",
    heroTitleLine1: "Samos",
    heroTitleLine2: "Sapore di mare, brace e limone",
    heroSubtitle:
      "Meze per il tavolo, pesce fresco, vini greci e sere luminose come sull'Egeo.",
    heroCtaReserve: "Prenota un tavolo",
    heroCtaMenu: "Vedi il menù",
    chefRecLabel: "Consiglio dello chef",
    chefRecText:
      "Polpo alla griglia con fava, capperi, cipolle rosse e olio d'oliva all'origano.",

    infoAddressTitle: "Stritzing 8",
    infoAddressSub: "4710 St. Georgen, Austria",
    infoHoursTitle: "I nostri orari",
    infoHoursMonday: "Lunedì",
    infoHoursTuesdayFriday: "Mar – Ven",
    infoHoursSaturday: "Sab",
    infoHoursSunday: "Dom e festivi",
    infoHoursMondayStatus: "Chiuso",
    infoHoursTuesdayFridayHours: "09:00 – 23:00",
    infoHoursSaturdayHours: "17:00 – 23:00",
    infoHoursSundayHours: "09:00 – 15:00",
    infoWinesTitle: "Vini dalle isole",
    infoWinesSub: "Samo, Creta, Santorini",

    menuPill: "Specialità Samos",
    menuTitle: "Piatti greci, fatti per condividere.",
    menuPlanLink: "Pianifica la sera",
    menuFeaturedLabel: "Raccomandazioni della casa",
    menuAllergenInfo: "Info allergeni",
    menuAllergenLegend: "Panoramica allergeni",
    menuAllergenLegendIntro: "Codice lettera per l'etichettatura degli allergeni:",
    menuAllergenClose: "Chiudi",
    menuAllergenNotes: "Nota: Nonostante un'attenta preparazione, possono essere presenti tracce di altre sostanze usate in cucina oltre agli ingredienti etichettati.",
    menuAddTopping: "Ogni ingrediente aggiuntivo (es. salame) +1,90 € · Pizza su 2 piatti +1,00 €",
    menuOptionalPita: "Pita all'aglio opzionale +3,50 €",
    allergenA: "Cereali contenenti glutine",
    allergenB: "Crostacei",
    allergenC: "Uova",
    allergenD: "Pesce",
    allergenE: "Arachidi",
    allergenF: "Soia",
    allergenG: "Latte e prodotti lattiero-caseari (incl. lattosio)",
    allergenH: "Frutta a guscio",
    allergenL: "Sedano",
    allergenM: "Senape",
    allergenN: "Semi di sesamo",
    allergenO: "Anidride solforosa e solfiti",
    allergenP: "Lupini",
    allergenR: "Molluschi (chiocciole, mitili, calamari)",
    featuredSamosTeller: {
      name: "Piatto Samos",
      price: "25,50 €",
      desc: "Gyros, costolette d'agnello, spiedino souvlaki, patatine e tzatziki — l'isola intera in un piatto.",
    },
    featuredKretaTeller: {
      name: "Piatto Creta",
      price: "27,50 €",
      desc: "Gyros, souvlaki, bistecchina, costolette d'agnello, patatine e tzatziki. Per gli ospiti più affamati.",
    },
    featuredCalamari: {
      name: "Calamari baby alla griglia",
      price: "26,90 €",
      desc: "9 calamari baby grigliati con nota d'aglio e patatine.",
    },

    storyPill: "Storia",
    storyTitle: "Una taverna urbana, ispirata all'isola di Samo.",
    storyBody:
      "Samos unisce la calma della cultura da tavola greca con una cucina fresca: pesce alla griglia, erbe, note di agrumi, verdure arrostite e piccoli piatti per il centro del tavolo.",
    storyImageBadge: "Sere con musica e ouzo freddo",
    storyStat1Title: "Pesce",
    storyStat1Sub: "alla griglia ogni sera",
    storyStat2Title: "18",
    storyStat2Sub: "etichette di vino greco",
    storyStat3Title: "Terrazza",
    storyStat3Sub: "con atmosfera da vacanza",

    reservePill: "Prenotazioni",
    reserveTitle:
      "Scegli la sera, il tavolo e le persone con cui condividerlo.",
    reserveBody:
      "Per gruppi di 8 o più persone, chiamaci e prepareremo un menù meze per il centro del tavolo.",
    reserveAddress: "Stritzing 8, 4710 St. Georgen",
    reservePhoneDisplay: "+43 670 777 4040",

    formName: "Nome",
    formNamePlaceholder: "Il tuo nome",
    formPhone: "Telefono",
    formPhonePlaceholder: "+43 …",
    formDate: "Data",
    formTime: "Ora",
    formGuests: "Numero di ospiti",
    formGuestsMore: "Di più — chiamaci",
    formGuestsMoreHelp: "Per gruppi oltre 14 persone, chiamaci direttamente: +43 670 777 4040",
    formRequired: "obbligatorio",
    formZone: "Zona",
    formZoneRestaurant: "Ristorante",
    formZoneTerrace: "Terrazza",
    formDuration: "Quanto desideri trattenerti?",
    formDuration60: "60 min",
    formDuration120: "2 ore",
    formDuration180: "3 ore",
    formMondayClosed: "Lunedì è il nostro giorno di riposo — scegli un altro giorno.",
    formKitchenInfo: "Cucina calda:",
    formKitchenTueFri: "11:00 – 21:00",
    formKitchenSat: "17:00 – 21:00",
    formKitchenSun: "11:00 – 15:00",
    formTimePickFirst: "— Scegli prima una data —",
    formTimeClosedDay: "— Chiuso (Lunedì) —",
    formTimePick: "— Scegli un'ora —",
    formSubmitting: "Invio…",
    formError: "Qualcosa è andato storto. Riprova o chiamaci.",
    formSubmit: "Invia prenotazione",
    formPrivacy: "Inviando accetti la nostra politica sulla privacy.",
    formNotes: "Note (allergie, ricorrenze, etc.)",
    formNotesPlaceholder: "Dicci cosa è importante…",
    formSuccessTitle: "Efharistó! Prenotazione ricevuta.",
    formSuccessBody:
      "Abbiamo ricevuto la tua richiesta per {people} persone il {date} alle {time} per {duration} nella zona {zone}. Ti ricontatteremo entro 30 minuti per la conferma.",
    formAgain: "Prenota di nuovo",
    formTimeSlots: ["18:00", "19:00", "20:00", "21:00"],

    selectLanguage: "Cambia lingua",
    followUs: "Seguici:",
    findUsOn: "Trovaci su",
  },
};
