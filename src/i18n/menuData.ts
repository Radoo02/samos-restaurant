// Full Samos restaurant menu — extracted from the official printed menu PDF.
// All prices in Euro (€), allergen codes per dish.
// Each dish has German + English + Italian translations.
//
// Allergen codes (see also: allergenLegend in translations.ts):
// A=Gluten, B=Crustaceans, C=Eggs, D=Fish, E=Peanuts, F=Soy,
// G=Milk/Lactose, H=Nuts, L=Celery, M=Mustard, N=Sesame,
// O=Sulfites, P=Lupins, R=Molluscs.

export type AllergenCode =
  | "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H"
  | "L" | "M" | "N" | "O" | "P" | "R";

export interface DishLocales {
  de: { name: string; desc: string };
  en: { name: string; desc: string };
  it: { name: string; desc: string };
}

export interface Dish {
  id: string;
  price: string;
  allergens?: AllergenCode[];
  locales: DishLocales;
}

export interface MenuCategoryLocales {
  de: string;
  en: string;
  it: string;
}

export interface MenuCategory {
  id: string;
  locales: MenuCategoryLocales;
  dishes: Dish[];
}

export const menuCategories: MenuCategory[] = [
  // ---------- SUPPEN ----------
  {
    id: "suppen",
    locales: { de: "Suppen", en: "Soups", it: "Zuppe" },
    dishes: [
      {
        id: "fritattensuppe",
        price: "4,90 €",
        allergens: ["A", "C", "G", "L"],
        locales: {
          de: { name: "Fritattensuppe", desc: "Klare Rindersuppe mit Pfannkuchenstreifen." },
          en: { name: "Pancake soup", desc: "Clear beef broth with pancake strips." },
          it: { name: "Zuppa con frittatine", desc: "Brodo di manzo con striscioline di frittata." },
        },
      },
      {
        id: "knoblauch-cremesuppe",
        price: "6,00 €",
        allergens: ["A", "C", "G", "L", "O"],
        locales: {
          de: { name: "Knoblauch-Cremesuppe", desc: "Sahnige Suppe mit geröstetem Knoblauch." },
          en: { name: "Garlic cream soup", desc: "Creamy soup with roasted garlic." },
          it: { name: "Vellutata all'aglio", desc: "Crema con aglio tostato." },
        },
      },
      {
        id: "fischsuppe",
        price: "7,90 €",
        allergens: ["C", "D", "L"],
        locales: {
          de: { name: "Fischsuppe", desc: "Mediterrane Fischsuppe mit Tomaten und Kräutern." },
          en: { name: "Fish soup", desc: "Mediterranean fish soup with tomatoes and herbs." },
          it: { name: "Zuppa di pesce", desc: "Zuppa di pesce mediterranea con pomodoro e erbe." },
        },
      },
    ],
  },

  // ---------- VORSPEISEN ----------
  {
    id: "vorspeisen",
    locales: { de: "Vorspeisen", en: "Starters", it: "Antipasti" },
    dishes: [
      {
        id: "zaziki",
        price: "5,50 €",
        allergens: ["G"],
        locales: {
          de: { name: "Zaziki", desc: "Griechisches Joghurt mit Gurken und Knoblauch." },
          en: { name: "Tzatziki", desc: "Greek yogurt with cucumber and garlic." },
          it: { name: "Tzatziki", desc: "Yogurt greco con cetriolo e aglio." },
        },
      },
      {
        id: "pita",
        price: "3,00 €",
        allergens: ["A"],
        locales: {
          de: { name: "Pita", desc: "Warmes griechisches Fladenbrot." },
          en: { name: "Pita", desc: "Warm Greek flatbread." },
          it: { name: "Pita", desc: "Pane piatto greco caldo." },
        },
      },
      {
        id: "pita-knoblauch",
        price: "3,50 €",
        allergens: ["A"],
        locales: {
          de: { name: "Pita-Knoblauch", desc: "Pita mit Knoblauchbutter." },
          en: { name: "Garlic pita", desc: "Pita with garlic butter." },
          it: { name: "Pita all'aglio", desc: "Pita con burro all'aglio." },
        },
      },
      {
        id: "taramosalata",
        price: "6,50 €",
        allergens: ["D", "G"],
        locales: {
          de: { name: "Taramosalata", desc: "Creme aus Kabeljau-Rogen mit Zitrone." },
          en: { name: "Taramosalata", desc: "Cod roe cream with lemon." },
          it: { name: "Taramosalata", desc: "Crema di uova di merluzzo con limone." },
        },
      },
      {
        id: "melitzanosalata",
        price: "7,00 €",
        allergens: ["O"],
        locales: {
          de: { name: "Melitzanosalata", desc: "Feine Creme von geräucherten Auberginen." },
          en: { name: "Melitzanosalata", desc: "Fine smoked aubergine cream." },
          it: { name: "Melitzanosalata", desc: "Crema di melanzane affumicate." },
        },
      },
      {
        id: "pikilia",
        price: "11,00 €",
        allergens: ["A", "C", "G", "O"],
        locales: {
          de: { name: "Pikilia", desc: "Zaziki, Kabeljau-Rogen-Creme, Melitzanosalata, Feta aus dem Backofen." },
          en: { name: "Pikilia", desc: "Tzatziki, cod roe cream, melitzanosalata, baked feta." },
          it: { name: "Pikilia", desc: "Tzatziki, crema di uova di merluzzo, melanzane, feta al forno." },
        },
      },
      {
        id: "piperies-skaras",
        price: "6,00 €",
        allergens: ["O"],
        locales: {
          de: { name: "Piperies Skaras", desc: "Gegrillte Pfefferoni mit Knoblauch und Olivenöl." },
          en: { name: "Grilled peppers", desc: "Grilled peppers with garlic and olive oil." },
          it: { name: "Peperoni grigliati", desc: "Peperoni grigliati con aglio e olio d'oliva." },
        },
      },
      {
        id: "dolmades",
        price: "7,50 €",
        allergens: ["C"],
        locales: {
          de: { name: "Dolmades", desc: "Gefüllte Weinblätter mit Reis, dazu Zaziki." },
          en: { name: "Dolmades", desc: "Stuffed vine leaves with rice, served with tzatziki." },
          it: { name: "Dolmades", desc: "Foglie di vite ripiene di riso, con tzatziki." },
        },
      },
      {
        id: "kolokitakia",
        price: "8,50 €",
        allergens: ["A", "G"],
        locales: {
          de: { name: "Kolokitakia", desc: "Gebackene Zucchini mit Zaziki." },
          en: { name: "Fried zucchini", desc: "Fried zucchini with tzatziki." },
          it: { name: "Zucchine fritte", desc: "Zucchine fritte con tzatziki." },
        },
      },
      {
        id: "feta",
        price: "8,00 €",
        allergens: ["A", "G"],
        locales: {
          de: { name: "Feta", desc: "Original griechischer Schafskäse." },
          en: { name: "Feta", desc: "Original Greek sheep's cheese." },
          it: { name: "Feta", desc: "Autentico formaggio greco di pecora." },
        },
      },
      {
        id: "feta-saganaki",
        price: "8,50 €",
        allergens: ["A", "G"],
        locales: {
          de: { name: "Feta Saganaki", desc: "Gebackener Feta aus der Pfanne." },
          en: { name: "Feta Saganaki", desc: "Pan-fried feta, saganaki style." },
          it: { name: "Feta Saganaki", desc: "Feta fritta in padella, stile saganaki." },
        },
      },
      {
        id: "feta-fournou",
        price: "9,00 €",
        allergens: ["G"],
        locales: {
          de: { name: "Feta Fournou", desc: "Feta aus dem Backofen mit Zwiebel und Tomatenscheiben." },
          en: { name: "Baked feta", desc: "Oven-baked feta with onion and tomato slices." },
          it: { name: "Feta al forno", desc: "Feta al forno con cipolla e pomodoro." },
        },
      },
      {
        id: "gigantes",
        price: "8,50 €",
        allergens: ["G"],
        locales: {
          de: { name: "Gigantes", desc: "Riesenbohnen mit Feta, aus dem Backofen." },
          en: { name: "Gigantes", desc: "Giant beans with feta, from the oven." },
          it: { name: "Gigantes", desc: "Fagioli giganti con feta, al forno." },
        },
      },
      {
        id: "calamari-vorspeise",
        price: "13,00 €",
        allergens: ["D", "M", "R", "G"],
        locales: {
          de: { name: "Calamari vom Grill", desc: "4 Stück gegrillte Baby-Calamari mit Knoblauch-Note und Zaziki." },
          en: { name: "Grilled calamari", desc: "4 grilled baby calamari with garlic and tzatziki." },
          it: { name: "Calamari alla griglia", desc: "4 calamari baby grigliati con aglio e tzatziki." },
        },
      },
    ],
  },

  // ---------- GRILLGERICHTE ----------
  {
    id: "grillgerichte",
    locales: { de: "Grillgerichte", en: "Grilled dishes", it: "Piatti alla griglia" },
    dishes: [
      {
        id: "gyros-teller",
        price: "16,90 €",
        allergens: ["G"],
        locales: {
          de: { name: "Gyros-Teller", desc: "Gyros, Pommes, Zaziki, Pita." },
          en: { name: "Gyros plate", desc: "Gyros, fries, tzatziki, pita." },
          it: { name: "Piatto Gyros", desc: "Gyros, patatine, tzatziki, pita." },
        },
      },
      {
        id: "gyros-ueberbacken",
        price: "17,50 €",
        allergens: ["G", "O", "M", "L"],
        locales: {
          de: { name: "Gyros überbacken", desc: "Gyros, Metaxa-Sauce, mit Mozzarella überbacken." },
          en: { name: "Baked gyros", desc: "Gyros, metaxa sauce, baked with mozzarella." },
          it: { name: "Gyros al forno", desc: "Gyros, salsa metaxa, gratinato con mozzarella." },
        },
      },
      {
        id: "gyros-metaxa",
        price: "17,50 €",
        allergens: ["G", "O", "M", "L"],
        locales: {
          de: { name: "Gyros Metaxa", desc: "Gyros mit Metaxa-Sauce übergossen, Reis." },
          en: { name: "Gyros Metaxa", desc: "Gyros topped with metaxa sauce, rice." },
          it: { name: "Gyros Metaxa", desc: "Gyros con salsa metaxa, riso." },
        },
      },
      {
        id: "dueto",
        price: "19,50 €",
        allergens: ["G", "D", "R"],
        locales: {
          de: { name: "Dueto", desc: "Gyros, Calamari, Pommes, Zaziki." },
          en: { name: "Dueto", desc: "Gyros, calamari, fries, tzatziki." },
          it: { name: "Dueto", desc: "Gyros, calamari, patatine, tzatziki." },
        },
      },
      {
        id: "huehnerfilet-pommes",
        price: "16,50 €",
        allergens: ["G", "M", "L"],
        locales: {
          de: { name: "Hühnerfilet vom Grill", desc: "Mit Pommes und Zaziki." },
          en: { name: "Grilled chicken fillet", desc: "With fries and tzatziki." },
          it: { name: "Filetto di pollo alla griglia", desc: "Con patatine e tzatziki." },
        },
      },
      {
        id: "huehnerfilet-metaxa",
        price: "17,50 €",
        allergens: ["G", "M", "L"],
        locales: {
          de: { name: "Hühnerfilet Metaxa", desc: "Vom Grill mit Metaxa-Sauce übergossen, Reis." },
          en: { name: "Chicken fillet Metaxa", desc: "Grilled, topped with metaxa sauce, rice." },
          it: { name: "Filetto di pollo Metaxa", desc: "Alla griglia con salsa metaxa, riso." },
        },
      },
      {
        id: "souvlaki-spiesz",
        price: "16,90 €",
        allergens: ["M", "L"],
        locales: {
          de: { name: "Souvlaki-Spieß", desc: "Zarte Fleischstücke (Pute) auf Spieß mit Pommes und Zaziki." },
          en: { name: "Souvlaki skewer", desc: "Tender turkey pieces on a skewer with fries and tzatziki." },
          it: { name: "Spiedino Souvlaki", desc: "Teneri pezzi di tacchino allo spiedo con patatine e tzatziki." },
        },
      },
      {
        id: "zeus-teller",
        price: "21,00 €",
        allergens: ["G"],
        locales: {
          de: { name: "Zeus-Teller", desc: "Gyros, Hühnerfilet, Pommes, Zaziki und Reis." },
          en: { name: "Zeus plate", desc: "Gyros, chicken fillet, fries, tzatziki and rice." },
          it: { name: "Piatto Zeus", desc: "Gyros, filetto di pollo, patatine, tzatziki e riso." },
        },
      },
      {
        id: "korfu-teller",
        price: "21,00 €",
        allergens: ["M", "L"],
        locales: {
          de: { name: "Korfu-Teller", desc: "Mit Gyros, Souvlaki-Spieß, Pommes und Zaziki." },
          en: { name: "Corfu plate", desc: "Gyros, souvlaki skewer, fries and tzatziki." },
          it: { name: "Piatto Corfù", desc: "Gyros, spiedino souvlaki, patatine e tzatziki." },
        },
      },
      {
        id: "samos-teller",
        price: "25,50 €",
        allergens: ["G", "M", "L"],
        locales: {
          de: { name: "Samos-Teller", desc: "Gyros, Lammkotelett, Souvlaki-Spieß, Pommes und Zaziki." },
          en: { name: "Samos plate", desc: "Gyros, lamb chops, souvlaki skewer, fries and tzatziki." },
          it: { name: "Piatto Samos", desc: "Gyros, costolette d'agnello, spiedino souvlaki, patatine e tzatziki." },
        },
      },
      {
        id: "kreta-teller",
        price: "27,50 €",
        allergens: ["G"],
        locales: {
          de: { name: "Kreta-Teller", desc: "Gyros, Souvlaki, Schopfsteak, Lammkotelett, Pommes, Zaziki." },
          en: { name: "Crete plate", desc: "Gyros, souvlaki, pork steak, lamb chops, fries, tzatziki." },
          it: { name: "Piatto Creta", desc: "Gyros, souvlaki, bistecchina, costolette d'agnello, patatine, tzatziki." },
        },
      },
      {
        id: "lamm-kotelett",
        price: "26,50 €",
        allergens: ["G", "M", "L"],
        locales: {
          de: { name: "Lamm-Kotelett", desc: "Vom Grill, mit Pommes und Zaziki." },
          en: { name: "Lamb chops", desc: "Grilled, with fries and tzatziki." },
          it: { name: "Costolette d'agnello", desc: "Alla griglia, con patatine e tzatziki." },
        },
      },
    ],
  },

  // ---------- LAMMHAXN & FISCH ----------
  {
    id: "fisch",
    locales: { de: "Lamm & Fisch", en: "Lamb & Fish", it: "Agnello e Pesce" },
    dishes: [
      {
        id: "lammhaxn-bohnen",
        price: "23,00 €",
        allergens: ["G", "M", "O", "L"],
        locales: {
          de: { name: "Geschmorte Lammhaxn (Riesenbohnen)", desc: "Mit Tomatensauce und Riesenbohnen." },
          en: { name: "Braised lamb shank (giant beans)", desc: "With tomato sauce and giant beans." },
          it: { name: "Stinco d'agnello (fagioli giganti)", desc: "Con salsa di pomodoro e fagioli giganti." },
        },
      },
      {
        id: "lammhaxn-zwiebeln",
        price: "23,00 €",
        allergens: ["G", "M", "O", "L"],
        locales: {
          de: { name: "Geschmorte Lammhaxn (Babyzwiebeln)", desc: "Mit Tomatensauce und Babyzwiebeln." },
          en: { name: "Braised lamb shank (baby onions)", desc: "With tomato sauce and baby onions." },
          it: { name: "Stinco d'agnello (cipolline)", desc: "Con salsa di pomodoro e cipolline." },
        },
      },
      {
        id: "lammhaxn-gruene-bohnen",
        price: "23,00 €",
        allergens: ["G", "M", "O", "L"],
        locales: {
          de: { name: "Geschmorte Lammhaxn (grüne Bohnen)", desc: "Mit Tomatensauce und grünen Bohnen." },
          en: { name: "Braised lamb shank (green beans)", desc: "With tomato sauce and green beans." },
          it: { name: "Stinco d'agnello (fagiolini)", desc: "Con salsa di pomodoro e fagiolini." },
        },
      },
      {
        id: "zander-filet",
        price: "22,00 €",
        allergens: ["D", "M", "R"],
        locales: {
          de: { name: "Zander-Filet vom Grill", desc: "Mit Kartoffeln." },
          en: { name: "Grilled zander fillet", desc: "With potatoes." },
          it: { name: "Filetto di lucioperca alla griglia", desc: "Con patate." },
        },
      },
      {
        id: "garnelen-grill",
        price: "24,50 €",
        allergens: ["D", "M", "R"],
        locales: {
          de: { name: "Garnelen vom Grill", desc: "Mit Butter-Reis." },
          en: { name: "Grilled prawns", desc: "With butter rice." },
          it: { name: "Gamberi alla griglia", desc: "Con riso al burro." },
        },
      },
      {
        id: "baby-calamari-grill",
        price: "26,90 €",
        allergens: ["D", "M", "R"],
        locales: {
          de: { name: "Baby-Calamari vom Grill", desc: "9 Stück mit feiner Knoblauch-Note und Pommes." },
          en: { name: "Grilled baby calamari", desc: "9 pieces with fine garlic note and fries." },
          it: { name: "Calamari baby alla griglia", desc: "9 pezzi con nota d'aglio e patatine." },
        },
      },
      {
        id: "calamari-frittiert",
        price: "22,00 €",
        allergens: ["G", "R"],
        locales: {
          de: { name: "Calamari frittiert", desc: "Mit Pommes und Zaziki." },
          en: { name: "Fried calamari", desc: "With fries and tzatziki." },
          it: { name: "Calamari fritti", desc: "Con patatine e tzatziki." },
        },
      },
      {
        id: "gemischter-fischteller",
        price: "23,00 €",
        allergens: ["B", "D", "M", "R"],
        locales: {
          de: { name: "Gemischter Fischteller", desc: "Mit Calamari, Fischfilet, Garnelen, Kartoffeln." },
          en: { name: "Mixed fish plate", desc: "With calamari, fish fillet, prawns, potatoes." },
          it: { name: "Piatto di pesce misto", desc: "Con calamari, filetto di pesce, gamberi, patate." },
        },
      },
    ],
  },

  // ---------- AUS DER PFANNE ----------
  {
    id: "pfanne",
    locales: { de: "Aus der Pfanne", en: "From the pan", it: "Dalla padella" },
    dishes: [
      {
        id: "wienerschnitzel-schwein",
        price: "14,90 €",
        allergens: ["A", "C", "G", "M"],
        locales: {
          de: { name: "Wienerschnitzel vom Schwein", desc: "Mit Kartoffeln." },
          en: { name: "Pork Wiener schnitzel", desc: "With potatoes." },
          it: { name: "Cotoletta alla viennese di maiale", desc: "Con patate." },
        },
      },
      {
        id: "wienerschnitzel-pute",
        price: "15,90 €",
        allergens: ["A", "C", "G", "M"],
        locales: {
          de: { name: "Wienerschnitzel von der Pute", desc: "Mit Kartoffeln." },
          en: { name: "Turkey Wiener schnitzel", desc: "With potatoes." },
          it: { name: "Cotoletta alla viennese di tacchino", desc: "Con patate." },
        },
      },
      {
        id: "schinken-kaese-roellchen",
        price: "13,90 €",
        allergens: ["A", "C", "G", "M"],
        locales: {
          de: { name: "Schinken-Käse-Röllchen", desc: "Mit Pommes." },
          en: { name: "Ham & cheese rolls", desc: "With fries." },
          it: { name: "Rotolini di prosciutto e formaggio", desc: "Con patatine." },
        },
      },
      {
        id: "cordon-bleu-1",
        price: "16,90 €",
        allergens: ["A", "C", "G", "M"],
        locales: {
          de: { name: "Cordon Bleu (Schinken & Käse)", desc: "Gefüllt mit Schinken und Käse, mit Kartoffeln." },
          en: { name: "Cordon Bleu (ham & cheese)", desc: "Filled with ham and cheese, with potatoes." },
          it: { name: "Cordon Bleu (prosciutto e formaggio)", desc: "Ripieno di prosciutto e formaggio, con patate." },
        },
      },
      {
        id: "cordon-bleu-2",
        price: "17,90 €",
        allergens: ["A", "C", "G", "M"],
        locales: {
          de: { name: "Cordon Bleu (Champignon)", desc: "Gefüllt mit Schinken, Champignon, Käse, mit Kartoffeln." },
          en: { name: "Cordon Bleu (mushroom)", desc: "Filled with ham, mushroom, cheese, with potatoes." },
          it: { name: "Cordon Bleu (funghi)", desc: "Ripieno di prosciutto, funghi, formaggio, con patate." },
        },
      },
      {
        id: "cordon-bleu-3",
        price: "17,90 €",
        allergens: ["A", "C", "G", "M"],
        locales: {
          de: { name: "Cordon Bleu (Ananas)", desc: "Gefüllt mit Schinken, Ananas, Käse, mit Kartoffeln." },
          en: { name: "Cordon Bleu (pineapple)", desc: "Filled with ham, pineapple, cheese, with potatoes." },
          it: { name: "Cordon Bleu (ananas)", desc: "Ripieno di prosciutto, ananas, formaggio, con patate." },
        },
      },
      {
        id: "cordon-bleu-4",
        price: "18,50 €",
        allergens: ["A", "C", "G", "M"],
        locales: {
          de: { name: "Cordon Bleu (Speck, Zwiebel, Knoblauch)", desc: "Mit Kartoffeln." },
          en: { name: "Cordon Bleu (bacon, onion, garlic)", desc: "With potatoes." },
          it: { name: "Cordon Bleu (pancetta, cipolla, aglio)", desc: "Con patate." },
        },
      },
      {
        id: "cordon-bleu-5",
        price: "18,50 €",
        allergens: ["A", "C", "G", "M"],
        locales: {
          de: { name: "Cordon Bleu (Schinken, Salami, Pfefferoni)", desc: "Scharf, mit Kartoffeln." },
          en: { name: "Cordon Bleu (ham, salami, chili)", desc: "Spicy, with potatoes." },
          it: { name: "Cordon Bleu (prosciutto, salame, peperoncino)", desc: "Piccante, con patate." },
        },
      },
      {
        id: "cordon-bleu-6",
        price: "19,00 €",
        allergens: ["A", "C", "G", "M"],
        locales: {
          de: { name: "Cordon Bleu (Schinken, Salami, Speck)", desc: "Mit Kartoffeln." },
          en: { name: "Cordon Bleu (ham, salami, bacon)", desc: "With potatoes." },
          it: { name: "Cordon Bleu (prosciutto, salame, pancetta)", desc: "Con patate." },
        },
      },
    ],
  },

  // ---------- PIZZA ----------
  {
    id: "pizza",
    locales: { de: "Hausgemachte Pizza", en: "Homemade pizza", it: "Pizza fatta in casa" },
    dishes: [
      {
        id: "margeritha",
        price: "11,00 €",
        allergens: ["A", "C", "G"],
        locales: {
          de: { name: "Margeritha", desc: "Tomaten, Mozzarella." },
          en: { name: "Margherita", desc: "Tomato, mozzarella." },
          it: { name: "Margherita", desc: "Pomodoro, mozzarella." },
        },
      },
      {
        id: "al-tonno",
        price: "13,00 €",
        allergens: ["A", "C", "D", "G"],
        locales: {
          de: { name: "Al Tonno", desc: "Tomaten, Mozzarella, Thunfisch, Zwiebeln." },
          en: { name: "Al Tonno", desc: "Tomato, mozzarella, tuna, onion." },
          it: { name: "Al Tonno", desc: "Pomodoro, mozzarella, tonno, cipolla." },
        },
      },
      {
        id: "salami",
        price: "13,00 €",
        allergens: ["A", "C", "G"],
        locales: {
          de: { name: "Salami", desc: "Tomaten, Mozzarella, Salami." },
          en: { name: "Salami", desc: "Tomato, mozzarella, salami." },
          it: { name: "Salami", desc: "Pomodoro, mozzarella, salame." },
        },
      },
      {
        id: "prosciutto",
        price: "13,00 €",
        allergens: ["A", "C", "G"],
        locales: {
          de: { name: "Prosciutto", desc: "Tomaten, Mozzarella, Schinken." },
          en: { name: "Prosciutto", desc: "Tomato, mozzarella, ham." },
          it: { name: "Prosciutto", desc: "Pomodoro, mozzarella, prosciutto." },
        },
      },
      {
        id: "verdure",
        price: "13,00 €",
        allergens: ["A", "C", "G"],
        locales: {
          de: { name: "Verdure", desc: "Tomaten, Mozzarella, verschiedene Gemüsesorten." },
          en: { name: "Verdure", desc: "Tomato, mozzarella, mixed vegetables." },
          it: { name: "Verdure", desc: "Pomodoro, mozzarella, verdure miste." },
        },
      },
      {
        id: "siciliana",
        price: "14,00 €",
        allergens: ["A", "C", "G", "D"],
        locales: {
          de: { name: "Siciliana", desc: "Tomaten, Mozzarella, Sardellen, Oliven, Kapern." },
          en: { name: "Siciliana", desc: "Tomato, mozzarella, anchovies, olives, capers." },
          it: { name: "Siciliana", desc: "Pomodoro, mozzarella, acciughe, olive, capperi." },
        },
      },
      {
        id: "quattro-stagioni",
        price: "14,00 €",
        allergens: ["A", "C", "G", "O"],
        locales: {
          de: { name: "Quattro Stagioni", desc: "Tomaten, Mozzarella, Schinken, Champignons, Artischocken." },
          en: { name: "Quattro Stagioni", desc: "Tomato, mozzarella, ham, mushrooms, artichokes." },
          it: { name: "Quattro Stagioni", desc: "Pomodoro, mozzarella, prosciutto, funghi, carciofi." },
        },
      },
      {
        id: "diavola",
        price: "14,00 €",
        allergens: ["A", "C", "G"],
        locales: {
          de: { name: "Diavola", desc: "Tomaten, Mozzarella, Salami, scharfe Pfefferoni." },
          en: { name: "Diavola", desc: "Tomato, mozzarella, salami, spicy chili." },
          it: { name: "Diavola", desc: "Pomodoro, mozzarella, salame, peperoncino piccante." },
        },
      },
      {
        id: "palermo",
        price: "14,50 €",
        allergens: ["A", "C", "G", "O"],
        locales: {
          de: { name: "Palermo", desc: "Tomaten, Mozzarella, Schinken, Salami, Champignons." },
          en: { name: "Palermo", desc: "Tomato, mozzarella, ham, salami, mushrooms." },
          it: { name: "Palermo", desc: "Pomodoro, mozzarella, prosciutto, salame, funghi." },
        },
      },
      {
        id: "milano",
        price: "14,00 €",
        allergens: ["A", "C", "G", "D", "F"],
        locales: {
          de: { name: "Milano", desc: "Tomaten, Mozzarella, Thunfisch, Salami, Pfefferoni." },
          en: { name: "Milano", desc: "Tomato, mozzarella, tuna, salami, chili." },
          it: { name: "Milano", desc: "Pomodoro, mozzarella, tonno, salame, peperoncino." },
        },
      },
      {
        id: "toskana",
        price: "14,00 €",
        allergens: ["A", "C", "G"],
        locales: {
          de: { name: "Toscana", desc: "Tomaten, Mozzarella, Speck, Knoblauch, Pfefferoni." },
          en: { name: "Toscana", desc: "Tomato, mozzarella, bacon, garlic, chili." },
          it: { name: "Toscana", desc: "Pomodoro, mozzarella, pancetta, aglio, peperoncino." },
        },
      },
      {
        id: "patrone",
        price: "15,00 €",
        allergens: ["A", "C", "G"],
        locales: {
          de: { name: "Patrone", desc: "Tomaten, Mozzarella, Speck, Schinken, Salami." },
          en: { name: "Patrone", desc: "Tomato, mozzarella, bacon, ham, salami." },
          it: { name: "Patrone", desc: "Pomodoro, mozzarella, pancetta, prosciutto, salame." },
        },
      },
      {
        id: "hawaii",
        price: "15,00 €",
        allergens: ["A", "C", "G"],
        locales: {
          de: { name: "Hawaii", desc: "Tomaten, Mozzarella, Ananas, Schinken." },
          en: { name: "Hawaii", desc: "Tomato, mozzarella, pineapple, ham." },
          it: { name: "Hawaii", desc: "Pomodoro, mozzarella, ananas, prosciutto." },
        },
      },
      {
        id: "mafiosi",
        price: "15,00 €",
        allergens: ["A", "C", "G", "O"],
        locales: {
          de: { name: "Mafiosi", desc: "Tomaten, Salami, Mozzarella, Schinken, Champignons, Pfefferoni scharf." },
          en: { name: "Mafiosi", desc: "Tomato, salami, mozzarella, ham, mushrooms, spicy chili." },
          it: { name: "Mafiosi", desc: "Pomodoro, salame, mozzarella, prosciutto, funghi, peperoncino piccante." },
        },
      },
      {
        id: "provinciale",
        price: "16,00 €",
        allergens: ["A", "C", "G", "O"],
        locales: {
          de: { name: "Provinciale", desc: "Tomaten, Mozzarella, Schinken, Salami, Speck, Mais, Pfefferoni." },
          en: { name: "Provinciale", desc: "Tomato, mozzarella, ham, salami, bacon, corn, chili." },
          it: { name: "Provinciale", desc: "Pomodoro, mozzarella, prosciutto, salame, pancetta, mais, peperoncino." },
        },
      },
      {
        id: "capricciosa",
        price: "16,00 €",
        allergens: ["A", "C", "D", "G", "O"],
        locales: {
          de: { name: "Capricciosa", desc: "Tomaten, Mozzarella, Oliven, Schinken, Champignons, Artischocken, Sardellen." },
          en: { name: "Capricciosa", desc: "Tomato, mozzarella, olives, ham, mushrooms, artichokes, anchovies." },
          it: { name: "Capricciosa", desc: "Pomodoro, mozzarella, olive, prosciutto, funghi, carciofi, acciughe." },
        },
      },
      {
        id: "rustica",
        price: "16,00 €",
        allergens: ["A", "C", "D", "G", "O"],
        locales: {
          de: { name: "Rustica", desc: "Tomaten, Mozzarella, Schinken, Champignons, Artischocken, Sardellen, Oliven, Spiegelei." },
          en: { name: "Rustica", desc: "Tomato, mozzarella, ham, mushrooms, artichokes, anchovies, olives, fried egg." },
          it: { name: "Rustica", desc: "Pomodoro, mozzarella, prosciutto, funghi, carciofi, acciughe, olive, uovo." },
        },
      },
      {
        id: "frutti-di-mare",
        price: "17,00 €",
        allergens: ["A", "B", "C", "G", "R"],
        locales: {
          de: { name: "Frutti di Mare", desc: "Tomaten, Mozzarella, Meeresfrüchte, Zwiebeln." },
          en: { name: "Frutti di Mare", desc: "Tomato, mozzarella, seafood, onion." },
          it: { name: "Frutti di Mare", desc: "Pomodoro, mozzarella, frutti di mare, cipolla." },
        },
      },
    ],
  },

  // ---------- SPAGHETTI ----------
  {
    id: "pasta",
    locales: { de: "Spaghetti", en: "Spaghetti", it: "Spaghetti" },
    dishes: [
      {
        id: "spaghetti-carbonara",
        price: "15,90 €",
        allergens: ["A", "C", "G", "L"],
        locales: {
          de: { name: "Spaghetti Carbonara", desc: "Mit Schinken, Rahmsauce, Knoblauch, Petersilie." },
          en: { name: "Spaghetti Carbonara", desc: "With ham, cream sauce, garlic, parsley." },
          it: { name: "Spaghetti Carbonara", desc: "Con prosciutto, panna, aglio, prezzemolo." },
        },
      },
      {
        id: "spaghetti-arrabiata",
        price: "15,90 €",
        allergens: ["A", "C", "G", "L", "O"],
        locales: {
          de: { name: "Spaghetti Arrabiata", desc: "Mit Speck, Pfefferoni scharf, Knoblauch, Tomatensauce, Zwiebeln, Petersilie." },
          en: { name: "Spaghetti Arrabiata", desc: "With bacon, spicy chili, garlic, tomato sauce, onion, parsley." },
          it: { name: "Spaghetti Arrabbiata", desc: "Con pancetta, peperoncino, aglio, salsa di pomodoro, cipolla, prezzemolo." },
        },
      },
      {
        id: "spaghetti-frutti-di-mare",
        price: "17,50 €",
        allergens: ["A", "B", "C", "R"],
        locales: {
          de: { name: "Spaghetti Frutti di Mare", desc: "Meeresfrüchte, Tomatensauce, Petersilie und Knoblauch." },
          en: { name: "Spaghetti Frutti di Mare", desc: "Seafood, tomato sauce, parsley and garlic." },
          it: { name: "Spaghetti Frutti di Mare", desc: "Frutti di mare, salsa di pomodoro, prezzemolo e aglio." },
        },
      },
    ],
  },

  // ---------- SALATE ----------
  {
    id: "salate",
    locales: { de: "Salate", en: "Salads", it: "Insalate" },
    dishes: [
      {
        id: "gruener-salat",
        price: "3,50 €",
        allergens: ["M"],
        locales: {
          de: { name: "Grüner Salat", desc: "Frischer Blattsalat mit Dressing." },
          en: { name: "Green salad", desc: "Fresh leaf salad with dressing." },
          it: { name: "Insalata verde", desc: "Insalata fresca con condimento." },
        },
      },
      {
        id: "beilagen-salat",
        price: "4,90 €",
        allergens: ["M"],
        locales: {
          de: { name: "Beilagen-Salat", desc: "Kleine Beilage aus Gurke, Tomate, Paprika." },
          en: { name: "Side salad", desc: "Small side of cucumber, tomato, pepper." },
          it: { name: "Insalata di contorno", desc: "Piccolo contorno di cetriolo, pomodoro, peperone." },
        },
      },
      {
        id: "kleiner-griechischer",
        price: "6,50 €",
        allergens: ["M"],
        locales: {
          de: { name: "Kleiner griechischer Salat", desc: "Tomaten, Gurken, Oliven, Zwiebeln und Feta-Käse." },
          en: { name: "Small Greek salad", desc: "Tomato, cucumber, olives, onion and feta cheese." },
          it: { name: "Insalata greca piccola", desc: "Pomodoro, cetriolo, olive, cipolla e feta." },
        },
      },
      {
        id: "bauernsalat",
        price: "15,90 €",
        allergens: ["G", "M"],
        locales: {
          de: { name: "Bauernsalat", desc: "Mit Tomaten, Gurken, Oliven, Zwiebeln und Feta-Käse." },
          en: { name: "Village salad", desc: "With tomato, cucumber, olives, onion and feta cheese." },
          it: { name: "Insalata contadina", desc: "Con pomodoro, cetriolo, olive, cipolla e feta." },
        },
      },
      {
        id: "bunter-salat-teller-thunfisch",
        price: "15,90 €",
        allergens: ["M"],
        locales: {
          de: { name: "Bunter Salat-Teller mit Thunfisch", desc: "Großer gemischter Salat mit Thunfisch." },
          en: { name: "Mixed salad plate with tuna", desc: "Large mixed salad with tuna." },
          it: { name: "Insalata mista con tonno", desc: "Insalata mista grande con tonno." },
        },
      },
      {
        id: "bunter-salat-teller-huhn",
        price: "15,90 €",
        allergens: ["M"],
        locales: {
          de: { name: "Bunter Salat-Teller mit Hühnerfilet", desc: "Großer gemischter Salat mit gegrilltem Hühnerfilet." },
          en: { name: "Mixed salad plate with chicken", desc: "Large mixed salad with grilled chicken fillet." },
          it: { name: "Insalata mista con pollo", desc: "Insalata mista grande con filetto di pollo grigliato." },
        },
      },
      {
        id: "bunter-salat-teller-gyros",
        price: "15,90 €",
        allergens: ["M", "G"],
        locales: {
          de: { name: "Bunter Salat-Teller mit Gyros", desc: "Mit Gyros und Zaziki. Auf Wunsch mit Pita-Knoblauch-Brot (3,50 €)." },
          en: { name: "Mixed salad plate with gyros", desc: "With gyros and tzatziki. Optional garlic pita (€3.50)." },
          it: { name: "Insalata mista con gyros", desc: "Con gyros e tzatziki. Pita all'aglio opzionale (3,50 €)." },
        },
      },
    ],
  },

  // ---------- KINDER ----------
  {
    id: "kinder",
    locales: { de: "Für unsere kleinen Gäste", en: "For our little guests", it: "Per i piccoli ospiti" },
    dishes: [
      {
        id: "kinder-gyros",
        price: "7,50 €",
        allergens: [],
        locales: {
          de: { name: "Gyros (Kinder)", desc: "Mit Pommes. Bis 12 Jahre." },
          en: { name: "Gyros (kids)", desc: "With fries. Up to 12 years." },
          it: { name: "Gyros (bambini)", desc: "Con patatine. Fino a 12 anni." },
        },
      },
      {
        id: "kinder-huehner-schnitzel",
        price: "7,90 €",
        allergens: ["A", "C"],
        locales: {
          de: { name: "Hühner-Schnitzel (Kinder)", desc: "Mit Pommes. Bis 12 Jahre." },
          en: { name: "Chicken schnitzel (kids)", desc: "With fries. Up to 12 years." },
          it: { name: "Cotoletta di pollo (bambini)", desc: "Con patatine. Fino a 12 anni." },
        },
      },
      {
        id: "kinder-souvlaki",
        price: "7,80 €",
        allergens: [],
        locales: {
          de: { name: "Souvlaki-Spieß (Kinder)", desc: "1 Stück mit Pommes. Bis 12 Jahre." },
          en: { name: "Souvlaki skewer (kids)", desc: "1 piece with fries. Up to 12 years." },
          it: { name: "Spiedino Souvlaki (bambini)", desc: "1 pezzo con patatine. Fino a 12 anni." },
        },
      },
    ],
  },

  // ---------- NACHSPEISEN ----------
  {
    id: "nachspeisen",
    locales: { de: "Nachspeisen", en: "Desserts", it: "Dolci" },
    dishes: [
      {
        id: "palatschinke",
        price: "4,40 €",
        allergens: ["A", "C", "E", "G", "H"],
        locales: {
          de: { name: "Palatschinke", desc: "1 Stück mit Marillenmarmelade." },
          en: { name: "Pancake", desc: "1 piece with apricot jam." },
          it: { name: "Palatschinke", desc: "1 pezzo con marmellata di albicocche." },
        },
      },
      {
        id: "galaktoboureko",
        price: "9,50 €",
        allergens: ["A", "C", "G", "E", "H"],
        locales: {
          de: { name: "Galaktoboureko", desc: "Blätterteig gefüllt mit feiner Gries-Creme, mit 1 Kugel Vanilleeis." },
          en: { name: "Galaktoboureko", desc: "Filo pastry filled with fine semolina cream, with 1 scoop of vanilla ice cream." },
          it: { name: "Galaktoboureko", desc: "Pasta filo ripiena di crema di semolino, con 1 pallina di gelato alla vaniglia." },
        },
      },
      {
        id: "eis-palatschinke",
        price: "9,90 €",
        allergens: ["A", "C", "G", "E", "H"],
        locales: {
          de: { name: "Eis-Palatschinke", desc: "Mit Vanilleeis, Schokosauce und Schlagobers." },
          en: { name: "Ice cream pancake", desc: "With vanilla ice cream, chocolate sauce and whipped cream." },
          it: { name: "Palatschinke con gelato", desc: "Con gelato alla vaniglia, salsa al cioccolato e panna." },
        },
      },
      {
        id: "schoko-nuss-kuchen",
        price: "9,90 €",
        allergens: ["A", "C", "E", "G", "H"],
        locales: {
          de: { name: "Schoko-Nuss-Kuchen", desc: "Mit Vanilleeis, Schokosauce, Schlagobers." },
          en: { name: "Chocolate-nut cake", desc: "With vanilla ice cream, chocolate sauce, whipped cream." },
          it: { name: "Torta cioccolato e noci", desc: "Con gelato alla vaniglia, salsa al cioccolato, panna." },
        },
      },
    ],
  },
];

// Allergen legend (translation keys handled in translations.ts)
export const allergenLegend: { code: AllergenCode; key: string }[] = [
  { code: "A", key: "allergenA" },
  { code: "B", key: "allergenB" },
  { code: "C", key: "allergenC" },
  { code: "D", key: "allergenD" },
  { code: "E", key: "allergenE" },
  { code: "F", key: "allergenF" },
  { code: "G", key: "allergenG" },
  { code: "H", key: "allergenH" },
  { code: "L", key: "allergenL" },
  { code: "M", key: "allergenM" },
  { code: "N", key: "allergenN" },
  { code: "O", key: "allergenO" },
  { code: "P", key: "allergenP" },
  { code: "R", key: "allergenR" },
];
