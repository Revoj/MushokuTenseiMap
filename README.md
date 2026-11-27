# Atlas del Mundo de los Seis Rostros · Mushoku Tensei Fan Atlas

Atlas fan **no oficial**, bilingüe (ES/EN), del universo de *Mushoku Tensei*: mapa interactivo, personajes, cronología, eventos (qué · cuándo · dónde · quiénes), ranking de poder, reinos, razas, cosmología y sistema de magia.

*Unofficial bilingual (ES/EN) fan atlas of the Mushoku Tensei universe.*

## Características
- 🗺️ **Mapa oficial** de las novelas ligeras (traducción fan de Fajeri, enlazado desde la wiki de Fandom) con marcadores interactivos, zoom, arrastre, filtros por continente y fichas de cada lugar.
- 🧙 **59 personajes** con retrato ilustrado, ficha, rangos, relaciones y eventos en los que aparecen.
- 🌳 **Árbol genealógico** interactivo: casas Greyrat (Notos, Boreas), Latreia, Grimoire, Anemoi Asura, Migurdia y Superdia, con resaltado de padres, parejas e hijos y filtro por casa.
- 📜 **Cronología** por eras y **eventos** con formato qué/cuándo/dónde/quiénes.
- ⚔️ **Los Siete Grandes Poderes** y tabla de niveles de poder.
- 🏰 **Reinos, razas, cosmos** (el Mundo de los Seis Rostros) y **magia/esgrima**.
- 🔎 Búsqueda global (`/` o `Ctrl+K`), modo **spoilers** activable, ES/EN y diseño adaptable a móvil.
- 🎨 **Imágenes oficiales**: 46 personajes con su imagen del anime (MyAnimeList) y 16 lugares con capturas del anime y del manga (wiki de Mushoku Tensei en Fandom). Se enlazan, no se alojan en el repositorio; si una no carga, o no existe, se muestra una ilustración SVG original.

## Uso
Es un sitio estático, sin dependencias ni compilación:

```bash
python -m http.server 8765
# abre http://localhost:8765
```

### Publicar en GitHub Pages
Settings → Pages → *Deploy from a branch* → `main` / `(root)`.

## Añadir o editar contenido
Todo el contenido está en `js/data/`:
- `world.js` — continentes, lugares (coordenadas del mapa), naciones, razas, cosmos, magia, Siete Grandes Poderes.
- `characters.js` — personajes (rasgos del retrato en `look`).
- `history.js` — eras y eventos.
- `family.js` — árbol genealógico (personas, coordenadas en el lienzo y uniones).

Las imágenes de MyAnimeList están en `MT.malImages` (al final de `characters.js`); las de lugares y continentes, en el campo `img` de `world.js`; el mapa, en `MAP` dentro de `art.js`. Cada entrada acepta además un campo opcional `img:"assets/img/archivo.jpg"` para usar una imagen propia en lugar de la ilustración generada.
Los textos de interfaz están en `js/i18n.js`.

## Aviso
Proyecto de fans sin ánimo de lucro. *Mushoku Tensei* © Rifujin na Magonote / MF Books / Kadokawa. Algunos datos (rankings de nivel, fechas aproximadas) son estimaciones.
