# Orbita · Solar System Atlas

Explore interactive 3D models of the Moon, Mars, Jupiter, and Saturn. Drag to rotate, zoom with the scroll wheel or two fingers, and navigate with the arrow keys.

## GitHub Pages

This static site is ready to publish from the repository root. It needs no dependency installation or build step to run: `index.html`, `orbita.js`, `arte.css`, and the local assets are served directly.

To run it locally, use `python3 -m http.server 8000` from this folder and open http://localhost:8000.

## Editing

Edit `motor.js` to change the scene and `arte.css` to change the design. With Node.js and Python 3 installed, run `npm install` and `npm run build` to regenerate `orbita.js` and create the standalone `Orbita.html` in the parent folder.

## Credits and licenses

- Textures from [Solar System Scope](https://www.solarsystemscope.com/textures/), including color maps and rings, are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). They have been projected onto geometries and their lighting adjusted.
- Lunar relief is based on [NASA Scientific Visualization Studio, CGI Moon Kit](https://svs.gsfc.nasa.gov/4720/), LRO LOLA, ldem_16_uint.tif normalized and converted to JPEG to simulate relief. The visual height is exaggerated.
- Three.js r180, MIT; Manrope, SIL Open Font License. The licenses are included in `LICENSE-three.txt` and `LICENSE-manrope.txt`.
- Three.js references consulted for the scene and motion: [dynamic points](https://threejs.org/examples/#webgl_points_dynamic), [custom attributes](https://threejs.org/examples/#webgl_custom_attributes_points), and [waves](https://threejs.org/examples/#webgl_points_waves).

This is an artistic representation: orbits are decorative, and relative sizes, speeds, mean diameters, and gravitational accelerations are not a physical simulation; some values are approximate.
