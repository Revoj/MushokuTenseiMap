/* =========================================================
   ÁRBOL GENEALÓGICO — casas, personas y uniones.
   Coordenadas en un lienzo de 2000 × 1460 (centro del retrato).
   c: id de MT.characters (enlaza a su ficha y usa su imagen).
   r: razas de su sangre · h: casa · unk: mencionado/desconocido · sp: spoiler
   Relaciones basadas en el árbol de la familia Greyrat hecho por fans.
   ========================================================= */
window.MT = window.MT || {};

MT.family = {
  w: 2000, h: 1460,
  races: {
    human:  { col: "#2f7fd0", n: { es: "Humano", en: "Human" } },
    elf:    { col: "#f2c418", n: { es: "Elfo", en: "Elf" } },
    demon:  { col: "#7b4bb5", n: { es: "Demonio", en: "Demon" } },
    beast:  { col: "#e2287a", n: { es: "Bestia", en: "Beast" } },
    hobbit: { col: "#f0a35a", n: { es: "Hobbit", en: "Hobbit" } }
  },
  houses: {
    asura:    { col: "#2aa9e0", n: { es: "Anemoi Asura", en: "Anemoi Asura" }, banner: [1715, 612] },
    boreas:   { col: "#e0262b", n: { es: "Boreas Greyrat", en: "Boreas Greyrat" }, banner: [1190, 150] },
    notos:    { col: "#f2941e", n: { es: "Notos Greyrat", en: "Notos Greyrat" }, banner: [870, 186] },
    grimoire: { col: "#1a9e93", n: { es: "Grimoire", en: "Grimoire" }, banner: [222, 270] },
    latreia:  { col: "#c3d12b", n: { es: "Latreia", en: "Latreia" }, banner: [492, 128] },
    migurd:   { col: "#1d4f9e", n: { es: "Clan Migurdia", en: "Migurdia clan" } },
    superd:   { col: "#1e8a3a", n: { es: "Clan Superdia", en: "Superdia clan" } },
    lilia:    { col: "#8e2a7a", n: { es: "Familia de Lilia", en: "Lilia's family" } },
    eurus:    { col: "#1e5a2e", n: { es: "Eurus Greyrat", en: "Eurus Greyrat" } },
    sylph:    { col: "#a9a9a9", n: { es: "Familia de Sylphiette", en: "Sylphiette's family" } }
  },
  people: [
    /* Latreia */
    { id: "ralkan", n: "Ralkan Latreia", h: "latreia", r: ["human"], x: 563, y: 210 },
    { id: "melody", n: "Melody Latreia", h: "latreia", r: ["human"], x: 642, y: 210 },
    { id: "carlyle", n: "Carlyle (Granz) Latreia", h: "latreia", r: ["human"], x: 525, y: 330 },
    { id: "claire", n: "Claire Latreia", h: "latreia", r: ["human"], x: 605, y: 330 },
    { id: "saula", n: "Saula Latreia", h: "latreia", r: ["human"], x: 375, y: 495 },
    { id: "anise", n: "Anise Latreia", h: "latreia", r: ["human"], x: 470, y: 495 },
    { id: "edgar", n: "Edgar Latreia", h: "latreia", r: ["human"], x: 563, y: 495 },
    { id: "therese", n: "Therese Latreia", h: "latreia", r: ["human"], x: 657, y: 495 },
    { id: "zenith", c: "zenith", h: "latreia", r: ["human"], x: 782, y: 500 },
    /* Grimoire */
    { id: "harry", n: "Harry Grimoire", h: "grimoire", r: ["human"], x: 180, y: 360 },
    { id: "harrywife", n: { es: "Esposa de Harry", en: "Harry's wife" }, h: "grimoire", r: ["hobbit"], unk: 1, x: 258, y: 360 },
    { id: "cliffdad", n: { es: "Padre de Cliff", en: "Cliff's father" }, h: "grimoire", r: ["human", "hobbit"], x: 213, y: 570 },
    { id: "cliffmom", n: { es: "Madre de Cliff", en: "Cliff's mother" }, h: "grimoire", r: ["human"], unk: 1, x: 291, y: 570 },
    { id: "cliff", c: "cliff", h: "grimoire", r: ["human", "hobbit"], x: 250, y: 720 },
    { id: "elinalise", c: "elinalise", h: "sylph", r: ["elf"], x: 360, y: 720 },
    { id: "elinapartner", n: { es: "Pareja de Elinalise", en: "Elinalise's partner" }, h: "sylph", r: ["human"], unk: 1, x: 457, y: 720 },
    { id: "laws", n: "Laws", mal: "/images/characters/8/267241.jpg", h: "sylph", r: ["elf", "human"], x: 415, y: 830 },
    { id: "sylphmom", n: { es: "Madre de Sylphie", en: "Sylphie's mother" }, h: "sylph", r: ["human", "beast"], x: 495, y: 830 },
    { id: "sylphiette", c: "sylphiette", h: "sylph", r: ["human", "elf", "beast"], x: 735, y: 980 },
    { id: "clive", n: "Clive Grimoire", h: "grimoire", r: ["human", "elf", "hobbit"], x: 303, y: 1160, sp: 1 },
    { id: "lucie", c: "lucie", h: "notos", r: ["human", "elf", "beast"], x: 382, y: 1160, sp: 1 },
    { id: "sieghart", c: "sieghart", h: "notos", r: ["human", "elf", "beast"], x: 480, y: 1160, sp: 1 },
    { id: "roland", n: "Roland Grimoire", h: "grimoire", r: ["human", "elf", "beast", "hobbit"], x: 342, y: 1268, sp: 1 },
    /* Notos Greyrat y familia de Lilia */
    { id: "amarant", n: "Amarant Notos Greyrat", h: "notos", r: ["human"], x: 980, y: 262 },
    { id: "valentine", n: "Valentine Notos Greyrat", h: "notos", r: ["human"], x: 1058, y: 262 },
    { id: "augusta", n: "Augusta", h: "lilia", r: ["human"], x: 960, y: 385 },
    { id: "flute", n: "Flute", h: "lilia", r: ["human"], x: 1037, y: 385 },
    { id: "paul", c: "paul", h: "notos", r: ["human"], x: 890, y: 505 },
    { id: "lilia", c: "lilia", h: "lilia", r: ["human"], x: 998, y: 505 },
    { id: "pilemon", c: "pilemon", h: "notos", r: ["human"], x: 1147, y: 485 },
    { id: "pilemonwife", n: { es: "Esposa de Pilemon", en: "Pilemon's wife" }, h: "notos", r: ["human"], unk: 1, x: 1225, y: 485 },
    { id: "pilemonson", n: { es: "Primogénito de Pilemon", en: "Pilemon's first son" }, h: "notos", r: ["human"], unk: 1, x: 1137, y: 675 },
    { id: "luke", c: "luke", h: "notos", r: ["human"], x: 1240, y: 675 },
    /* Boreas Greyrat */
    { id: "sauros", c: "sauros", h: "boreas", r: ["human"], x: 1302, y: 265 },
    { id: "saurowife", n: { es: "Esposa de Sauros", en: "Sauros's wife" }, h: "boreas", r: ["human"], unk: 1, x: 1382, y: 265 },
    { id: "philip", c: "philip", h: "boreas", r: ["human"], x: 1342, y: 465 },
    { id: "hilda", c: "hilda", h: "boreas", r: ["human"], x: 1418, y: 465 },
    { id: "james", n: "James Boreas Greyrat", h: "boreas", r: ["human"], x: 1546, y: 465 },
    { id: "gordon", n: "Gordon Boreas Greyrat", h: "boreas", r: ["human"], x: 1641, y: 465 },
    { id: "eurusgirl", n: { es: "Hija de los Eurus Greyrat", en: "Daughter of Eurus Greyrat" }, h: "eurus", r: ["human"], unk: 1, x: 1722, y: 465 },
    { id: "sevensons", n: { es: "Los otros siete hijos de Sauros", en: "Sauros's seven other sons" }, h: "boreas", r: ["human"], multi: 1, unk: 1, x: 1875, y: 465 },
    { id: "philipsons", n: { es: "Los dos hijos de Philip", en: "Philip's two sons" }, h: "boreas", r: ["human"], multi: 1, unk: 1, x: 1422, y: 960 },
    { id: "eris", c: "eris", h: "boreas", r: ["human"], x: 1000, y: 965 },
    /* Superdia y Migurdia */
    { id: "ruijerd", c: "ruijerd", h: "superd", r: ["demon"], x: 648, y: 705 },
    { id: "norn", c: "norn", h: "notos", r: ["human"], x: 757, y: 705 },
    { id: "luicelia", n: "Luicelia Superdia", h: "superd", r: ["demon", "human"], x: 703, y: 820, sp: 1 },
    { id: "rokari", c: "rokari", h: "migurd", r: ["demon"], x: 585, y: 1115 },
    { id: "rowin", c: "rowin", h: "migurd", r: ["demon"], x: 662, y: 1115 },
    { id: "roxy", c: "roxy", h: "migurd", r: ["demon"], x: 792, y: 1175 },
    /* Rudeus y sus descendientes */
    { id: "rudeus", c: "rudeus", h: "notos", r: ["human"], x: 893, y: 1045, big: 1 },
    { id: "lara", c: "lara", h: "notos", r: ["human", "demon"], x: 898, y: 1262, sp: 1 },
    { id: "lily", n: "Lily Greyrat", h: "notos", r: ["human", "demon"], x: 995, y: 1262, sp: 1 },
    { id: "ars", c: "ars_g", h: "notos", r: ["human"], x: 1083, y: 1155, sp: 1 },
    { id: "aisha", c: "aisha", h: "lilia", r: ["human"], x: 1180, y: 1155 },
    { id: "leroy", n: "Leroy Greyrat", h: "notos", r: ["human"], x: 1123, y: 1272, sp: 1 },
    { id: "leroywife", n: { es: "Esposa de Leroy", en: "Leroy's wife" }, h: "notos", r: ["human"], unk: 1, x: 1203, y: 1272, sp: 1 },
    { id: "ferris", n: "Ferris Greyrat", h: "notos", r: ["human"], x: 1163, y: 1385, sp: 1 },
    { id: "christina", n: "Christina Greyrat", h: "notos", r: ["human", "elf", "beast"], x: 1338, y: 1135, sp: 1 },
    { id: "edward", n: "Edward Anemoi Asura", h: "asura", r: ["human"], x: 1420, y: 1135, sp: 1 },
    /* Anemoi Asura */
    { id: "firstqueen", n: { es: "Primera reina", en: "First queen" }, h: "asura", r: ["human"], unk: 1, x: 1634, y: 710 },
    { id: "asuraking", n: { es: "Rey de Asura", en: "King of Asura" }, h: "asura", r: ["human"], x: 1712, y: 710 },
    { id: "kingconsort", n: { es: "Consorte del rey", en: "King's consort" }, h: "asura", r: ["human"], unk: 1, x: 1790, y: 710 },
    { id: "firstprincess", n: { es: "Primera princesa", en: "First princess" }, h: "asura", r: ["human"], unk: 1, x: 1585, y: 855 },
    { id: "grabellconsort", n: { es: "Consorte de Grabell", en: "Grabell's consort" }, h: "asura", r: ["human"], unk: 1, x: 1717, y: 855 },
    { id: "grabell", c: "grabell", h: "asura", r: ["human"], x: 1797, y: 855 },
    { id: "halfaus", n: { es: "Halfaus, segundo príncipe", en: "Halfaus, second prince" }, h: "asura", r: ["human"], x: 1893, y: 855 },
    { id: "grabellkid", n: { es: "Primer hijo de Grabell", en: "Grabell's first child" }, h: "asura", r: ["human"], unk: 1, x: 1715, y: 960 },
    { id: "granel", n: "Granel Zafin Asura", h: "asura", r: ["human"], unk: 1, x: 1797, y: 960 },
    { id: "ariel", c: "ariel", h: "asura", r: ["human"], x: 1672, y: 1100, big: 1 },
    { id: "arielconsorts", n: { es: "Consortes de la reina", en: "The queen's consorts" }, h: "asura", r: ["human"], multi: 1, unk: 1, x: 1800, y: 1060, sp: 1 },
    { id: "sariel", n: "Sariel Anemoi Asura", h: "asura", r: ["human"], x: 1530, y: 1225, sp: 1 },
    { id: "arielkids", n: { es: "Otros hijos de la reina", en: "The queen's other children" }, h: "asura", r: ["human"], multi: 1, unk: 1, x: 1860, y: 1200, sp: 1 }
  ],
  /* a + b → hijos */
  unions: [
    { a: "ralkan", b: "melody", kids: ["claire"] },
    { a: "carlyle", b: "claire", kids: ["saula", "anise", "edgar", "therese", "zenith"] },
    { a: "harry", b: "harrywife", kids: ["cliffdad"] },
    { a: "cliffdad", b: "cliffmom", kids: ["cliff"] },
    { a: "cliff", b: "elinalise", kids: ["clive"], sp: 1 },
    { a: "elinalise", b: "elinapartner", kids: ["laws"] },
    { a: "laws", b: "sylphmom", kids: ["sylphiette"] },
    { a: "amarant", b: "valentine", kids: ["paul", "pilemon"], by: 325 },
    { a: "augusta", b: "flute", kids: ["lilia"] },
    { a: "paul", b: "zenith", kids: ["rudeus", "norn"], by: 590 },
    { a: "paul", b: "lilia", kids: ["aisha"], by: 785 },
    { a: "pilemon", b: "pilemonwife", kids: ["pilemonson", "luke"] },
    { a: "sauros", b: "saurowife", kids: ["philip", "james", "gordon", "sevensons"] },
    { a: "gordon", b: "eurusgirl", kids: [] },
    { a: "philip", b: "hilda", kids: ["eris", "philipsons"] },
    { a: "ruijerd", b: "norn", kids: ["luicelia"], sp: 1 },
    { a: "rokari", b: "rowin", kids: ["roxy"] },
    { a: "sylphiette", b: "rudeus", kids: ["lucie", "sieghart", "christina"], by: 1078 },
    { a: "rudeus", b: "eris", kids: ["ars"], sp: 1 },
    { a: "rudeus", b: "roxy", kids: ["lara", "lily"], sp: 1 },
    { a: "ars", b: "aisha", kids: ["leroy"], sp: 1 },
    { a: "leroy", b: "leroywife", kids: ["ferris"], sp: 1 },
    { a: "clive", b: "lucie", kids: ["roland"], sp: 1 },
    { a: "christina", b: "edward", kids: [], sp: 1 },
    { a: "firstqueen", b: "asuraking", kids: ["firstprincess", "grabell"], by: 778 },
    { a: "asuraking", b: "kingconsort", kids: ["halfaus", "ariel"], by: 800 },
    { a: "grabellconsort", b: "grabell", kids: ["grabellkid", "granel"] },
    { a: "ariel", b: "arielconsorts", kids: ["edward", "sariel", "arielkids"], sp: 1 }
  ]
};
