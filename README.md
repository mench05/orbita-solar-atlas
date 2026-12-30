# Órbita · Atlas del sistema solar

Explora modelos tridimensionales interactivos de la Luna, Marte, Júpiter y Saturno. Arrastra para girar, acerca con la rueda o dos dedos y navega con las flechas del teclado.

## GitHub Pages

El sitio es estático y está listo para publicarse desde la raíz del repositorio. No necesita instalar dependencias ni ejecutar un paso de compilación para funcionar: `index.html`, `orbita.js`, `arte.css` y los recursos locales se sirven directamente.

Para probarlo localmente, ejecuta `python3 -m http.server 8000` desde esta carpeta y abre http://localhost:8000.

## Edición

Edita `motor.js` para cambiar la escena y `arte.css` para el diseño. Con Node.js y Python 3 instalados, ejecuta `npm install` y `npm run build` para regenerar `orbita.js` y crear la edición autónoma `Orbita.html` en la carpeta superior.

## Créditos y licencias

- Texturas de [Solar System Scope](https://www.solarsystemscope.com/textures/), mapas en color y anillos, licenciados bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se han proyectado sobre geometrías y ajustado su iluminación.
- Relieve lunar basado en [NASA Scientific Visualization Studio, CGI Moon Kit](https://svs.gsfc.nasa.gov/4720/), LRO LOLA, ldem_16_uint.tif normalizado y convertido a JPEG para simular el relieve. La altura visual se ha exagerado.
- Three.js r180, MIT; Manrope, SIL Open Font License. Las licencias están incluidas en `LICENSE-three.txt` y `LICENSE-manrope.txt`.
- Referencias de Three.js consultadas para la escena y el movimiento: [puntos dinámicos](https://threejs.org/examples/#webgl_points_dynamic), [atributos personalizados](https://threejs.org/examples/#webgl_custom_attributes_points) y [ondas](https://threejs.org/examples/#webgl_points_waves).

La representación es artística: las órbitas son decorativas y las dimensiones relativas, velocidades, diámetros medios y aceleraciones gravitatorias no son una simulación física; algunas magnitudes son aproximadas.
