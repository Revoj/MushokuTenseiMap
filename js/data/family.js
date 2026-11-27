/* =========================================================
   ÁRBOL GENEALÓGICO — casas, personas y uniones.
   Coordenadas en un lienzo de 2380 × 1460 (centro del retrato).
   c: id de MT.characters (enlaza a su ficha y usa su imagen).
   r: razas de su sangre · h: casa · unk: mencionado/desconocido · sp: spoiler
   Relaciones basadas en el árbol de la familia Greyrat hecho por fans.
   ========================================================= */
window.MT = window.MT || {};

MT.family = {
  w: 2380, h: 1460,
  races: {
    human:  { col: "#2f7fd0", n: { es: "Humano", en: "Human" } },
    elf:    { col: "#f2c418", n: { es: "Elfo", en: "Elf" } },
    demon:  { col: "#7b4bb5", n: { es: "Demonio", en: "Demon" } },
    beast:  { col: "#e2287a", n: { es: "Bestia", en: "Beast" } },
    hobbit: { col: "#f0a35a", n: { es: "Hobbit", en: "Hobbit" } }
  },
  houses: {
    asura:    { col: "#2aa9e0", n: { es: "Anemoi Asura", en: "Anemoi Asura" }, banner: [2024, 612] },
    boreas:   { col: "#e0262b", n: { es: "Boreas Greyrat", en: "Boreas Greyrat" }, banner: [1404, 150] },
    notos:    { col: "#f2941e", n: { es: "Notos Greyrat", en: "Notos Greyrat" }, banner: [1027, 186] },
    grimoire: { col: "#1a9e93", n: { es: "Grimoire", en: "Grimoire" }, banner: [262, 270] },
    latreia:  { col: "#c3d12b", n: { es: "Latreia", en: "Latreia" }, banner: [581, 128] },
    migurd:   { col: "#1d4f9e", n: { es: "Clan Migurdia", en: "Migurdia clan" } },
    superd:   { col: "#1e8a3a", n: { es: "Clan Superdia", en: "Superdia clan" } },
    lilia:    { col: "#8e2a7a", n: { es: "Familia de Lilia", en: "Lilia's family" } },
    eurus:    { col: "#1e5a2e", n: { es: "Eurus Greyrat", en: "Eurus Greyrat" } },
    sylph:    { col: "#a9a9a9", n: { es: "Familia de Sylphiette", en: "Sylphiette's family" } }
  },
  people: [
    /* Latreia */
    { id: "ralkan", n: "Ralkan Latreia", h: "latreia", r: ["human"], x: 664, y: 210 },
    { id: "melody", n: "Melody Latreia", h: "latreia", r: ["human"], x: 758, y: 210 },
    { id: "carlyle", n: "Carlyle (Granz) Latreia", h: "latreia", r: ["human"], x: 620, y: 330 },
    { id: "claire", c: "claire", h: "latreia", r: ["human"], x: 714, y: 330 },
    { id: "saula", n: "Saula Latreia", h: "latreia", r: ["human"], x: 442, y: 495 },
    { id: "anise", n: "Anise Latreia", h: "latreia", r: ["human"], x: 555, y: 495 },
    { id: "edgar", n: "Edgar Latreia", h: "latreia", r: ["human"], x: 664, y: 495 },
    { id: "therese", c: "therese", h: "latreia", r: ["human"], x: 775, y: 495 },
    { id: "zenith", c: "zenith", h: "latreia", r: ["human"], x: 923, y: 500 },
    /* Grimoire */
    { id: "harry", img: "https://static.wikia.nocookie.net/mushokutensei/images/2/25/Harry_Grimoire_.jpg/revision/latest/scale-to-width-down/400?cb=20240716110504", n: "Harry Grimoire", h: "grimoire", r: ["human"], x: 212, y: 360 },
    { id: "harrywife", n: { es: "Esposa de Harry", en: "Harry's wife" }, h: "grimoire", r: ["hobbit"], unk: 1, x: 304, y: 360 },
    { id: "cliffdad", n: { es: "Padre de Cliff", en: "Cliff's father" }, h: "grimoire", r: ["human", "hobbit"], x: 251, y: 570 },
    { id: "cliffmom", n: { es: "Madre de Cliff", en: "Cliff's mother" }, h: "grimoire", r: ["human"], unk: 1, x: 343, y: 570 },
    { id: "cliff", c: "cliff", h: "grimoire", r: ["human", "hobbit"], x: 295, y: 720 },
    { id: "elinalise", c: "elinalise", h: "sylph", r: ["elf"], x: 425, y: 720 },
    { id: "elinapartner", n: { es: "Pareja de Elinalise", en: "Elinalise's partner" }, h: "sylph", r: ["human"], unk: 1, x: 539, y: 720 },
    { id: "laws", n: "Laws", mal: "/images/characters/8/267241.jpg", h: "sylph", r: ["elf", "human"], x: 490, y: 830 },
    { id: "sylphmom", n: { es: "Madre de Sylphie", en: "Sylphie's mother" }, h: "sylph", r: ["human", "beast"], x: 584, y: 830 },
    { id: "sylphiette", c: "sylphiette", h: "sylph", r: ["human", "elf", "beast"], x: 867, y: 980 },
    { id: "clive", c: "clive", h: "grimoire", r: ["human", "elf", "hobbit"], x: 358, y: 1160, sp: 1 },
    { id: "lucie", c: "lucie", h: "notos", r: ["human", "elf", "beast"], x: 451, y: 1160, sp: 1 },
    { id: "sieghart", c: "sieghart", h: "notos", r: ["human", "elf", "beast"], x: 566, y: 1160, sp: 1 },
    { id: "roland", n: "Roland Grimoire", h: "grimoire", r: ["human", "elf", "beast", "hobbit"], x: 404, y: 1268, sp: 1 },
    /* Notos Greyrat y familia de Lilia */
    { id: "amarant", img: "https://static.wikia.nocookie.net/mushokutensei/images/2/20/Amarant_Notos_Greyrat_Game.png/revision/latest/scale-to-width-down/400?cb=20230823010423", n: "Amarant Notos Greyrat", h: "notos", r: ["human"], x: 1156, y: 262 },
    { id: "valentine", n: "Valentine Notos Greyrat", h: "notos", r: ["human"], x: 1248, y: 262 },
    { id: "augusta", img: "https://static.wikia.nocookie.net/mushokutensei/images/c/c1/Augusta_Game.jpeg/revision/latest/scale-to-width-down/400?cb=20230904163718", n: "Augusta", h: "lilia", r: ["human"], x: 1133, y: 385 },
    { id: "flute", img: "https://static.wikia.nocookie.net/mushokutensei/images/f/fa/Flute_Game.jpeg/revision/latest/scale-to-width-down/400?cb=20230904163758", n: "Flute", h: "lilia", r: ["human"], x: 1224, y: 385 },
    { id: "paul", c: "paul", h: "notos", r: ["human"], x: 1050, y: 505 },
    { id: "lilia", c: "lilia", h: "lilia", r: ["human"], x: 1178, y: 505 },
    { id: "pilemon", c: "pilemon", h: "notos", r: ["human"], x: 1353, y: 485 },
    { id: "pilemonwife", n: { es: "Esposa de Pilemon", en: "Pilemon's wife" }, h: "notos", r: ["human"], unk: 1, x: 1446, y: 485 },
    { id: "pilemonson", n: { es: "Primogénito de Pilemon", en: "Pilemon's first son" }, h: "notos", r: ["human"], unk: 1, x: 1342, y: 675 },
    { id: "luke", c: "luke", h: "notos", r: ["human"], x: 1463, y: 675 },
    /* Boreas Greyrat */
    { id: "sauros", c: "sauros", h: "boreas", r: ["human"], x: 1536, y: 265 },
    { id: "saurowife", n: { es: "Esposa de Sauros", en: "Sauros's wife" }, h: "boreas", r: ["human"], unk: 1, x: 1631, y: 265 },
    { id: "philip", c: "philip", h: "boreas", r: ["human"], x: 1584, y: 465 },
    { id: "hilda", c: "hilda", h: "boreas", r: ["human"], x: 1673, y: 465 },
    { id: "james", img: "https://static.wikia.nocookie.net/mushokutensei/images/2/2b/James_Boreas_Greyrat_Game.jpeg/revision/latest/scale-to-width-down/400?cb=20230904163827", n: "James Boreas Greyrat", h: "boreas", r: ["human"], x: 1824, y: 465 },
    { id: "gordon", n: "Gordon Boreas Greyrat", h: "boreas", r: ["human"], x: 1936, y: 465 },
    { id: "eurusgirl", n: { es: "Hija de los Eurus Greyrat", en: "Daughter of Eurus Greyrat" }, h: "eurus", r: ["human"], unk: 1, x: 2032, y: 465 },
    { id: "sevensons", n: { es: "Los otros siete hijos de Sauros", en: "Sauros's seven other sons" }, h: "boreas", r: ["human"], multi: 1, unk: 1, x: 2212, y: 465 },
    { id: "philipsons", n: { es: "Los dos hijos de Philip", en: "Philip's two sons" }, h: "boreas", r: ["human"], multi: 1, unk: 1, x: 1678, y: 960 },
    { id: "eris", c: "eris", h: "boreas", r: ["human"], x: 1180, y: 965 },
    /* Superdia y Migurdia */
    { id: "ruijerd", c: "ruijerd", h: "superd", r: ["demon"], x: 765, y: 705 },
    { id: "norn", c: "norn", h: "notos", r: ["human"], x: 893, y: 705 },
    { id: "luicelia", c: "luicelia", h: "superd", r: ["demon", "human"], x: 830, y: 820, sp: 1 },
    { id: "rokari", c: "rokari", h: "migurd", r: ["demon"], x: 690, y: 1115 },
    { id: "rowin", c: "rowin", h: "migurd", r: ["demon"], x: 781, y: 1115 },
    { id: "roxy", c: "roxy", h: "migurd", r: ["demon"], x: 935, y: 1175 },
    /* Rudeus y sus descendientes */
    { id: "rudeus", c: "rudeus", h: "notos", r: ["human"], x: 1054, y: 1045, big: 1 },
    { id: "lara", c: "lara", h: "notos", r: ["human", "demon"], x: 1060, y: 1262, sp: 1 },
    { id: "lily", c: "lily", h: "notos", r: ["human", "demon"], x: 1174, y: 1262, sp: 1 },
    { id: "ars", c: "ars_g", h: "notos", r: ["human"], x: 1278, y: 1155, sp: 1 },
    { id: "aisha", c: "aisha", h: "lilia", r: ["human"], x: 1392, y: 1155 },
    { id: "leroy", n: "Leroy Greyrat", h: "notos", r: ["human"], x: 1325, y: 1272, sp: 1 },
    { id: "leroywife", n: { es: "Esposa de Leroy", en: "Leroy's wife" }, h: "notos", r: ["human"], unk: 1, x: 1420, y: 1272, sp: 1 },
    { id: "ferris", n: "Ferris Greyrat", h: "notos", r: ["human"], x: 1372, y: 1385, sp: 1 },
    { id: "christina", c: "christina", h: "notos", r: ["human", "elf", "beast"], x: 1579, y: 1135, sp: 1 },
    { id: "edward", n: "Edward Anemoi Asura", h: "asura", r: ["human"], x: 1676, y: 1135, sp: 1 },
    /* Anemoi Asura */
    { id: "firstqueen", n: { es: "Primera reina", en: "First queen" }, h: "asura", r: ["human"], unk: 1, x: 1928, y: 710 },
    { id: "asuraking", n: { es: "Rey de Asura", en: "King of Asura" }, h: "asura", r: ["human"], x: 2020, y: 710 },
    { id: "kingconsort", n: { es: "Consorte del rey", en: "King's consort" }, h: "asura", r: ["human"], unk: 1, x: 2112, y: 710 },
    { id: "firstprincess", n: { es: "Primera princesa", en: "First princess" }, h: "asura", r: ["human"], unk: 1, x: 1870, y: 855 },
    { id: "grabellconsort", n: { es: "Consorte de Grabell", en: "Grabell's consort" }, h: "asura", r: ["human"], unk: 1, x: 2026, y: 855 },
    { id: "grabell", c: "grabell", h: "asura", r: ["human"], x: 2120, y: 855 },
    { id: "halfaus", n: { es: "Halfaus, segundo príncipe", en: "Halfaus, second prince" }, h: "asura", r: ["human"], x: 2234, y: 855 },
    { id: "grabellkid", n: { es: "Primer hijo de Grabell", en: "Grabell's first child" }, h: "asura", r: ["human"], unk: 1, x: 2024, y: 960 },
    { id: "granel", n: "Granel Zafin Asura", h: "asura", r: ["human"], unk: 1, x: 2120, y: 960 },
    { id: "ariel", c: "ariel", h: "asura", r: ["human"], x: 1973, y: 1100, big: 1 },
    { id: "arielconsorts", n: { es: "Consortes de la reina", en: "The queen's consorts" }, h: "asura", r: ["human"], multi: 1, unk: 1, x: 2124, y: 1060, sp: 1 },
    { id: "sariel", n: "Sariel Anemoi Asura", h: "asura", r: ["human"], x: 1805, y: 1225, sp: 1 },
    { id: "arielkids", n: { es: "Otros hijos de la reina", en: "The queen's other children" }, h: "asura", r: ["human"], multi: 1, unk: 1, x: 2195, y: 1200, sp: 1 }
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
