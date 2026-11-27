# Atlas del Mundo de los Seis Rostros · Mushoku Tensei Fan Atlas

Atlas fan **no oficial**, bilingüe (ES/EN), del universo de *Mushoku Tensei*: mapa interactivo, personajes, cronología, eventos (qué · cuándo · dónde · quiénes), ranking de poder, reinos, razas, cosmología y sistema de magia.

*Unofficial bilingual (ES/EN) fan atlas of the Mushoku Tensei universe.*

## Características
- 🗺️ **Mapa interactivo** con zoom, arrastre, filtros por continente y fichas de cada lugar.
- 🧙 **38 personajes** con retrato ilustrado, ficha, rangos, relaciones y eventos en los que aparecen.
- 📜 **Cronología** por eras y **eventos** con formato qué/cuándo/dónde/quiénes.
- ⚔️ **Los Siete Grandes Poderes** y tabla de niveles de poder.
- 🏰 **Reinos, razas, cosmos** (el Mundo de los Seis Rostros) y **magia/esgrima**.
- 🔎 Búsqueda global (`/` o `Ctrl+K`), modo **spoilers** activable, ES/EN y diseño adaptable a móvil.
- 🎨 Todas las ilustraciones son **SVG originales generados en el navegador** (sin imágenes con copyright).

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

Cada entrada acepta un campo opcional `img:"assets/img/archivo.jpg"` para usar una imagen propia en lugar de la ilustración generada.
Los textos de interfaz están en `js/i18n.js`.

## Aviso
Proyecto de fans sin ánimo de lucro. *Mushoku Tensei* © Rifujin na Magonote / MF Books / Kadokawa. Algunos datos (rankings de nivel, fechas aproximadas) son estimaciones.
