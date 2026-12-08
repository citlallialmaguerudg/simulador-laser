# Simulador de láser

Simulador 3D interactivo para aprender cómo funciona un láser. Se abre en cualquier navegador, sin instalar nada.

**Usarlo en línea:** https://citlallialmaguerudg.github.io/simulador-laser/
**Sin internet:** descarga el ZIP de la última versión, descomprímelo y abre `index.html`.

## Qué hace

- **Desarmar:** el láser se abre pieza por pieza; cada pieza muestra su nombre y su función.
- **Armar:** cambia el medio activo, el bombeo, la distancia y curvatura de los espejos, la reflectividad, la alineación, las pérdidas, el Q-switch y la lente térmica, o quita piezas.
- **Explicar:** si el láser deja de emitir, señala la causa, explica la física y propone cómo encenderlo de nuevo. Una tabla compara los datos antes y después de cada cambio.
- **Predecir:** retos en los que el alumno anticipa si el láser seguirá emitiendo.

Láseres que se simulan (27): Nd:YAG, Nd:YVO₄, Nd:YLF, Nd:vidrio, rubí, Yb:YAG, Ti:zafiro, Pr:YLF, alejandrita, Cr:LiSAF,
Er:YAG, Tm:YAG, Ho:YAG y Cr:ZnSe; He-Ne, ion argón, ion kriptón, He-Cd y CO₂; fibras de iterbio y de erbio; rodamina 6G; y diodos
de InGaN, AlGaInP, AlGaAs, InGaAs e InGaAsP. Modos continuo, Q-switch y amarre de modos, con duplicación de frecuencia.

El **catálogo** reúne 126 láseres de diez familias, desde excímeros hasta láseres de electrones libres y emergentes; todos se
pueden desarmar en 3D, y los que no se simulan remiten al más parecido que sí.

Material para docentes: [guía con actividades, pretest, postest y encuesta de usabilidad](docs/guia-docente.md).
Descripción del modelo: [docs/modelo.md](docs/modelo.md).

## Modelo físico

Estado estacionario con ecuaciones de tasa, haz gaussiano y estabilidad de la cavidad por matrices ABCD, incluida la lente térmica
del cristal. El Q-switch usa el modelo de Degnan. Cada parámetro tiene su fuente en `datos/medios.js` y se muestra en la página;
los valores que son supuestos del modelo están marcados. Las pruebas automáticas se corren con:

```
node pruebas/prueba_fisica.js
```

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `datos/` | Parámetros de cada láser con sus fuentes. Agregar un láser no exige tocar el código. |
| `src/` | `fisica.js` (motor sin gráficos), `escena.js` (3D), `app.js` (interfaz), `idioma.js` |
| `textos/` | Todos los textos, un archivo por idioma |
| `pruebas/` | Pruebas del motor físico |
| `docs/` | Guía docente y notas del modelo |

## Traducir

Copia `textos/es.js` como `textos/xx.js`, cambia `es` por el código del idioma, traduce solo los textos y agrega el archivo a `index.html`.

## Uso de inteligencia artificial

El código y los textos se escribieron con ayuda de modelos de IA generativa (Claude, de Anthropic). Los autores revisan la física,
los parámetros se contrastan con las fuentes citadas y el motor tiene pruebas automáticas contra soluciones analíticas.

## Licencia y cita

Código: MIT. Textos y datos: CC BY 4.0. Para citarlo usa `CITATION.cff` o el DOI de Zenodo de cada versión. Incluye three.js (MIT, `lib/LICENSE-three.txt`) y KaTeX (MIT, `lib/katex/LICENSE`) para dibujar las ecuaciones sin internet.

---

# Laser simulator (English)

Interactive 3D simulator to learn how a laser works. Take a laser apart, build your own by changing the gain medium, pump,
cavity and mirrors, and get an explanation of why it stops lasing. 27 simulated lasers, a catalogue of 126 that can be
taken apart, and six languages (Spanish, English, Portuguese, French, German and Chinese). Runs in any browser; open `index.html` offline.
Code under MIT, texts and data under CC BY 4.0.
