# Pip & Spin · Landing page

Web oficial de **Pip & Spin**, el roguelike táctico de dados y ruleta en pixel art de Tundra Games.

Publicada en **https://imjuank.dev/LandingPipAndSpin/** (GitHub Pages).

La página es un paseo por el propio juego: se entra por la **calle** (la fachada del bar con su lluvia, el logo animado y la pizarra de caballete del menú), se aprende a jugar en la **mesa** (tapete, marcador Fichas × Mult, riesgo y un cubilete que se puede probar), se pasa al **salón** (tráiler, capturas y crupieres), al **bar y la trastienda** (camarero, mejoras y mesas) y se termina firmando el **Pacto de la casa** (estado del juego, pruebas, Steam y contacto).

## Requisitos

- Node.js 20.19 o superior (o 22.12+).
- Solo para regenerar los medios: `ffmpeg` y una copia del repositorio del juego junto a esta carpeta (`../PipAndSpin`). Para los retratos de los crupieres, además, macOS y Unity 6000.3.29f1.

## Arrancar en local

```sh
npm install
npm run dev        # servidor de desarrollo en http://localhost:5173/LandingPipAndSpin/
```

## Compilar y previsualizar

```sh
npm run build      # comprueba los tipos y genera dist/
npm run preview    # sirve dist/ en http://localhost:4173/LandingPipAndSpin/
```

`dist/` es una web estática, preparada para servirse bajo `/LandingPipAndSpin/`.

## Publicación

Cada *push* a `main` publica la web en GitHub Pages con GitHub Actions (`.github/workflows/deploy.yml`): instala las dependencias con `npm ci`, compila con `npm run build` y despliega `dist/`. También se puede lanzar a mano desde la pestaña **Actions** (*Publicar en GitHub Pages ▸ Run workflow*). En los ajustes del repositorio, **Pages ▸ Source** debe estar en **GitHub Actions**.

La dirección de la web está en `SITE_URL`, al principio de `vite.config.ts`. De ella salen la ruta base de todos los archivos y las direcciones completas que usan las redes al compartir (la imagen y el enlace). Para publicar en otro sitio (otro dominio o la raíz de uno), basta con cambiar esa línea.

## Estructura

```
index.html                 La página, con marcadores {{clave}} que se rellenan en inglés al compilar
vite.config.ts             Dirección de la web publicada, configuración de Vite y el plugin que inyecta los textos en inglés
.github/workflows/deploy.yml  Publicación en GitHub Pages con cada push a main
public/                    Ficheros que se sirven tal cual: favicon, robots.txt, imagen para redes, tráiler
src/
  main.ts                  Punto de entrada: estilos, fuentes y arranque de cada parte
  config.ts                Enlaces de Discord, Steam, pruebas y correo
  title-logo/
    raster.ts              El logo del menú pintado píxel a píxel (letras, remolino, ruletas, dados, brasas)
    motion.ts              Su animación a 30 fps, la misma que en el juego, y la llamarada al tocarlo
    numeric.ts             Aritmética de 32 bits y hashes iguales a los del juego, para que cada fotograma coincida
    palette.ts             Colores del logo
  i18n/
    index.ts               Idiomas, idioma activo, t() y aplicación de traducciones
    markup.ts              Marcas de color [c] [m] [b] [i] de los textos
    locales/en.ts …        Un diccionario por idioma (en, es, it, de, fr)
  ui/
    hero-scene.ts          La calle a escala entera y sin pasar del alto de la pantalla, lluvia y relámpagos
    hero-layout.ts         Qué escala y encuadre caben en cada pantalla y dónde van el logo y la pizarra
    title-sign.ts          El logo vivo en un lienzo de 146×98 (quieto si se pide menos movimiento)
    chalk-board.ts         El pie de la pizarra: qué hace cada opción
    header.ts              Cabecera transparente sobre la calle y sólida después
    language-picker.ts     Banderines del cordel
    flags.ts               Banderas en píxeles (las mismas del menú del juego)
    dice-tray.ts           El cubilete: tirar, guardar dados, re-tirar y ver la jugada
    trailer.ts             El tráiler solo se descarga al pulsar
    links.ts               Aplica config.ts a los botones
    motion.ts              Preferencia de movimiento reducido
  styles/
    tokens.css             Paleta del juego, fuentes y medidas
    base.css               Base tipográfica y utilidades
    components.css         Placas, botones, pizarra, cinta, marcador, banderines
    sections.css           Cada tramo de la página
  assets/
    fonts/backroom.woff    La fuente en píxeles del juego
    media/                 Sprites, crupieres, mesas y fotogramas del tráiler
scripts/
  font/                    Extracción y compilación de la fuente Backroom
  media/prepare-media.sh   Preparación de imágenes y vídeo desde el repositorio del juego
  media/capture-croupiers.sh  Retratos de los crupieres sentados a la mesa del juego (Unity, en un clon temporal)
  media/croupiers/         La prueba de Unity que sienta a cada crupier y guarda su retrato
```

## Idiomas

La web está en inglés, español, italiano, alemán y francés, con la misma terminología que el juego.

- **Siempre arranca en inglés.** El HTML ya sale compilado en inglés (bueno para buscadores y para quien no ejecuta JavaScript) y al cargar no se mira ni el idioma del navegador ni una elección anterior.
- Los banderines de la cabecera cambian el idioma al momento: textos, textos alternativos, etiquetas accesibles, `<html lang>`, el título de la pestaña y la meta descripción.
- `src/i18n/locales/en.ts` define las claves. Los otros cuatro diccionarios están tipados contra él: si falta una clave o sobra una, `npm run build` falla.
- En el HTML, un elemento traducible lleva `data-i18n="clave"` y su texto inglés como `{{clave}}`; un atributo, `data-i18n-attr="alt:clave"` y `{{attr:clave}}`.
- Marcas dentro de los textos, con el mismo código de color que la mesa: `[c]…[/]` cian (Fichas), `[m]…[/]` carmín (Mult), `[b]…[/]` latón, `[i]…[/]` cursiva y `\n` salto de línea.

Para añadir un texto: créalo en `en.ts`, tradúcelo en los otros cuatro y úsalo en `index.html`.

## Enlaces

Se editan en `src/config.ts`:

| Campo      | Si está vacío                                               |
| ---------- | ----------------------------------------------------------- |
| `discord`  | (obligatorio) invitación al Discord del juego               |
| `steam`    | el botón dice «Página de Steam, muy pronto» y queda inactivo |
| `playtest` | las peticiones de prueba van al Discord                     |
| `email`    | el contacto de prensa remite al Discord                     |

Cuando se rellena `steam`, el botón del pacto pasa a «Añadir a deseados en Steam» y la opción STEAM de la pizarra de la calle, que hasta entonces sale apagada (como «CONTINUAR» en el juego sin partida), se enciende en carmín y lleva a Steam.

## Medios y fuente

Todo lo visual sale del repositorio del juego, que solo se lee:

- **Arte horneado** (`Assets/_Project/Art/Generated/Sandbox`): la calle del menú, el letrero, la pizarra, la barra del bar y los dados, copiados a 1× y ampliados en la web por factores enteros con `image-rendering: pixelated`.
- **Logo animado**: `src/title-logo/` traslada a TypeScript `TitleLogoRaster.cs` y `TitleLogoMotion.cs` (el letrero del menú), con la misma aritmética de coma flotante de 32 bits, los mismos hashes y el mismo redondeo, así que cada fotograma sale igual que en el juego. El fotograma en reposo coincide píxel a píxel con `title_sign.png`, que se mantiene en la página como imagen accesible y para quien navega sin JavaScript.
- **Crupieres**: capturados en la propia mesa del juego, tal y como se ven ahora (bajo la lámpara del garito, con la barra y el barman detrás). `npm run media:croupiers` abre en Unity, en modo batch, un clon temporal del proyecto (con otro nombre de producto, así no toca partidas, opciones ni ranking), sienta a cada uno de los trece sin marcador ni rótulos, elige el fotograma más representativo (sin parpadeos) y guarda el retrato a 1× (136×96). En el repositorio del juego no se escribe nada y el clon se borra al acabar.
- **Mesas y mejoras** (`docs/media`), **camarero** (`promo-refs`): devueltos a 1×.
- **Fotogramas** del tráiler (`PresentacionVideo`), con la interfaz en inglés, y el **anuncio** como portada del vídeo.
- **Fuente Backroom**: generada a partir de los mapas de bits de `BackroomFont.cs`, con los iconos del juego en el área privada (U+E000–U+E00B). Se usa a tamaños de 10 en 10 px para que cada píxel caiga entero.

Para regenerarlos:

```sh
npm run media                  # imágenes y vídeo (lee ../PipAndSpin o la ruta que se indique)
npm run media:croupiers        # retratos de los crupieres desde la mesa del juego (Unity)
npm run font:extract           # BackroomFont.cs -> scripts/font/backroom-glyphs.json
npm run font                   # backroom-glyphs.json -> src/assets/fonts/backroom.woff
```

El texto corrido usa Alegreya, servida desde el propio paquete (`@fontsource-variable/alegreya`), sin peticiones a terceros.

## Accesibilidad y movimiento

- Foco visible en todo lo interactivo, enlace para saltar al contenido y estructura de encabezados en orden.
- Los dados del cubilete son botones con estado (`aria-pressed`) y la jugada se anuncia en una región viva.
- Con «reducir movimiento» activado no hay lluvia, relámpagos ni dados rodando, el logo se queda quieto en su fotograma de reposo y el desplazamiento es instantáneo.
- La portada cabe entera en la primera pantalla (escritorio, portátil y móvil, en vertical y en apaisado) sin perder la escala entera del pixel art.
