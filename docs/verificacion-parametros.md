# Verificación de parámetros de `datos/medios.js` contra fuentes

Fecha: 2026-12-09. Revisión de solo lectura: no se modificó `datos/medios.js` ni ningún otro archivo de código.

Alcance: los 27 medios de `datos/medios.js`. Todos tienen `verificado: 'parcial'` (20) o `'no'` (7), así que se revisaron todos. Para cada uno se buscaron fuentes en línea de los parámetros numéricos que usa `src/fisica.js`. En sólidos y colorante: `lam`, `se`, `sa`, `tau`, `N`, `n`, `K`, `dndT`, `banda`, `abs.*` y `lamp`. En gases: `gmax`, `Iopt`, `Isat` y `banda`. En fibras, además, `w`. En diodos: `Jtr`, `Gg0`, `T0`, `ai`, `etai`, `ng`, `dl` y `n`.

Método y advertencias:
- Solo se usaron fuentes que se pudieron abrir o leer en los resultados de búsqueda: páginas de RP Photonics, hojas de datos de fabricantes (Crylink, Crytur, EKSMA, 4Lasers/Optogama, Laser Components, Northrop Grumman, Coherent/Nufern, Thorlabs, Corning, iXblue), artículos y capítulos. No se consultaron Koechner, Siegman ni Svelto, porque sus textos no están en línea. Si una fila no tiene fuente, se dice.
- Las hojas de datos de fabricantes no son fuentes primarias. Cuando contradicen a la literatura, se indica.
- Unidades como en `medios.js`: σ en cm², τ en s, N en cm⁻³, abs en cm⁻¹, K en W/(cm·K), dn/dT en K⁻¹, banda en nm.
- Veredictos. **Coincide**: el valor está dentro de ±10 % de la fuente o dentro del rango que da la fuente. **Ajustar a X**: la fuente da otro valor y conviene cambiarlo. **Dejar (rango amplio)**: las fuentes discrepan entre sí o el valor depende del dopaje o del diseño, y el actual es razonable. **Sin fuente**: no se encontró fuente en línea; se mantiene como supuesto del modelo.
- «Cálculo» significa que el valor de la fuente se obtuvo aquí como σa·N u otra conversión de unidades a partir de números citados.

---

## 1. Nd:YAG (`ndyag`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente (título, URL) | Veredicto |
|---|---|---|---|---|---|
| lam | 1064 | 1064 | — | RP Photonics, «YAG lasers», https://www.rp-photonics.com/yag_lasers.html | Coincide |
| se | 2.8e-19 | 28×10⁻²⁰ | — | ídem | Coincide |
| tau | 230e-6 | 230 µs | — | ídem | Coincide |
| N | 1.38e20 | 1.38×10²⁰ (1 %) | — | ídem | Coincide |
| n | 1.82 | 1.82 | — | ídem | Coincide |
| K | 0.12 | 10–14 W/(m·K) | 0.10–0.14 | ídem | Coincide |
| dndT | 8e-6 | 7–10×10⁻⁶ | — | ídem | Coincide |
| banda | 0.6 | 0.6 nm | — | ídem | Coincide |
| abs.d808 | 7 | pico σa·N = 7.7e-20·1.38e20 = 10.6 cm⁻¹ (cálculo) | — | ídem | Coincide (es el 66 % del pico, supuesto declarado) |
| abs.v532 | 0.3 | — | — | no encontrada | Sin fuente |
| lamp | 0.05 | — | — | no encontrada | Sin fuente |

## 2. Nd:YVO₄ (`ndyvo`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 1064 | 1064 | — | RP Photonics, «Vanadate lasers», https://www.rp-photonics.com/vanadate_lasers.html | Coincide |
| se | 1.14e-18 | 114×10⁻²⁰ (RP); 25×10⁻¹⁹ (hojas de datos) | 1.1–2.5×10⁻¹⁸ | RP (arriba); hoja de datos Nd:YVO₄, https://optics.org/products/P000022363 | Dejar (rango amplio; las fuentes discrepan un factor 2) |
| tau | 90e-6 | 90 µs (1 %) | 50–110 µs según dopaje | RP; hoja de datos (arriba) | Coincide |
| N | 1.24e20 | 1.24×10²⁰ (1 %) | — | RP | Coincide |
| n | 2.17 | 2.17 (c); ne = 2.1652 a 1064 nm | — | RP; hoja de datos | Coincide |
| K | 0.05 | ≈5 W/(m·K); 5.2 | — | RP; hoja de datos | Coincide |
| dndT | 3e-6 | 3×10⁻⁶ (c); dne/dT = 2.9×10⁻⁶ | — | RP; hoja de datos | Coincide (ya tiene fuente; ver cambio de cita) |
| banda | 1 | 1 nm; 0.96 nm | — | RP; hoja de datos | Coincide |
| abs.d808 | 31 | 31.4 cm⁻¹ a 808 nm | — | hoja de datos (arriba); Surface Net, https://surfacenet.de/files/kr_Neodymium_doped_Yttrium.php | Coincide (ya no es supuesto) |
| lamp | 0.02 | — | — | no encontrada | Sin fuente |

## 3. Nd:vidrio de fosfato (`ndvid`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 1053 | 1053 nm | — | Crylink, hoja de datos N51, https://www.laser-crylink.com/wp-content/uploads/N51-Nd-Glass-Dadasheet-Laser-Crylink.pdf | Coincide |
| se | 3.9e-20 | 4.3×10⁻²⁰ (N51); 3.6–3.9×10⁻²⁰ (He et al.) | 3.6–4.3×10⁻²⁰ | N51 (arriba); He et al., https://dx.doi.org/10.1017/hpl.2016.46 | Dejar (rango amplio) |
| tau | 350e-6 | ≥375 (0.5 % en peso) a ≥315 µs (4.2 % en peso) | 315–375 µs | N51 | Coincide |
| N | 3e20 | 3.9×10²⁰ con 4 % en peso de Nd₂O₃ | depende del dopaje | N51 | Dejar (rango amplio; 3×10²⁰ corresponde a unos 3 % en peso) |
| n | 1.505 | 1.505 ± 0.003 | — | N51 | Coincide |
| K | 0.0057 | no figura en la hoja N51 | — | no encontrada | Sin fuente |
| dndT | -9e-6 | −9×10⁻⁶ /°C | — | N51 | Coincide (resuelve la duda del hallazgo 25 de la auditoría) |
| banda | 24.5 | 24.5 nm (ancho efectivo) | — | N51 | Coincide |
| abs.d808 | 4 | — | — | no encontrada | Sin fuente |
| lamp | 0.06 | — | — | no encontrada | Sin fuente |

## 4. Rubí (`rubi`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 694 | 694.3 nm | — | RP Photonics, «Ruby lasers», https://www.rp-photonics.com/ruby_lasers.html | Coincide |
| se = sa | 2.5e-20 | — | — | no encontrada en línea (Koechner no está accesible) | Sin fuente |
| tau | 3e-3 | 3.0 ms; 3.6 ± 0.1 ms medido | 3–3.6 ms | HoloWiki, «Ruby», https://holowiki.org/wiki/Ruby; Kumarakuru y Heiman (ASEE), https://peer.asee.org/55148.pdf | Coincide |
| N | 1.6e19 | 1.6×10¹⁹ (0.05 %) | — | Physics of Solid-State Lasers, cap. 1.3, https://www.globalspec.com/reference/73009/203279/1-3-ruby-lasers | Coincide |
| n | 1.76 | no = 1.763, ne = 1.755 | — | ídem | Coincide |
| K | 0.42 | 0.09 cal/(s·cm·°C) = 0.38 W/(cm·K); zafiro 33 W/(m·K) | 0.33–0.42 | HoloWiki; RP, «Titanium-doped laser gain media», https://www.rp-photonics.com/titanium_doped_laser_gain_media.html | Dejar (rango amplio) |
| dndT | 1.26e-5 | **el cap. 1.3 citado dice dn/dT = 1.0×10⁻⁶**; el zafiro tiene 13×10⁻⁶ | 1.3×10⁻⁵ (anfitrión zafiro) | globalspec (arriba); RP Ti-doped (arriba) | Coincide con el zafiro, pero la fuente citada en `medios.js` no lo respalda: cambiar la cita |
| banda | 0.53 | 5.3 Å (11 cm⁻¹) | — | HoloWiki | Coincide |
| abs.v532 | 1 | — | — | no encontrada | Sin fuente |
| lamp | 0.08 | — | — | no encontrada | Sin fuente |

## 5. Yb:YAG (`ybyag`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 1030 | 1030 | — | RP, «YAG lasers», https://www.rp-photonics.com/yag_lasers.html | Coincide |
| se | 2.2e-20 | 2.2×10⁻²⁰ | — | ídem | Coincide |
| sa | 1.2e-21 | 0.12×10⁻²⁰ | — | ídem | Coincide |
| tau | 950e-6 | 950 µs | — | ídem | Coincide |
| N | 6.9e20 | 1.38×10²⁰ por 1 % → 6.9×10²⁰ al 5 % (cálculo) | — | ídem | Coincide |
| n | 1.82 | 1.82 | — | ídem | Coincide |
| K | 0.07 | YAG sin dopar 10–14 W/(m·K); no hay dato para 5 % | — | ídem | Sin fuente (supuesto declarado) |
| dndT | 8e-6 | 7–10×10⁻⁶ | — | ídem | Coincide |
| banda | 9 | 15 nm | — | ídem | Ajustar a 15 |
| abs.d940 | 5.2 | 0.75e-20·6.9e20 = 5.2 cm⁻¹ (cálculo) | — | ídem | Coincide |

## 6. Ti:zafiro (`tizaf`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 790 | pico de 795 nm; sintonía de 650 a 1100 nm | — | Crytur, «Ti:Sapphire», https://crytur.cz/materials/tisapphire | Coincide |
| se | 4.1e-19 | 39×10⁻²⁰ (RP); 41×10⁻²⁰ (Crytur, Optogama) | 3.9–4.1×10⁻¹⁹ | RP, https://www.rp-photonics.com/titanium_doped_laser_gain_media.html; Crytur | Coincide |
| tau | 3.2e-6 | 3.2 µs | — | RP | Coincide |
| N | 4.56e19 | 4.56×10¹⁹ (0.1 %) | — | RP | Coincide |
| n | 1.76 | 1.76 | — | RP | Coincide |
| K | 0.33 | 33 W/(m·K) | — | RP | Coincide (ya no es supuesto) |
| dndT | 1.3e-5 | 13×10⁻⁶ | — | RP | Coincide (ya no es supuesto) |
| banda | 230 | ancho de ganancia de 225 nm (100 THz) | — | DTIC AD1147443 (tabla de medios sintonizables), https://apps.dtic.mil/sti/pdfs/AD1147443.pdf | Coincide |
| abs.v532 | 2 | 1.7 cm⁻¹ (0.10 % en peso de Ti₂O₃) a 2.5 cm⁻¹ (0.15 %); rango comercial de 1 a 7 cm⁻¹ | 1–7 | EKSMA, https://eksmaoptics.com/out/media/EKSMA_Optics_TiSapphire_Crystal.pdf; Crytur | Coincide (ya no es supuesto) |
| abs.d444 | 1 | RP solo dice que la absorción es «sustancialmente menor» a ~455 nm | — | RP, https://www.rp-photonics.com/titanium_sapphire_lasers.html | Sin fuente numérica |
| lamp | 0.01 | — | — | no encontrada | Sin fuente |

## 7. He-Ne (`hene`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 633 | 632.8 nm | — | RP, «Helium–neon lasers», https://www.rp-photonics.com/helium_neon_lasers.html | Coincide |
| gmax | 0.0015 | 15.5 %/m de ganancia de pequeña señal (ln 1.155 = 0.0014 cm⁻¹) | — | Stanford, «HeNe», https://web.stanford.edu/~edwin98/HeNe.pdf | Coincide |
| Iopt | 6.5 | tubo operado entre 4.7 y 7.1 mA; RP pone 10 mA como ejemplo; la fuente no halla dependencia de g₀ con la corriente | 5–10 mA | Stanford; RP | Dejar (rango amplio; el óptimo es supuesto del modelo) |
| Isat | 30 | 21–26 W/cm² según la corriente | 20–30 | Stanford | Coincide en orden (opcional: 25) |
| banda | 0.002 | ≈1.5 GHz (RP), 1.2 GHz (Stanford), es decir, 0.0016–0.002 nm | — | RP; Stanford | Coincide |

## 8. Nd:YLF (`ndylf`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 1047 | 1047 nm (π, E‖c) | — | Laser Components, «YLF», https://www.lasercomponents.com/fileadmin/user_upload/home/Datasheets/diverse-laser-optics/laser-rods-crystals/ylf_crystal.pdf | Coincide |
| se | 1.8e-19 | 1.8×10⁻¹⁹ (E‖c, 1.047 µm) | — | ídem | Coincide |
| tau | 480e-6 | 485 µs (1 %) | — | Newlight Photonics, «Nd:YLF», https://newlightphotonics.com/YLF.html | Coincide |
| N | 1.4e20 | 1.40×10²⁰ (1 %) | — | Laser Components | Coincide |
| n | 1.45 | no = 1.448, ne = 1.470 (1053 nm); a 1047 nm (π, E‖c) corresponde ne | — | Newlight | Ajustar a 1.47 |
| K | 0.06 | 0.063 W/(cm·K) | — | Laser Components; Newlight | Coincide |
| dndT | -4.3e-6 | −4.3×10⁻⁶ (E‖c), −2.0×10⁻⁶ (E⊥c) | — | Newlight | Coincide |
| banda | 1.3 | — | — | no encontrada | Sin fuente |
| abs.d808 | 3 | — | — | no encontrada | Sin fuente |
| lamp | 0.05 | — | — | no encontrada | Sin fuente |

## 9. Pr:YLF (`prylf`, no)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 640 | 640 nm | — | Crylink, «Pr:YLF», https://shop.crylink.com/products/pr-ylf; Springer, Appl. Phys. B, https://link.springer.com/article/10.1007/s00340-021-07629-2 | Coincide |
| se | 2.2e-19 | 20×10⁻²⁰ | ~10⁻¹⁹ | Crylink; 4Lasers, https://www.4lasers.com/components/crystals/laser-crystals/pr-ylf-crystals | Coincide |
| tau | 37e-6 | 50 µs (nivel ³P₀) | — | Crylink; 4Lasers | Ajustar a 50e-6 |
| N | 7e19 | dopaje comercial de 0.3 ± 0.1 % (≈4×10¹⁹); 0.5 % ≈ 7×10¹⁹ con 1.4×10²⁰ por 1 % | 0.2–0.5 % | Crylink | Dejar (rango amplio) |
| n | 1.45 | no = 1.448 (la ganancia máxima a 640 nm es en σ, E⊥c) | — | Crylink | Coincide |
| K | 0.06 | 6 W/(m·K) | — | Crylink | Coincide |
| dndT | -2e-6 | −5.2×10⁻⁶ (‖c), −7.6×10⁻⁶ (‖a) según Crylink; Newlight da −2.0 y −4.3×10⁻⁶ para Nd:YLF | −2 a −7.6×10⁻⁶ | Crylink; Newlight | Dejar (rango amplio; las fuentes discrepan para el mismo anfitrión) |
| banda | 1 | — | — | no encontrada | Sin fuente |
| abs.d444 | 8 | σa(444) = 8×10⁻²⁰ → σa·N = 5.6 cm⁻¹ (cálculo); ancho de la línea de absorción ~5 nm | — | Crylink; 4Lasers | Ajustar a 5.6 |

## 10. Alejandrita (`alexandrita`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 755 | 755 nm; 700–800 nm | — | Northrop Grumman, «Laser crystals», https://www.northropgrumman.com/what-we-do/space/synoptics/products/laser-crystals | Coincide |
| se | 0.7e-20 | 7×10⁻²¹ a 300 K | — | Diels y Rudolph, «Ultrashort Laser Pulse Phenomena», cap. 6, https://www.oreilly.com/library/view/ultrashort-laser-pulse/9780122154935/chapter-120.html; DTIC AD1147443 | Coincide (los 3×10⁻¹⁹ de MT-Berlin corresponden a la línea R, no a la banda vibrónica) |
| tau | 260e-6 | ~260 µs | — | SPIE 10563, https://medicalimaging.spiedigitallibrary.org/conference-proceedings-of-spie/10563/1056339/Progress-in-diode-pumped-alexandrite-lasers-as-a-new-resource/10.1117/12.2304167.full | Coincide |
| N | 3.5e19 | dopaje de 0.05 a 0.4 % at.; 0.1 % at. de los sitios de Al ≈ 3.5×10¹⁹ (cálculo con 3.69 g/cm³) | — | Northrop Grumman | Coincide |
| n | 1.74 | 1.74 (E‖b, 750 nm) | — | Northrop Grumman | Coincide |
| K | 0.23 | 23 W/(m·K) | 23–28 | Northrop Grumman | Coincide |
| dndT | 9e-6 | dnb/dT = 7.0×10⁻⁶ (E‖b, la polarización de emisión) | 5.5–14.9×10⁻⁶ según el eje | Loiko et al., SPIE 10511, https://spiedigitallibrary.org/conference-proceedings-of-spie/10511/105111U/Thermo-optical-properties-of-Alexandrite-laser-crystal/10.1117/12.2289071.full | Ajustar a 7e-6 |
| banda | 100 | ancho de ganancia de 55 nm (29 THz) | — | DTIC AD1147443 | Ajustar a 55 |
| abs.d670 | 2 | solo cualitativo: absorbe débilmente entre 665 y 675 nm | — | Patente US 5249189, https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5249189 | Sin fuente numérica (el valor podría ser alto) |
| abs.v532 | 1 | — | — | no encontrada | Sin fuente |
| lamp | 0.12 | — | — | no encontrada | Sin fuente |

## 11. Cr:LiSAF (`crlisaf`, no)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 850 | ganancia máxima a 850 nm; 830 (780–920) nm | — | Diels y Rudolph (arriba); 4Lasers, https://4lasers.com/en/components/crystals/laser-crystals/cr-lisaf-crystals | Coincide |
| se | 4.8e-20 | 4.8×10⁻²⁰ (π) | 4.5–5×10⁻²⁰ | Diels y Rudolph; HAL, https://hal-iogs.archives-ouvertes.fr/hal-00691255/document | Coincide |
| tau | 67e-6 | 67 µs | — | Diels y Rudolph; 4Lasers | Coincide |
| N | 1e20 | — | — | no encontrada | Sin fuente |
| n | 1.41 | 1.41 | — | 4Lasers | Coincide |
| K | 0.031 | 4.6 (‖a) y 5.1 (‖c) W/(m·K) | — | 4Lasers | Ajustar a 0.046 (Payne et al., Appl. Opt. 33, 5526 (1994) no se pudo leer; conviene confirmar) |
| dndT | -4e-6 | −4.2×10⁻⁶ (no), −4.6×10⁻⁶ (ne) | — | 4Lasers | Coincide |
| banda | 180 | 190 nm (85 THz) | — | DTIC AD1147443 | Coincide |
| abs.d670 | 5 | σa(670) = 5.5×10⁻²⁰ → σa·N = 5.5 cm⁻¹ (cálculo con el N actual) | — | 4Lasers | Coincide |
| lamp | 0.02 | — | — | no encontrada | Sin fuente |

## 12. Er:YAG a 2.94 µm (`eryag`, no)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 2940 | 2940 nm | — | Crylink, Er:YAG, https://www.laser-crylink.com/wp-content/uploads/Er-YAG-Laser-Crystal-Dadasheet-Laser-Crylink.pdf | Coincide |
| se | 2.6e-20 | 3×10⁻²⁰ (Crylink); ≈3×10⁻²⁰ (patente US 5623510) | — | Crylink; https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5623510 | Coincide (diferencia de 13 %; opcional: 3e-20) |
| tau | 0.1e-3 | 0.23 ms («muy dopado») | 0.1–0.23 ms | Crylink | Dejar (rango amplio) |
| N | 7e21 | ~7×10²¹ (50 % at.) | — | Northrop Grumman, https://northropgrumman.com/space/synoptics-products-laser-and-non-linear-optical-crystals | Coincide |
| n | 1.79 | 1.7838 a 2940 nm | — | Crylink | Coincide |
| K | 0.1 | — | — | no encontrada (YAG sin dopar: 0.10–0.14) | Sin fuente |
| dndT | 8e-6 | YAG 7–10×10⁻⁶ | — | RP, «YAG lasers» | Coincide |
| banda | 2 | — | — | no encontrada | Sin fuente |
| abs.d976 | 2 | — | — | no encontrada | Sin fuente |
| lamp | 0.1 | — | — | no encontrada | Sin fuente |

## 13. Tm:YAG (`tmyag`, no)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 2013 | 2013 nm | — | Crytur, «Laser rods – Thulium doped», https://www.crytur.cz/products/laser-rods-thulium-doped/ | Coincide |
| se | 2.5e-21 | 2.9×10⁻²⁰ en hojas de Crylink y Crytur | **en conflicto** | Crylink, https://shop.crylink.com/products/tm-yag; Crytur | Dejar (las hojas dan un valor 10 veces mayor; no se encontró el dato en una fuente primaria. Revisar J. Lumin. 202, 427 (2018), https://vufind.katalog.k.utb.cz/SummonRecord/FETCH-LOGICAL-c352t-294b4cf4297c9e12b2f81c837f53c2f8e62cce7f0c4a619afd81ec5251969b1f3/Details) |
| sa | 3e-22 | — | — | no encontrada | Sin fuente |
| tau | 10e-3 | 11 ms (Crylink); 9.42 ms a temperatura ambiente (J. Lumin. 2018) | 9.4–11 ms | Crylink; J. Lumin. (arriba) | Coincide |
| N | 8e20 | dopaje comercial de 1 a 8 % at. (8×10²⁰ ≈ 6 %) | — | Crytur | Coincide |
| n | 1.82 | 1.83 a 632 nm | — | Crytur | Coincide |
| K | 0.1 | 11 W/(m·K) | — | Crytur | Coincide |
| dndT | 8e-6 | 7.3×10⁻⁶ | — | Crytur; Crylink | Coincide |
| banda | 40 | — | — | no encontrada | Sin fuente |
| abs.d785 | 4 | σa = 7.5×10⁻²¹ → σa·N = 6 cm⁻¹ de pico (cálculo) | — | Crylink | Coincide (66 % del pico, igual criterio que Nd:YAG) |

## 14. Ho:YAG (`hoyag`, no)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 2090 | 2090 nm | — | Crylink Ho:YAG (vía optics.org), https://optics.org/products/P000022367 | Coincide |
| se | 1.2e-20 | 1.14×10⁻²⁰ | — | ídem | Coincide |
| sa | 1.5e-21 | — | — | no encontrada (a 2090 nm) | Sin fuente |
| tau | 8e-3 | 7 ms (Crylink; arXiv 2601.19760); 8.5 ms en Tm,Ho:YAG | 7–8.5 ms | ídem; arXiv, https://www.arxiv.org/pdf/2601.19760; Scilit, https://scilit.net/publications/152d3127f2fc719449f75a8eac739eb9 | Ajustar a 7e-3 (en Ho:YAG sin Tm) |
| N | 7e19 | dopaje de 0.2 a 3 % (7×10¹⁹ ≈ 0.5 %) | — | Crylink, https://www.crylink.com/wp-content/uploads/Laser-crystal-Ho-YAG-CRYLINK.pdf | Coincide |
| n | 1.82 | 1.82 | — | Crylink (optics.org) | Coincide |
| K | 0.12 | YAG 10–14 W/(m·K) | — | RP, «YAG lasers» | Coincide |
| dndT | 8e-6 | YAG 7–10×10⁻⁶ | — | RP, «YAG lasers» | Coincide |
| banda | 5 | — | — | no encontrada | Sin fuente |
| abs.t1908 | 1 | σa = 1.09×10⁻²⁰ (con bombeo a 1908 nm) → σa·N = 0.76 cm⁻¹ (cálculo) | — | Crylink (optics.org) | Ajustar a 0.76 |

## 15. Cr:ZnSe (`crznse`, no)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 2400 | sintonía de 2.1 a 3.1 µm; pico de σ a 2450 nm | — | Crylink Cr:ZnSe, https://www.crylink.com/wp-content/uploads/Laser-crystal-Cr-ZnSe-CRYLINK.pdf; arXiv 2004.13223, https://arxiv.org/pdf/2004.13223 | Coincide |
| se | 9e-19 | ~9×10⁻¹⁹ (Crylink); 1.3×10⁻¹⁸ (arXiv) | 0.9–1.3×10⁻¹⁸ | ídem | Coincide |
| tau | 5e-6 | 5.5 µs | — | arXiv 2004.13223 | Coincide |
| N | 5e18 | 2×10¹⁹ en el ejemplo del arXiv | 10¹⁸–10¹⁹ | arXiv 2004.13223; UCF, https://api.creol.ucf.edu/Publications/15489.pdf | Dejar (rango amplio) |
| n | 2.44 | 2.45 a 2450 nm | — | arXiv 2004.13223 | Coincide |
| K | 0.18 | 18 W/(m·K) (Crylink); 19 W/(m·K) (Sorokina) | 14–19 | Crylink; Sorokina et al., https://people.cas.uab.edu/~mirov/finalpaper.pdf | Coincide |
| dndT | 7e-5 | 70×10⁻⁶ | — | Sorokina; UCF | Coincide |
| banda | 800 | sintonía de 2.1 a 3.1 µm | — | Crylink | Dejar (rango amplio; banda de emisión, no de sintonía medida) |
| abs.t1908 | 4 | σa(1908) = 1.0×10⁻¹⁸ → σa·N = 5 cm⁻¹ (cálculo con el N actual) | — | arXiv 2004.13223 | Coincide |

## 16. Argón iónico (`argon`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 515 | 514.5 nm | — | RP, «Ion lasers», https://www.rp-photonics.com/ion_lasers.html | Coincide |
| gmax | 0.004 | ganancia de pequeña señal «del orden de 10 dB/m» = 0.023 cm⁻¹ | — | RP, «Argon ion lasers», https://www.rp-photonics.com/argon_ion_lasers.html | Ajustar a 0.02 (y recalibrar Isat para mantener la potencia típica) |
| Iopt (referencia de la ley cuadrática) | 30 | «decenas de amperes»; tubo con umbral de 18 A en un rango de 10 a 30 A | 10–70 A | RP argón; Lasers 1980, https://ui.adsabs.harvard.edu/abs/1981lase.conf..783B/abstract | Coincide |
| Isat | 1300 | — | — | no encontrada (calibrada) | Sin fuente |
| banda | 0.01 | RP solo dice que el ensanchamiento Doppler es «relativamente grande» | — | RP, «Ion lasers» | Sin fuente numérica |

## 17. Kriptón iónico (`kripton`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 647 | 647.1 nm | — | RP, «Ion lasers» | Coincide |
| gmax | 0.002 | RP: menos potencia que el argón con la misma entrada; sin cifra | — | ídem | Sin fuente |
| Iopt | 30 | igual que el argón (decenas de A) | — | ídem | Coincide (cualitativo) |
| Isat | 1200 | — | — | no encontrada | Sin fuente |
| banda | 0.01 | — | — | no encontrada | Sin fuente |

## 18. He-Cd (`hecd`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 442 | 441.6 nm; decenas a cientos de mW | — | RP, «Ion lasers» | Coincide |
| gmax | 0.0012 | — | — | no encontrada | Sin fuente |
| Iopt | 100 (mA) | — | — | no encontrada | Sin fuente |
| Isat | 500 | — | — | no encontrada | Sin fuente |
| banda | 0.003 | — | — | no encontrada | Sin fuente |

## 19. CO₂ (`co2`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 10600 | 10.6 µm | — | RP, «CO₂ lasers», https://www.rp-photonics.com/co2_lasers.html | Coincide |
| gmax | 0.006 | ~1.1 %/cm (descarga continua de CC, 10.4 kPa, 90 mA, 754 cm³) | 0.5–1 %/cm | Springer, Appl. Phys. B (2023), https://link.springer.com/10.1007/s00340-023-08169-7 | Dejar (rango amplio; tubo de referencia distinto) |
| Iopt | 30 (mA) | 90 mA en un tubo grande | — | ídem | Dejar (depende del tubo) |
| Isat | 1200 | — | — | no encontrada (calibrada) | Sin fuente |
| banda | 0.04 | perfil Doppler de unos 60 MHz (0.022 nm); 40–60 MHz | 0.02–0.04 nm con ensanchamiento por presión | Freed, «Tunable Lasers Handbook», cap. 4, https://www.oreilly.com/library/view/tunable-lasers-handbook/9780122226953/chapter-33.html; NASA 19690001460, https://ntrs.nasa.gov/api/citations/19690001460/downloads/19690001460.pdf | Dejar (rango amplio; 0.02–0.04 nm) |

## 20. Fibra de iterbio (`ybfibra`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 1080 | 1060–1115 nm de operación | — | Coherent, LMA-YDF-20/400, https://content.coherent.com/pdf/lma_ydf_20_400_viii_spec_202011122122.pdf | Coincide |
| se | 3e-21 | 3.58×10⁻²⁵ m² = 3.6×10⁻²¹ cm² (el extracto no dice la longitud de onda de la señal) | — | arXiv 1905.02874, https://arxiv.org/pdf/1905.02874 | Coincide (orden) |
| sa | 3e-23 | 6×10⁻²⁷ m² = 6×10⁻²³ cm² (misma reserva) | — | ídem | Coincide (orden) |
| tau | 1e-3 | 1.0 ms; 850 µs | 0.85–1 ms | arXiv 2110.12117, https://arxiv.org/pdf/2110.12117; patente US 8611002, https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8611002 | Coincide |
| N | 5e19 | 6×10²⁵ m⁻³ = 6×10¹⁹ cm⁻³ | — | arXiv 2110.12117 | Coincide |
| n | 1.45 | sílice | — | — | Coincide (sin cita específica) |
| w | 6e-4 | núcleo de 10–20 µm en fibras LMA | — | Coherent (arriba) | Coincide |
| abs.d976 | 0.005 | absorción por la cubierta cerca de 976 nm: 1.2–1.5 dB/m (20/400), 1.8 dB/m (5/130), 6 dB/m (10/125); 0.005 cm⁻¹ = 2.2 dB/m | 0.6–17 dB/m | Coherent 20/400; Nufern 5/130, https://pdf.directindustry.com/pdf/nufern/5-130-ytterbium-doped-double-clad-fiber/29526-464169.html; Coherent 10/125, https://www.coherent.com/resources/datasheet/components-and-accessories/specialty-optical-fibers/plma_ydf_10_125_hi_8_spec_202011122142.pdf | Coincide |
| abs.d940 | 0.0015 | a 915 nm la cubierta absorbe ~1/3 de lo que absorbe a 976 (0.6 frente a 1.8 dB/m); 0.0015 cm⁻¹ = 0.65 dB/m | — | Nufern 5/130 | Coincide (dato a 915 nm, no a 940) |
| abs.d980 | 0.005 | sin dato; el pico de 976 nm es estrecho, así que a 980 nm debería ser menor | — | RP, «Ytterbium-doped laser gain media», https://www.rp-photonics.com/ytterbium_doped_laser_gain_media.html (cualitativo) | Sin fuente numérica |
| banda | 40 | — | — | no encontrada | Sin fuente |

## 21. Fibra de erbio (`erfibra`, no)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 1560 | 1530–1625 nm según la fibra | — | Coherent EDFL, https://content.coherent.com/pdf/edfl-980-hp-spec-202011122120.pdf | Coincide |
| se | 2.5e-21 | a 1530 nm: 6.55×10⁻²⁵ m² = 6.6×10⁻²¹ cm²; no se encontró el valor a 1560 nm | — | iXblue, https://lasercomponents.com/fileadmin/user_upload/home/Datasheets/ixblue/er-doped-fibres.pdf | Sin fuente (a 1560 nm; plausible por ser menor que el pico) |
| sa | 1.2e-21 | a 1530 nm: 6.72×10⁻²¹ cm²; sin dato a 1560 nm | — | iXblue | Sin fuente (a 1560 nm) |
| tau | 10e-3 | 10 ms; 10.2 ms | — | iXblue; Ansys, https://optics.ansys.com/hc/en-us/articles/360036618993-Erbium-Doped-Fiber | Coincide |
| N | 1.5e19 | 5–7×10²⁴ m⁻³ (5–7×10¹⁸ cm⁻³) en Ansys; 30 dB/m a 1530 nm (Thorlabs ER30) con σa(1530) da ≈1×10¹⁹ (cálculo) | 5×10¹⁸ – 3×10¹⁹ | Ansys; Thorlabs, https://www.thorlabs.de/catalogpages/Obsolete/2015/ER80-4_125.pdf | Dejar (rango amplio) |
| n | 1.45 | sílice | — | — | Coincide (sin cita específica) |
| w | 4e-4 | MFD de 5.5–9.5 µm (radio de 2.7–4.8 µm) | — | Thorlabs | Coincide |
| abs.d980 | 0.003 | 0.003 cm⁻¹ = 1.3 dB/m; ≤2.5 dB/m (Corning C-band), 4.5–5.5 dB/m (M5-980), 18.5 ± 11.5 dB/m (EDFL) | 1–30 dB/m | Corning, https://www.corning.com/media/worldwide/csm/documents/ER%20Specialty.pdf; Thorlabs; Coherent EDFL | Dejar (rango amplio; en el extremo bajo) |
| abs.d976 | 0.0028 | igual que a 980 nm | — | ídem | Dejar (rango amplio) |
| banda | 30 | — | — | no encontrada | Sin fuente |

## 22. Rodamina 6G (`rodamina`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 590 | lasea de 570 a 660 nm, con máximo a 590 nm | — | Wikipedia, «Rhodamine 6G», https://en.wikipedia.org/wiki/Rhodamine_6G | Coincide |
| se | 2e-16 | — | — | no encontrada | Sin fuente |
| tau | 4e-9 | ≈3.9 ns a baja concentración | — | Univ. Regensburg, https://epub.uni-regensburg.de/4000/1/ubr03513_ocr.pdf | Coincide |
| N | 3e17 | 3×10¹⁷ cm⁻³ = 0.5 mM (cálculo); láser continuo con 2.5×10⁻⁴ M (1.5×10¹⁷) | 1–5×10¹⁷ | Peterson, https://scite.ai/authors/o-g-peterson-PQmZKQ | Coincide |
| n | 1.36 | — | — | no encontrada (índice del etanol) | Sin fuente |
| abs.v532 | 40 | ε(530 nm) = 116 000 M⁻¹cm⁻¹ → σa = 4.4×10⁻¹⁶ cm² → σa·N = 133 cm⁻¹ con N = 3×10¹⁷ (cálculo) | — | AAT Bioquest, https://www.aatbio.com/products/rhodamine-6g-cas-989-38-8?unit=70 | Ajustar a 130 (o bajar N a ~9e16 para conservar 40) |
| lamp | 0.02 | — | — | no encontrada | Sin fuente |

## 23. Diodo de InGaN, 445 nm (`dgan`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 445 | 445 nm | — | Strauß et al., SPIE 7216, https://neurophotonics.spiedigitallibrary.org/conference-proceedings-of-spie/7216/72161C/Temperature-dependence-of-blue-InGaN-lasers/10.1117/12.807979.full | Coincide |
| T0 | 150 | 141 K (445 nm); 120–180 K en la mayoría de los reportes | 120–180 | Strauß; Ryu, https://link.springer.com/article/10.1186/s11671-017-2141-6 | Coincide |
| dl | 0.05 | ≈0.05 nm/K (GaN); los modos de un diodo de 445 nm se corren 0.0154 nm/°C | — | Patente US 9318659, https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9318659; KFUPM, https://pure.kfupm.edu.sa/en/publications/longitudinal-modes-evolution-of-a-gan-based-blue-laser-diode/ | Coincide |
| ng | 2.6 | índice de grupo de 3.4 a 403.5 nm | — | Gan y Bowers, IEEE PTL 16, 1256 (2004), https://optoelectronics.ece.ucsb.edu/sites/default/files/2017-03/PTL01291476.pdf | Ajustar a 3.4 (medido a 403 nm; no puede ser menor que n = 2.5) |
| Jtr | 400 | umbral de 3.6 kA/cm² en los primeros diodos; densidad de transparencia de 9.3×10¹⁹ cm⁻³ | — | Nakamura et al., MRS Internet J., https://www.cambridge.org/core/product/035BA23525EC5918DB3D35F334E99C80/core-reader | Sin fuente directa de Jtr |
| ai | 8 | 43 cm⁻¹ en diodos de 1997 | — | ídem | Dejar (rango amplio; los diodos actuales tienen menos pérdidas, sin cifra encontrada) |
| Gg0, etai | 40, 0.8 | — | — | no encontrada | Sin fuente |
| n | 2.5 | — | — | no encontrada | Sin fuente |

## 24. Diodo de AlGaInP, 650 nm (`dalgainp`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 650 | 650 nm | — | Huang et al., SPIE 5628, https://nanophotonics.spiedigitallibrary.org/conference-proceedings-of-spie/5628/0000/Improvement-of-characteristic-temperature-for-AlGaInP-laser-diodes/10.1117/12.576671.full | Coincide |
| T0 | 70 | 110 K en un diseño optimizado; 173 K en un diodo de 680 nm | 70–170 | Huang et al. | Dejar (rango amplio; 70 K es el extremo bajo de diseños sin optimizar) |
| dl | 0.25 | RP da ≈0.3 nm/K como valor general | — | RP, «Laser diodes», https://www.rp-photonics.com/laser_diodes.html | Dejar (sin dato específico de AlGaInP) |
| Jtr, Gg0, ai, etai, ng, n | 250, 35, 6, 0.85, 3.9, 3.4 | — | — | no encontrada | Sin fuente |

## 25. Diodo de AlGaAs, 808 nm (`dalgaas`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 808 | 808 nm; 1.2 A y ~1.8 V para 1 W | — | RP, «Laser diodes» | Coincide |
| dl | 0.3 | ≈0.3 nm/K | — | ídem | Coincide |
| Gg0 | 30 | G₀ de 28 a 42 cm⁻¹ en un medio de ganancia de pozos cuánticos | — | Patente US 6940887, https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6940887 | Coincide |
| Jtr, T0, ai, etai, ng, n | 150, 120, 4, 0.9, 4.0, 3.6 | — | — | no encontrada | Sin fuente |

## 26. Diodo de InGaAs, 976 nm (`dingaas`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 976 | InGaAs/GaAs de 900 a 1100 nm; hasta 960 nm con 20 % de In | — | RP, «Laser diodes»; OSTI 7170168, https://www.osti.gov/biblio/7170168 | Coincide |
| Jtr | 120 | 50 A/cm² | 50–150 | OSTI 7170168 | Dejar (rango amplio; depende del número de pozos) |
| ai | 3 | 3 cm⁻¹ | — | OSTI 7170168 | Coincide |
| Gg0 | 30 | 28–42 cm⁻¹ | — | Patente US 6940887 | Coincide |
| T0 | 150 | más de 200 K en láseres de InGaAs/GaAs de 0.98 µm | — | Fujitsu, FSTJ 34-2, https://www.fujitsu.com/global/documents/about/resources/publications/fstj/archives/vol34-2/paper10.pdf | Dejar (rango amplio; podría subir a 200) |
| dl | 0.3 | ≈0.3 nm/K | — | RP, «Laser diodes» | Coincide |
| etai, ng, n | 0.92, 3.8, 3.5 | — | — | no encontrada | Sin fuente |

## 27. Diodo de InGaAsP, 1550 nm (`dingaasp`, parcial)

| Parámetro | Actual | Fuente | Rango típico | Fuente | Veredicto |
|---|---|---|---|---|---|
| lam | 1550 | Fabry-Perot de 1.55 µm | — | Piprek et al., https://optoelectronics.ece.ucsb.edu/sites/default/files/2017-02/piprek99iscs.pdf | Coincide |
| dl | 0.5 | 0.54 nm/K | — | ídem | Coincide |
| T0 | 60 | 50–70 K (convencional) | 50–70 | Fujitsu (arriba); Laser Focus World, https://www.laserfocusworld.com/optics/article/16554470/uncooled-devices-challenge-designers | Coincide |
| ai | 10 | 6–10 cm⁻¹ (InGaAs/InAlGaAs a 1300 nm) | — | arXiv 2408.02469, https://arxiv.org/pdf/2408.02469 | Coincide (otra estructura) |
| Jtr | 200 | 500–590 A/cm² (estructura de superred a 1300 nm) | — | ídem | Dejar (rango amplio; no es la misma estructura) |
| Gg0, etai, ng, n | 30, 0.8, 3.6, 3.4 | — | — | no encontrada | Sin fuente |

---

## Resumen numérico

Se revisaron 27 medios en 223 filas, que cubren 239 parámetros: algunas filas sin fuente agrupan varios parámetros de un diodo.

| Veredicto | Filas |
|---|---|
| Coincide | 134 |
| Ajustar | 12 |
| Dejar (rango amplio) | 23 |
| Sin fuente (o sin fuente numérica) | 54 |

Además de los 12 ajustes de valor, hay un cambio de cita (rubí, dn/dT), en el que el valor coincide pero la fuente citada dice otra cosa.

## Cambios recomendados

Formato: `medio.campo: actual → propuesto` y el motivo. Los cambios de valor van primero; después, los cambios de cita y de la marca `verificado`.

Valores:
1. `ybyag.banda: 9 → 15`. RP Photonics, «YAG lasers», da un ancho de ganancia de 15 nm para Yb:YAG.
2. `ndylf.n: 1.45 → 1.47`. A 1047 nm la emisión es π (E‖c) y le corresponde ne = 1.470 (Newlight Photonics).
3. `prylf.tau: 37e-6 → 50e-6`. Vida del nivel ³P₀ de 50 µs según Crylink y 4Lasers.
4. `prylf.abs.d444: 8 → 5.6`. σa(444) = 8×10⁻²⁰ cm² por N = 7×10¹⁹ cm⁻³ (Crylink, 4Lasers).
5. `alexandrita.dndT: 9e-6 → 7e-6`. dnb/dT = 7.0×10⁻⁶ K⁻¹ para E‖b, la polarización de emisión (Loiko et al., SPIE 10511).
6. `alexandrita.banda: 100 → 55`. Ancho de ganancia de 55 nm (29 THz) en la tabla del DTIC AD1147443.
7. `crlisaf.K: 0.031 → 0.046`. 4.6 a 5.1 W/(m·K) según 4Lasers. Conviene confirmarlo con Payne et al., Appl. Opt. 33, 5526 (1994), que no se pudo leer.
8. `hoyag.tau: 8e-3 → 7e-3`. 7 ms en Ho:YAG (Crylink; arXiv 2601.19760); los 8.5 ms son de Tm,Ho:YAG.
9. `hoyag.abs.t1908: 1 → 0.76`. σa = 1.09×10⁻²⁰ cm² por N = 7×10¹⁹ cm⁻³ (Crylink).
10. `rodamina.abs.v532: 40 → 130`. ε(530) = 116 000 M⁻¹cm⁻¹ da σa = 4.4×10⁻¹⁶ cm²; con N = 3×10¹⁷ resultan 133 cm⁻¹. La alternativa es `rodamina.N: 3e17 → 9e16` para conservar 40 cm⁻¹, pero eso cambia la ganancia.
11. `dgan.ng: 2.6 → 3.4`. Índice de grupo medido de 3.4 en InGaN a 403.5 nm (Gan y Bowers, 2004). Además, el índice de grupo no puede ser menor que el de fase (`n: 2.5`).
12. `argon.gmax: 0.004 → 0.02`. RP Photonics: ganancia de pequeña señal del orden de 10 dB/m, es decir, 0.023 cm⁻¹. Hay que recalibrar `argon.Isat` en el mismo cambio para que la potencia de referencia siga siendo la típica, y revisar `kripton.gmax` con el mismo criterio.
Cita con error:
13. `rubi` (cita de dndT): el valor de 1.26e-5 es correcto para el zafiro (13×10⁻⁶ K⁻¹, RP, «Titanium-doped laser gain media»), pero la fuente citada (Physics of Solid-State Lasers, cap. 1.3) dice dn/dT = 1.0×10⁻⁶. Hay que quitar dn/dT de esa cita y citar RP para el anfitrión zafiro.

Citas y marcas (sin cambio de valor):
14. `ndyvo.fuentes`: absorción a 808 nm = 31.4 cm⁻¹ y dn/dT = 2.9×10⁻⁶ ya tienen fuente (hoja de datos Nd:YVO₄, optics.org P000022363). Ya no son supuestos.
15. `tizaf.fuentes`: absorción a 532 nm (EKSMA: 1.7–2.5 cm⁻¹), K = 33 W/(m·K) y dn/dT = 13×10⁻⁶ (RP, «Titanium-doped laser gain media») ya tienen fuente. Ya no son supuestos.
16. `ndvid.fuentes`: la hoja N51 de Crylink confirma n = 1.505 y dn/dT = −9×10⁻⁶, lo que resuelve la duda del hallazgo 25 de la auditoría. Da σ = 4.3×10⁻²⁰ y N = 3.9×10²⁰ con 4 % en peso de Nd₂O₃. K sigue sin fuente.
17. `hene.fuentes`: la misma fuente de Stanford da Isat de 21 a 26 W/cm², así que se puede citar Isat (30 queda dentro del orden de magnitud) y el ancho de ganancia (1.2 GHz).
18. Medios que podrían pasar de `'no'` a `'parcial'` porque ahora la mayoría de sus números tienen fuente: `crlisaf`, `crznse`, `eryag`, `tmyag`, `hoyag`, `prylf`. `erfibra` sigue sin fuente para las secciones eficaces a 1560 nm.

Pendientes que se marcaron pero no se pueden resolver con lo encontrado:
- `tmyag.se` (2.5e-21): las hojas de Crylink y Crytur dicen 2.9×10⁻²⁰, diez veces más. Hay que consultar una fuente primaria (J. Lumin. 202, 427 (2018)) antes de cambiarlo.
- `ndyvo.se`: RP da 1.14×10⁻¹⁸ y los fabricantes 2.5×10⁻¹⁸. Se deja el de RP.
- Sin fuente en línea: las eficiencias de lámpara (`lamp`) de todos los medios, la mayoría de los parámetros de los diodos (`Jtr`, `Gg0`, `etai`, `ng` salvo InGaN), los parámetros de He-Cd y kriptón, `rubi.se` (2.5×10⁻²⁰, Koechner) y `rodamina.se`.
