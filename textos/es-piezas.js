/* Fichas de pieza en español: div = divulgación, est = estudiante. HTML simple; ecuaciones con <sub>, <sup> y caracteres Unicode (sin LaTeX, para que funcione sin internet). */
(window.TEXTOS=window.TEXTOS||{}).es.piezasInfo={
 hr:{div:`<p>El espejo total cierra un extremo del láser. Devuelve casi toda la luz hacia el medio activo para que siga creciendo.</p>
<p>Es como la pared de una cancha de frontón: la pelota regresa una y otra vez, y en cada viaje recibe otro golpe.</p>
<p>No es un espejo de baño. Está hecho de decenas de capas finísimas de vidrio y óxidos. Puede reflejar más del 99.9 % de la luz de un solo color.</p>`,
 est:`<p>Espejo dieléctrico de alta reflectividad (HR) que define un extremo del resonador. Suele ser una pila de capas de cuarto de onda con índices alto y bajo alternados.</p>
<p class="eq">δ = −ln(R<sub>1</sub>R<sub>2</sub>) + δ<sub>int</sub></p>
<p>δ es la pérdida logarítmica por vuelta; R<sub>1</sub> y R<sub>2</sub> son las reflectividades de los espejos; δ<sub>int</sub> agrupa pérdidas internas (dispersión, absorción).</p>
<p class="eq">M = [[1, 0], [−2/R<sub>c</sub>, 1]] &nbsp;&nbsp; g = 1 − L/R<sub>c</sub></p>
<p>Un espejo de radio R<sub>c</sub> actúa como una lente de foco f = R<sub>c</sub>/2. El parámetro g entra en la condición de estabilidad 0 ≤ g<sub>1</sub>g<sub>2</sub> ≤ 1, con L la longitud de la cavidad.</p>
<ul><li>Reflectividad: 99.5 % a más de 99.9 %.</li><li>Pila típica: 15 a 40 capas (SiO₂/Ta₂O₅ o SiO₂/TiO₂).</li><li>Radios de curvatura: plano a unos metros.</li><li>En bombeo longitudinal suele ser dicroico: refleja el láser y transmite el bombeo.</li></ul>
<p><b>Error común:</b> creer que un espejo «100 %» es posible o que un espejo metálico basta. Un espejo de plata (unos 97 %) añade unas 30 veces más pérdida que uno dieléctrico de 99.9 %.</p>`,
 refs:[['RP Photonics: Laser mirrors','https://www.rp-photonics.com/laser_mirrors.html'],['RP Photonics: Dielectric mirrors','https://www.rp-photonics.com/dielectric_mirrors.html'],['Siegman, Lasers (1986), cap. 19','']]},

 oc:{div:`<p>El acoplador de salida es el espejo por donde sale el haz. Refleja la mayor parte de la luz y deja escapar una fracción pequeña.</p>
<p>Es como la llave de una presa: si abres poco, el agua se acumula; si abres demasiado, el embalse nunca se llena.</p>
<p>En un puntero o un láser de cristal suele dejar pasar entre 1 % y 10 % de la luz. En un láser de excímero puede dejar salir hasta 90 %, porque su ganancia es enorme.</p>`,
 est:`<p>Espejo parcialmente transmisor que extrae potencia útil del resonador. Su transmisión T = 1 − R fija la pérdida útil por vuelta.</p>
<p class="eq">P<sub>sal</sub> = T · P<sub>int</sub></p>
<p>P<sub>int</sub> es la potencia que circula dentro de la cavidad incidente sobre el acoplador.</p>
<p class="eq">2g<sub>0</sub>ℓ = −ln(R<sub>1</sub>R<sub>2</sub>) + δ<sub>int</sub> &nbsp;(umbral)</p>
<p>g<sub>0</sub> es la ganancia de pequeña señal por unidad de longitud y ℓ la longitud del medio. Existe una transmisión óptima: con T pequeño se desperdicia potencia en pérdidas internas; con T grande no se alcanza el umbral.</p>
<ul><li>He-Ne: T ≈ 1 %.</li><li>Nd:YAG continuo: T ≈ 5 % a 20 %.</li><li>CO₂: T ≈ 10 % a 50 %.</li><li>Excímeros: R ≈ 10 % a 30 %.</li></ul>
<p><b>Error común:</b> pensar que más transmisión siempre da más potencia. La curva P<sub>sal</sub>(T) tiene un máximo que depende de la ganancia y de las pérdidas internas.</p>`,
 refs:[['RP Photonics: Output couplers','https://www.rp-photonics.com/output_couplers.html'],['Siegman, Lasers (1986), cap. 12','']]},

 medio:{div:`<p>El medio activo es el corazón del láser. Puede ser un cristal, un gas o un líquido con colorante. Ahí la luz se multiplica.</p>
<p>Imagina una fila de fichas de dominó paradas. El bombeo las levanta y un fotón que pasa las tumba todas en la misma dirección.</p>
<p>Cada fotón nuevo es copia exacta del que lo provocó: mismo color, misma dirección, mismo ritmo. Por eso el haz es tan ordenado.</p>
<p>El cristal más famoso es el Nd:YAG, que emite infrarrojo a 1064 nm. Se usa en cirugía, soldadura y marcado de metales.</p>`,
 est:`<p>Material con una transición óptica donde el bombeo crea inversión de población. La emisión estimulada amplifica la luz que pasa por él.</p>
<p class="eq">g = σ(N<sub>2</sub> − N<sub>1</sub>) ≈ σN<sub>2</sub> &nbsp;(sistema de cuatro niveles)</p>
<p>σ es la sección eficaz de emisión estimulada (cm²) y N<sub>2</sub>, N<sub>1</sub> las densidades de población superior e inferior (cm⁻³).</p>
<p class="eq">I<sub>sat</sub> = hν / (στ) &nbsp;&nbsp; g = g<sub>0</sub> / (1 + I/I<sub>sat</sub>)</p>
<p>τ es el tiempo de vida del nivel superior. La ganancia se satura cuando la intensidad se acerca a I<sub>sat</sub>.</p>
<ul><li>Nd:YAG: σ ≈ 2.8×10⁻¹⁹ cm², τ ≈ 230 µs, λ = 1064 nm.</li><li>Ti:zafiro: σ ≈ 3×10⁻¹⁹ cm², τ ≈ 3.2 µs, sintonizable 650–1100 nm.</li><li>He-Ne: λ = 632.8 nm, ganancia de solo unos % por paso.</li><li>Rodamina 6G: σ ≈ 2×10⁻¹⁶ cm², τ ≈ 4 ns.</li></ul>
<p><b>Error común:</b> creer que siempre hace falta más de la mitad de los átomos excitados. En un sistema de cuatro niveles basta N<sub>2</sub> &gt; N<sub>1</sub>, y N<sub>1</sub> está casi vacío.</p>`,
 refs:[['RP Photonics: Laser gain media','https://www.rp-photonics.com/laser_gain_media.html'],['RP Photonics: Effective transition cross sections','https://www.rp-photonics.com/effective_transition_cross_sections.html'],['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 2','']]},

 soporte:{div:`<p>El soporte de cobre sostiene el cristal y le quita el calor. Ningún láser convierte toda la energía en luz; el resto se vuelve calor.</p>
<p>Funciona como el sartén que reparte el fuego, pero al revés: aleja el calor del cristal hacia el agua o el aire.</p>
<p>El cobre conduce el calor unas 30 veces mejor que un cristal de YAG. Entre ambos se pone una lámina de indio para que el contacto sea perfecto.</p>`,
 est:`<p>Montura conductora que extrae el calor generado en el medio activo. Limita el gradiente de temperatura que causa lente térmica y tensiones.</p>
<p class="eq">η<sub>calor</sub> ≈ 1 − λ<sub>b</sub>/λ<sub>l</sub> &nbsp;(defecto cuántico)</p>
<p>λ<sub>b</sub> es la longitud de onda de bombeo y λ<sub>l</sub> la del láser. Es la fracción mínima de la potencia absorbida que se vuelve calor.</p>
<p class="eq">ΔT = P<sub>c</sub> / (4πKℓ) &nbsp;&nbsp; f<sub>t</sub> ≈ πKw<sup>2</sup> / (P<sub>c</sub> · dn/dT)</p>
<p>ΔT es la diferencia centro-borde de una barra calentada uniformemente; P<sub>c</sub> la potencia de calor; K la conductividad térmica; ℓ la longitud; w el radio bombeado; f<sub>t</sub> la focal térmica aproximada.</p>
<ul><li>Cobre: K ≈ 400 W/(m·K).</li><li>YAG: K ≈ 10–14 W/(m·K); dn/dT ≈ 7–9×10⁻⁶ K⁻¹.</li><li>Defecto cuántico: Nd:YAG (808→1064 nm) ≈ 24 %; Yb:YAG (940→1030 nm) ≈ 9 %.</li></ul>
<p><b>Error común:</b> pensar que enfriar más elimina la lente térmica. La lente viene del gradiente interno de temperatura, no de la temperatura media.</p>`,
 refs:[['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html'],['Koechner, Solid-State Laser Engineering (6.ª ed., 2006), cap. 7','']]},

 tubo:{div:`<p>El tubo de gas es un tubo de vidrio sellado lleno de una mezcla de gases a baja presión. Ahí vive el medio activo de los láseres de gas.</p>
<p>Es pariente del tubo de neón de los anuncios: la electricidad hace brillar el gas. La diferencia es que aquí, además, hay espejos.</p>
<p>Un láser de He-Ne lleva unas diez partes de helio por una de neón. Su capilar mide uno o dos milímetros de diámetro.</p>`,
 est:`<p>Recinto que confina el gas activo y la descarga. En el He-Ne, el capilar define la apertura que limita los modos transversales.</p>
<p class="eq">Δν<sub>D</sub> = (2ν<sub>0</sub>/c) √(2k<sub>B</sub>T ln 2 / m)</p>
<p>Ancho Doppler (FWHM) con ν<sub>0</sub> la frecuencia central, T la temperatura del gas y m la masa del átomo emisor.</p>
<p class="eq">Δν<sub>FSR</sub> = c / (2L) &nbsp;&nbsp; N<sub>F</sub> = a<sup>2</sup> / (λL)</p>
<p>L es la longitud óptica de la cavidad, a el radio del capilar y N<sub>F</sub> el número de Fresnel, que mide las pérdidas por difracción.</p>
<ul><li>He-Ne: Δν<sub>D</sub> ≈ 1.5 GHz; presión total ≈ 1–5 mbar.</li><li>Tubo He-Ne de 30 cm: Δν<sub>FSR</sub> ≈ 500 MHz.</li><li>CO₂ sellado: presión ≈ 10–100 mbar con CO₂, N₂ y He.</li></ul>
<p><b>Error común:</b> creer que si el tubo brilla, el láser funciona. La descarga emite luz espontánea en todas direcciones aunque los espejos estén desalineados.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['RP Photonics: Helium–neon lasers','https://www.rp-photonics.com/helium_neon_lasers.html']]},

 elec:{div:`<p>Los electrodos meten la corriente eléctrica en el gas. Así se forma una descarga, como un rayo pequeño y controlado.</p>
<p>Los electrones de la descarga chocan con los átomos y los suben de energía. Es como agitar una caja de canicas para que salten.</p>
<p>Un He-Ne necesita miles de voltios para encender, pero luego trabaja con solo unos 5 miliamperios.</p>`,
 est:`<p>Cátodo y ánodo que sostienen la descarga eléctrica. Los electrones excitan el gas por colisión: e⁻ + A → e⁻ + A*.</p>
<p class="eq">V<sub>r</sub> = B p d / [ln(A p d) − ln ln(1 + 1/γ)]</p>
<p>Ley de Paschen: V<sub>r</sub> es el voltaje de ruptura, p la presión, d la distancia entre electrodos, A y B constantes del gas y γ el coeficiente de emisión secundaria del cátodo.</p>
<p class="eq">V<sub>fuente</sub> = V<sub>desc</sub>(I) + I R<sub>b</sub></p>
<p>La descarga tiene resistencia diferencial negativa. Una resistencia de balasto R<sub>b</sub> en serie la estabiliza.</p>
<ul><li>He-Ne: arranque 7–10 kV; operación 1–2 kV, 4–7 mA.</li><li>CO₂ sellado de 1 m: 10–30 kV, decenas de mA.</li><li>Cátodo frío de aluminio de gran área en He-Ne.</li></ul>
<p><b>Error común:</b> conectar la descarga sin balasto. La corriente crece sin control y destruye el tubo o la fuente.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 6','']]},

 bomba:{div:`<p>La fuente de bombeo entrega la energía que el láser convierte en luz. Puede ser un diodo láser, una lámpara o una descarga eléctrica.</p>
<p>Es como la bomba que sube agua a un tinaco. Sin ella, el depósito queda vacío y no sale nada por la llave.</p>
<p>Hoy lo más común es bombear con diodos láser de 808 nm o 976 nm. Convierten en luz más de la mitad de la electricidad que reciben.</p>`,
 est:`<p>Fuente que excita el medio activo y crea la inversión de población. Su espectro debe coincidir con una banda de absorción del medio.</p>
<p class="eq">P<sub>sal</sub> = η<sub>s</sub> (P<sub>b</sub> − P<sub>umb</sub>)</p>
<p>η<sub>s</sub> es la eficiencia de pendiente, P<sub>b</sub> la potencia de bombeo y P<sub>umb</sub> la potencia umbral.</p>
<p class="eq">η<sub>s</sub> = η<sub>abs</sub> · η<sub>q</sub> · η<sub>sal</sub> · η<sub>sol</sub>, &nbsp; η<sub>q</sub> = λ<sub>b</sub>/λ<sub>l</sub></p>
<p>Factores: absorción del bombeo, eficiencia cuántica, fracción de pérdida que es útil (T/δ) y solapamiento entre bombeo y modo láser.</p>
<ul><li>Nd: 808 nm; Yb: 915–940 o 976 nm; Er: 980 o 1480 nm.</li><li>Eficiencia eléctrica de diodos: 50–70 %.</li><li>La longitud de onda del diodo se corre ≈ 0.3 nm/K.</li></ul>
<p><b>Error común:</b> suponer que cualquier luz intensa bombea. Si el bombeo cae fuera de la banda de absorción, atraviesa el medio sin efecto.</p>`,
 refs:[['RP Photonics: Diode-pumped lasers','https://www.rp-photonics.com/diode_pumped_lasers.html'],['RP Photonics: Pump absorption','https://www.rp-photonics.com/pump_absorption.html']]},

 lente:{div:`<p>La lente de enfoque concentra la luz de bombeo en un punto pequeño del cristal. Así se excita justo la zona por donde viaja el haz.</p>
<p>Es como usar una lupa con el sol: la misma luz, concentrada, hace mucho más efecto.</p>
<p>El punto de bombeo suele medir unas décimas de milímetro. Si es demasiado grande, se desperdicia energía.</p>`,
 est:`<p>Óptica que transforma el haz de bombeo para que se solape con el modo del resonador dentro del medio (acoplamiento de modos).</p>
<p class="eq">1/f = 1/s + 1/s′</p>
<p>Lente delgada: f es la focal, s la distancia al objeto y s′ a la imagen.</p>
<p class="eq">w<sub>0</sub> ≈ M<sup>2</sup>λf / (πw<sub>ent</sub>) &nbsp;&nbsp; z<sub>R</sub> = πw<sub>0</sub><sup>2</sup> / (M<sup>2</sup>λ)</p>
<p>w<sub>0</sub> es el radio en el foco, w<sub>ent</sub> el radio en la lente, M<sup>2</sup> la calidad del haz de bombeo y z<sub>R</sub> la distancia de Rayleigh.</p>
<ul><li>Radio de bombeo: 50–300 µm.</li><li>Diodos acoplados a fibra: núcleo 100–400 µm, NA ≈ 0.15–0.22.</li><li>Conviene w<sub>bomba</sub> ≲ w<sub>láser</sub> en el medio.</li></ul>
<p><b>Error común:</b> creer que un foco más pequeño siempre es mejor. Con M<sup>2</sup> alto, el bombeo diverge rápido y se pierde solapamiento a lo largo del cristal.</p>`,
 refs:[['RP Photonics: Mode matching','https://www.rp-photonics.com/mode_matching.html'],['RP Photonics: Focal length','https://www.rp-photonics.com/focal_length.html']]},

 lamp:{div:`<p>Las lámparas de destello son tubos de cuarzo con gas xenón o kriptón. Una descarga fuerte las hace brillar un instante con luz blanca muy intensa.</p>
<p>Son primas del flash de una cámara fotográfica, pero mucho más potentes.</p>
<p>Fueron la forma clásica de bombear láseres de rubí y de Nd:YAG. El primer láser, de 1960, usó una lámpara en espiral.</p>`,
 est:`<p>Lámparas de arco en gas noble que emiten un espectro amplio. Solo una pequeña parte cae en las bandas de absorción del medio.</p>
<p class="eq">V = K<sub>0</sub> √I</p>
<p>Relación voltaje-corriente del arco en régimen de alta corriente. K<sub>0</sub> (Ω·A<sup>1/2</sup>) depende de la longitud, el diámetro y la presión.</p>
<p class="eq">E<sub>x</sub> ≈ 1.2×10⁴ · ℓ · d · √t<sub>p</sub> &nbsp;&nbsp; vida ∝ (E/E<sub>x</sub>)<sup>−8.5</sup></p>
<p>E<sub>x</sub> es la energía de explosión (J), con ℓ y d en cm y t<sub>p</sub> la duración del pulso en s. La vida útil cae muy rápido al acercarse a E<sub>x</sub>.</p>
<ul><li>Gas: Xe (pulsos) o Kr (mejor ajuste a Nd en continuo).</li><li>Pulsos: 0.1–10 ms; energías de J a kJ.</li><li>Eficiencia total del láser: 1–3 %.</li></ul>
<p><b>Error común:</b> comparar la eficiencia de la lámpara con la del láser. La lámpara convierte bien electricidad en luz, pero la mayor parte de esa luz no se absorbe.</p>`,
 refs:[['RP Photonics: Flash lamps','https://www.rp-photonics.com/flash_lamps.html'],['RP Photonics: Lamp-pumped lasers','https://www.rp-photonics.com/lamp_pumped_lasers.html'],['Koechner, Solid-State Laser Engineering (6.ª ed., 2006), cap. 6','']]},

 refl:{div:`<p>El reflector de la cavidad de bombeo rodea la lámpara y el cristal. Junta toda la luz de la lámpara sobre el cristal.</p>
<p>Funciona como el plato metálico de una linterna: sin él, la luz se escaparía hacia todos lados.</p>
<p>Muchos tienen forma de cilindro elíptico chapado en oro. La lámpara va en un foco de la elipse y el cristal en el otro.</p>`,
 est:`<p>Cavidad que transfiere la radiación de la lámpara a la barra activa. Puede ser especular (oro, plata) o difusa (cerámica, BaSO₄).</p>
<p class="eq">x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> = 1, &nbsp; c = √(a<sup>2</sup> − b<sup>2</sup>)</p>
<p>En una elipse, todo rayo que sale de un foco (±c, 0) llega al otro tras una reflexión. a y b son los semiejes.</p>
<p class="eq">η<sub>t</sub> = P<sub>barra</sub> / P<sub>lámpara</sub></p>
<p>Eficiencia de transferencia: fracción de la luz emitida que llega a la barra.</p>
<ul><li>Oro: R &gt; 95 % en el infrarrojo cercano.</li><li>η<sub>t</sub> típica: 40–80 %.</li><li>Las cavidades difusas dan un bombeo más uniforme.</li></ul>
<p><b>Error común:</b> creer que la elipse enfoca a un punto. La lámpara y la barra tienen tamaño finito, así que la imagen es borrosa y algunos rayos no llegan.</p>`,
 refs:[['RP Photonics: Pump chambers','https://www.rp-photonics.com/pump_chambers.html'],['Koechner, Solid-State Laser Engineering (6.ª ed., 2006), cap. 6','']]},

 qsw:{div:`<p>El Q-switch es un obturador muy rápido dentro de la cavidad. Primero bloquea la luz mientras el medio acumula energía. Luego se abre de golpe.</p>
<p>Es como una presa que se llena y después se abre por completo: sale una ola enorme en un instante.</p>
<p>Así se obtienen pulsos de unos nanosegundos con potencias de megavatios. Se usan para quitar tatuajes y marcar metales.</p>`,
 est:`<p>Modulador de pérdidas (acustoóptico, electroóptico o absorbedor saturable) que mantiene la cavidad bajo umbral mientras crece la inversión.</p>
<p class="eq">E ≈ (N<sub>i</sub> − N<sub>f</sub>) hν V</p>
<p>N<sub>i</sub> y N<sub>f</sub> son las inversiones inicial y final, hν la energía del fotón y V el volumen de modo.</p>
<p class="eq">N<sub>umb</sub> ln(N<sub>i</sub>/N<sub>f</sub>) = N<sub>i</sub> − N<sub>f</sub></p>
<p>N<sub>umb</sub> es la inversión umbral. Esta relación fija la fracción extraída según r = N<sub>i</sub>/N<sub>umb</sub>.</p>
<p class="eq">τ<sub>c</sub> = 2L / (cδ) &nbsp;&nbsp; P<sub>pico</sub> ≈ E / τ<sub>p</sub></p>
<p>τ<sub>c</sub> es el tiempo de vida del fotón; la duración del pulso τ<sub>p</sub> es de unos pocos τ<sub>c</sub>.</p>
<ul><li>Pulsos: 1–100 ns; energías de µJ a J.</li><li>Pockels en KD*P: voltaje de cuarto de onda ≈ 3–4 kV.</li><li>Pasivo: Cr⁴⁺:YAG para 1064 nm.</li></ul>
<p><b>Error común:</b> aplicar Q-switch a medios de vida corta (He-Ne, colorantes). Su nivel superior decae en ns y no almacena energía.</p>`,
 refs:[['RP Photonics: Q-switching','https://www.rp-photonics.com/q_switching.html'],['RP Photonics: Q-switches','https://www.rp-photonics.com/q_switches.html'],['Siegman, Lasers (1986), cap. 26','']]},

 med:{div:`<p>El medidor de potencia dice cuánta energía por segundo lleva el haz. Se mide en vatios o milivatios.</p>
<p>Muchos funcionan como un termómetro: el haz calienta una placa negra y el aparato mide cuánto se calienta.</p>
<p>Un puntero rojo emite menos de 5 mW. Un láser de corte industrial puede llegar a 10 kW o más.</p>`,
 est:`<p>Detector calibrado de potencia media. Los térmicos (termopila) absorben el haz; los de fotodiodo convierten fotones en corriente.</p>
<p class="eq">ℛ = ηqλ / (hc) &nbsp;(A/W)</p>
<p>Respuesta de un fotodiodo: η es la eficiencia cuántica, q la carga del electrón, λ la longitud de onda.</p>
<p class="eq">P<sub>media</sub> = E<sub>p</sub> f<sub>rep</sub> &nbsp;&nbsp; P<sub>pico</sub> ≈ E<sub>p</sub> / τ<sub>p</sub></p>
<p>E<sub>p</sub> es la energía por pulso, f<sub>rep</sub> la tasa de repetición y τ<sub>p</sub> la duración.</p>
<ul><li>Fotodiodo de Si: ℛ ≈ 0.5 A/W a 800 nm; rango nW a mW.</li><li>Termopila: mW a kW; respuesta en segundos.</li><li>Medidores piroeléctricos para energía por pulso.</li></ul>
<p><b>Error común:</b> confundir potencia media y pico. Un láser de 1 W medio con pulsos de 10 ns a 10 kHz tiene 10 kW de pico, que puede dañar el sensor.</p>`,
 refs:[['RP Photonics: Optical power meters','https://www.rp-photonics.com/optical_power_meters.html'],['RP Photonics: Thermal detectors','https://www.rp-photonics.com/thermal_detectors.html']]},

 perilla:{div:`<p>Las monturas sujetan los espejos y tienen tornillos finos para inclinarlos. Con ellos se alinea la cavidad.</p>
<p>Alinear un láser es como hacer que dos espejos frente a frente se vean exactamente de frente. Un error de un cabello basta para apagarlo.</p>
<p>Un cuarto de vuelta de tornillo puede inclinar el espejo apenas unas milésimas de grado. Esa precisión es necesaria.</p>`,
 est:`<p>Monturas cinemáticas: tres puntos de apoyo y dos tornillos de paso fino controlan la inclinación en dos ejes sin juego mecánico.</p>
<p class="eq">Δθ = p · n / d</p>
<p>p es el paso del tornillo, n el número de vueltas y d el brazo de palanca entre el pivote y el tornillo.</p>
<p class="eq">Δθ<sub>haz</sub> = 2Δθ<sub>espejo</sub></p>
<p>Un espejo inclinado un ángulo desvía el haz reflejado el doble. En la cavidad, la inclinación desplaza y gira el eje óptico.</p>
<ul><li>Paso típico: 0.25–0.5 mm (80–100 vueltas por pulgada en tornillos finos).</li><li>Con p = 0.25 mm y d = 25 mm: 10 mrad por vuelta.</li><li>Tolerancia de un resonador estable: decenas a cientos de µrad.</li></ul>
<p><b>Error común:</b> girar tornillos al azar. Se debe alinear primero con un haz guía y luego «caminar el haz» con dos espejos de forma sistemática.</p>`,
 refs:[['RP Photonics: Laser resonators','https://www.rp-photonics.com/laser_resonators.html'],['Siegman, Lasers (1986), cap. 19','']]},

 fibra:{div:`<p>La fibra dopada es un hilo de vidrio, más delgado que un cabello, con átomos de iterbio o erbio en su centro. Ahí la luz se amplifica.</p>
<p>Es como una manguera de luz muy larga: la luz viaja metros por dentro y gana fuerza todo el camino.</p>
<p>Los láseres de fibra de iterbio cortan acero en las fábricas. Algunos superan los 10 kW con un solo modo.</p>`,
 est:`<p>Fibra con núcleo dopado con tierras raras. En doble revestimiento, el bombeo multimodo viaja por el revestimiento interno y se absorbe al cruzar el núcleo.</p>
<p class="eq">NA = √(n<sub>1</sub><sup>2</sup> − n<sub>2</sub><sup>2</sup>) &nbsp;&nbsp; V = (2πa/λ) · NA</p>
<p>n<sub>1</sub> y n<sub>2</sub> son los índices de núcleo y revestimiento, a el radio del núcleo. Es monomodo si V &lt; 2.405.</p>
<p class="eq">α<sub>rev</sub> ≈ α<sub>núcleo</sub> · (A<sub>núcleo</sub> / A<sub>rev</sub>)</p>
<p>La absorción del bombeo por el revestimiento escala con la razón de áreas.</p>
<ul><li>Yb: emite 1030–1100 nm; Er: 1530–1610 nm; Tm: ≈ 2 µm.</li><li>Núcleo: 5–30 µm; revestimiento interno: 125–400 µm.</li><li>Longitud: 1–30 m.</li></ul>
<p><b>Error común:</b> confundir la NA del núcleo con la del revestimiento interno. El bombeo usa la segunda, que es mucho mayor (≈ 0.46).</p>`,
 refs:[['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html'],['RP Photonics: Double-clad fibers','https://www.rp-photonics.com/double_clad_fibers.html'],['RP Photonics: Rare-earth-doped fibers','https://www.rp-photonics.com/rare_earth_doped_fibers.html']]},

 fbg1:{div:`<p>La red de Bragg trasera es un espejo grabado dentro de la propia fibra. Refleja casi toda la luz de un solo color.</p>
<p>Imagina una escalera con miles de peldaños finísimos. Cada uno refleja un poquito, y juntos reflejan casi todo.</p>
<p>Las rayas están separadas por medio micrómetro. Se graban con luz ultravioleta a través de una máscara.</p>`,
 est:`<p>Modulación periódica del índice en el núcleo. Refleja una banda estrecha alrededor de la longitud de onda de Bragg y hace de espejo HR del láser de fibra.</p>
<p class="eq">λ<sub>B</sub> = 2n<sub>ef</sub>Λ</p>
<p>n<sub>ef</sub> es el índice efectivo del modo y Λ el periodo de la red.</p>
<p class="eq">R<sub>máx</sub> = tanh<sup>2</sup>(κL) &nbsp;&nbsp; κ = πΔn η / λ</p>
<p>κ es el coeficiente de acoplamiento, L la longitud de la red, Δn la amplitud de la modulación y η la fracción de potencia en el núcleo.</p>
<ul><li>Reflectividad trasera: &gt; 99 %; ancho: 0.5–3 nm.</li><li>Λ ≈ 0.36 µm para λ<sub>B</sub> = 1064 nm.</li><li>Sensibilidad: ≈ 10 pm/K y ≈ 1.2 pm/µε cerca de 1550 nm.</li></ul>
<p><b>Error común:</b> pensar que la red refleja el bombeo. El bombeo está lejos de λ<sub>B</sub> y pasa sin verla.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['Kashyap, Fiber Bragg Gratings (2.ª ed., 2009)','']]},

 fbg2:{div:`<p>La red de Bragg de salida es otro espejo dentro de la fibra. Este refleja solo una parte de la luz y deja salir el resto.</p>
<p>Hace el papel del acoplador de salida, pero sin piezas sueltas. Todo queda dentro del vidrio y no se desalinea.</p>
<p>Suele reflejar entre 5 % y 20 %. La fibra tiene tanta ganancia que con eso basta.</p>`,
 est:`<p>Red de Bragg de baja reflectividad que cierra la cavidad y extrae la potencia. Su banda debe caer dentro de la de la red trasera.</p>
<p class="eq">λ<sub>B</sub> = 2n<sub>ef</sub>Λ &nbsp;&nbsp; R = tanh<sup>2</sup>(κL)</p>
<p>Se usa κL pequeño para obtener R baja.</p>
<p class="eq">Δλ ≈ λ<sub>B</sub><sup>2</sup> / (π n<sub>ef</sub> L) · √((κL)<sup>2</sup> + π<sup>2</sup>)</p>
<p>Ancho de banda entre ceros de una red uniforme. Una red más larga da una banda más estrecha.</p>
<ul><li>R: 5–20 % (alta potencia) o hasta 50 %.</li><li>Ancho: 0.05–1 nm, más estrecho que la red trasera.</li><li>Un desajuste térmico entre redes reduce el solapamiento y la potencia.</li></ul>
<p><b>Error común:</b> creer que ambas redes deben ser idénticas. La de salida suele ser más estrecha para fijar el espectro del láser.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 carrete:{div:`<p>El carrete enrolla los metros de fibra dopada en poco espacio. Así un láser de fibra cabe en una caja.</p>
<p>Es como enrollar una manguera de jardín: cabe en un rincón, pero si la doblas demasiado, el agua deja de pasar.</p>
<p>Las fibras de alta potencia se enrollan en radios de unos 5 a 15 cm. Doblarlas con cuidado incluso filtra la luz no deseada.</p>`,
 est:`<p>Soporte que fija la curvatura de la fibra. La curvatura introduce pérdidas que dependen del modo y sirve como filtro modal.</p>
<p class="eq">α<sub>curv</sub> ∝ exp(−C · R<sub>c</sub>)</p>
<p>La pérdida por curvatura crece exponencialmente al bajar el radio R<sub>c</sub>; C depende del modo y la guía. Los modos de orden alto sufren primero.</p>
<p class="eq">q<sub>calor</sub> = P<sub>abs</sub> (1 − λ<sub>b</sub>/λ<sub>l</sub>) / ℓ</p>
<p>Calor por unidad de longitud. El carrete también conduce ese calor fuera de la fibra.</p>
<ul><li>Radio de enrollado: 5–15 cm (fibras de área modal grande).</li><li>Fibras de 125 µm toleran radios de pocos cm.</li><li>Calor: decenas de W/m en láseres de kW.</li></ul>
<p><b>Error común:</b> enrollar «lo más apretado posible». Por debajo del radio crítico se pierde también el modo fundamental y la fibra puede romperse.</p>`,
 refs:[['RP Photonics: Fibers','https://www.rp-photonics.com/fibers.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 empalme:{div:`<p>El empalme une dos fibras fundiéndolas con un arco eléctrico. El combinador junta la luz de varios diodos de bombeo en una sola fibra.</p>
<p>Es como soldar dos tubos para que el agua pase sin fugas. Si quedan desalineados, se pierde luz y se calienta la unión.</p>
<p>Un buen empalme pierde menos del 1 % de la luz. Un combinador puede juntar 7 o 19 diodos en una fibra.</p>`,
 est:`<p>Empalme por fusión entre fibras y combinador de bombeo (N+1)×1: haces de fibras de bombeo fusionadas y estrechadas sobre el revestimiento de la fibra activa.</p>
<p class="eq">η = [2w<sub>1</sub>w<sub>2</sub> / (w<sub>1</sub><sup>2</sup> + w<sub>2</sub><sup>2</sup>)]<sup>2</sup></p>
<p>Acoplamiento entre modos gaussianos de radios w<sub>1</sub> y w<sub>2</sub> perfectamente centrados. La pérdida en dB es −10 log₁₀ η.</p>
<p class="eq">D<sub>sal</sub> · NA<sub>sal</sub> ≥ √N · D<sub>ent</sub> · NA<sub>ent</sub></p>
<p>Conservación de la brillantez (étendue): no se puede concentrar N fibras en una más pequeña sin aumentar la NA.</p>
<ul><li>Empalme entre fibras iguales: &lt; 0.05 dB.</li><li>Combinador: transmisión de bombeo &gt; 95 %.</li><li>Un empalme malo puede calentarse y quemar el recubrimiento.</li></ul>
<p><b>Error común:</b> ignorar la luz que escapa al recubrimiento de polímero. En alta potencia se debe retirar con un removedor de luz de revestimiento.</p>`,
 refs:[['RP Photonics: Fiber splices','https://www.rp-photonics.com/fiber_splices.html'],['RP Photonics: Fiber couplers','https://www.rp-photonics.com/fiber_couplers.html']]},

 chip:{div:`<p>El chip de diodo láser es un cristal semiconductor del tamaño de un grano de sal. La corriente eléctrica se convierte ahí directamente en luz láser.</p>
<p>Es pariente del LED, pero con espejos en sus extremos. Esa diferencia lo vuelve láser.</p>
<p>Hay uno en cada lector de código de barras y en cada puntero. También bombean casi todos los láseres de cristal y de fibra modernos.</p>`,
 est:`<p>Unión p-n (con pozos cuánticos) donde electrones y huecos se recombinan de forma estimulada. La cavidad la forman las caras del propio chip.</p>
<p class="eq">λ ≈ hc / E<sub>g</sub> → λ(µm) ≈ 1.24 / E<sub>g</sub>(eV)</p>
<p>E<sub>g</sub> es la energía de la banda prohibida efectiva del material activo.</p>
<p class="eq">P = η<sub>d</sub> (hν/q)(I − I<sub>umb</sub>) &nbsp;&nbsp; I<sub>umb</sub>(T) = I<sub>0</sub> e<sup>T/T<sub>0</sub></sup></p>
<p>η<sub>d</sub> es la eficiencia diferencial externa, I la corriente y T<sub>0</sub> la temperatura característica.</p>
<ul><li>AlGaInP: 635–690 nm; GaAs/AlGaAs: 780–870 nm; InGaAs: 900–1100 nm; InGaAsP: 1300–1550 nm.</li><li>Longitud de cavidad: 0.3–5 mm.</li><li>Pendiente: ≈ 1 W/A cerca de 900 nm.</li><li>T<sub>0</sub>: 50–200 K.</li></ul>
<p><b>Error común:</b> alimentarlo con voltaje fijo. Debe controlarse la corriente; un pico breve o una descarga electrostática lo destruye.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Semiconductor lasers','https://www.rp-photonics.com/semiconductor_lasers.html'],['Coldren, Corzine y Mašanović, Diode Lasers and Photonic Integrated Circuits (2.ª ed., 2012)','']]},

 caras:{div:`<p>Las caras del chip son sus dos extremos. Funcionan como los espejos del diodo láser.</p>
<p>Se obtienen partiendo el cristal, como cuando se corta un vidrio rayándolo. La superficie queda lisa a nivel atómico.</p>
<p>Una cara sin recubrir ya refleja cerca de un tercio de la luz. Con capas especiales, una se vuelve casi espejo total y la otra deja salir el haz.</p>`,
 est:`<p>Facetas obtenidas por clivaje a lo largo de planos cristalinos. Forman un resonador Fabry-Pérot corto, a menudo con recubrimientos HR y AR.</p>
<p class="eq">R = [(n − 1)/(n + 1)]<sup>2</sup></p>
<p>Reflexión de Fresnel a incidencia normal; con n ≈ 3.5 resulta R ≈ 0.31.</p>
<p class="eq">Δλ = λ<sup>2</sup> / (2n<sub>g</sub>L)</p>
<p>Separación de modos longitudinales, con n<sub>g</sub> el índice de grupo y L la longitud del chip.</p>
<ul><li>Cara trasera: R ≈ 90–98 %; cara frontal: R ≈ 1–10 % en diodos de potencia.</li><li>n<sub>g</sub> ≈ 4; con L = 1 mm y λ = 980 nm: Δλ ≈ 0.12 nm.</li><li>El daño óptico catastrófico (COD) en la cara limita la potencia.</li></ul>
<p><b>Error común:</b> creer que el chip necesita espejos externos. Las propias caras dan la realimentación porque la ganancia del semiconductor es muy alta.</p>`,
 refs:[['RP Photonics: Edge-emitting semiconductor lasers','https://www.rp-photonics.com/edge_emitting_semiconductor_lasers.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 disip:{div:`<p>El disipador aleja el calor del chip. Un diodo láser convierte en luz cerca de la mitad de la energía; la otra mitad es calor.</p>
<p>Es como el radiador de un auto: sin él, el motor se sobrecalienta en minutos.</p>
<p>Si el chip se calienta, su color cambia y su vida útil se acorta. Por eso se pega con soldadura de oro y estaño a bases de cobre o cerámica.</p>`,
 est:`<p>Submontura y disipador que conducen el calor de la zona activa. Se busca resistencia térmica baja y coeficiente de dilatación compatible.</p>
<p class="eq">ΔT<sub>j</sub> = R<sub>th</sub> · P<sub>dis</sub>, &nbsp; P<sub>dis</sub> = IV − P<sub>ópt</sub></p>
<p>ΔT<sub>j</sub> es el aumento de temperatura de la unión, R<sub>th</sub> la resistencia térmica (K/W) y P<sub>dis</sub> la potencia disipada.</p>
<p class="eq">dλ/dT ≈ 0.3 nm/K &nbsp;(GaAs, diodos Fabry-Pérot)</p>
<p>El corrimiento con la temperatura sigue a la banda prohibida.</p>
<ul><li>R<sub>th</sub>: 1–10 K/W para un emisor; ≈ 0.3–1 K/W para una barra.</li><li>Materiales: Cu, CuW, AlN, diamante CVD; soldadura AuSn.</li><li>Eficiencia eléctrica: 50–70 %.</li></ul>
<p><b>Error común:</b> fijar la temperatura de la carcasa y suponer fija la del chip. La unión está más caliente y su temperatura cambia con la corriente.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Diode bars','https://www.rp-photonics.com/diode_bars.html']]},

 colim:{div:`<p>La lente colimadora endereza la luz que sale del diodo. Sin ella, el haz se abriría como un abanico.</p>
<p>La salida del chip es una rendija finísima. Por eso la luz se abre mucho en una dirección y poco en la otra, como el agua de una manguera aplastada.</p>
<p>Suele ser una lente cilíndrica de menos de un milímetro, pegada casi encima del chip.</p>`,
 est:`<p>Óptica que colima el haz muy astigmático del diodo. La zona activa mide ≈ 1 µm de alto y de 1 a 100 µm de ancho.</p>
<p class="eq">θ ≈ λ / (πw<sub>0</sub>) &nbsp;(semiángulo, haz gaussiano)</p>
<p>w<sub>0</sub> es el radio de la cintura. Por eso el eje rápido (vertical) diverge mucho más que el eje lento.</p>
<p class="eq">D ≈ 2f tan(θ<sub>1/2</sub>)</p>
<p>D es el diámetro del haz colimado, f la focal y θ<sub>1/2</sub> el semiángulo de divergencia.</p>
<ul><li>Eje rápido: 30–40° (FWHM); eje lento: 6–12°.</li><li>Colimador de eje rápido (FAC): f ≈ 0.1–1 mm, asférico.</li><li>Se usa además un colimador de eje lento o prismas anamórficos.</li></ul>
<p><b>Error común:</b> esperar un haz redondo con una sola lente esférica. El haz sale elíptico y astigmático, y cada eje requiere su propia corrección.</p>`,
 refs:[['RP Photonics: Cylindrical lenses','https://www.rp-photonics.com/cylindrical_lenses.html'],['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html']]},

 chorro:{div:`<p>El chorro de colorante es una lámina delgada de líquido que fluye a gran velocidad. El colorante disuelto es el medio activo.</p>
<p>Es como un chorro de agua plano de una fuente, pero de un tinte fluorescente que brilla con la luz del bombeo.</p>
<p>Con distintos colorantes se cubre todo el visible. La rodamina 6G, la más usada, emite amarillo-naranja.</p>`,
 est:`<p>Lámina líquida libre, sin ventanas, a ángulo de Brewster. El flujo renueva las moléculas antes de que se acumulen en el estado triplete o se degraden.</p>
<p class="eq">t<sub>tránsito</sub> = 2w / v</p>
<p>w es el radio del foco de bombeo y v la velocidad del chorro. Debe ser menor que el tiempo de formación de tripletes.</p>
<p class="eq">g = σ<sub>e</sub>N<sub>1</sub> − σ<sub>T</sub>N<sub>T</sub></p>
<p>σ<sub>e</sub> es la sección de emisión, N<sub>1</sub> la población del singlete excitado y σ<sub>T</sub>N<sub>T</sub> la absorción desde el triplete.</p>
<ul><li>Espesor: 0.1–0.3 mm; velocidad: ≈ 10 m/s.</li><li>Concentración: 10⁻⁴–10⁻³ mol/L.</li><li>Rodamina 6G: ≈ 560–640 nm.</li></ul>
<p><b>Error común:</b> creer que el flujo solo enfría. Su función principal en continuo es sacar moléculas atrapadas en el triplete.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html'],['Schäfer (ed.), Dye Lasers (3.ª ed., 1990)','']]},

 bombacol:{div:`<p>La bomba de circulación mueve el colorante desde un depósito hasta la boquilla del chorro y de regreso.</p>
<p>Es como la bomba de una pecera: mantiene el líquido siempre en movimiento y lo pasa por un filtro.</p>
<p>El depósito tiene de medio litro a varios litros. Así la misma molécula se usa poco antes de descansar.</p>`,
 est:`<p>Bomba (de engranes o centrífuga) que da presión estable a la boquilla. El ruido de presión se vuelve ruido de amplitud en el láser.</p>
<p class="eq">v ≈ √(2Δp / ρ)</p>
<p>Ecuación de Bernoulli: Δp es la caída de presión en la boquilla y ρ la densidad del solvente.</p>
<p class="eq">Q = v · A<sub>boq</sub></p>
<p>Q es el caudal y A<sub>boq</sub> el área de salida de la boquilla.</p>
<ul><li>Presión: 1–10 bar.</li><li>Solvente: etilenglicol (ρ ≈ 1.1 g/cm³), por su viscosidad.</li><li>Filtro de ≈ 1 µm para evitar partículas en el chorro.</li></ul>
<p><b>Error común:</b> ignorar las burbujas y pulsaciones. Una burbuja en el chorro dispersa el haz y apaga el láser por un instante.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html']]},

 brewster:{div:`<p>Las ventanas de Brewster cierran los extremos del tubo. Están inclinadas a un ángulo preciso.</p>
<p>A ese ángulo, la luz que vibra en cierta dirección pasa sin reflejarse nada. Es como si el vidrio se volviera invisible para ella.</p>
<p>Por eso muchos láseres de gas salen polarizados. Es el mismo efecto que usan los lentes de sol polarizados contra los reflejos.</p>`,
 est:`<p>Ventanas inclinadas al ángulo de Brewster: la polarización p no sufre reflexión. La s pierde en cada superficie y queda suprimida.</p>
<p class="eq">tan θ<sub>B</sub> = n</p>
<p>θ<sub>B</sub> se mide desde la normal y n es el índice de la ventana (con aire del otro lado).</p>
<p class="eq">R<sub>s</sub> = sin<sup>2</sup>(θ<sub>i</sub> − θ<sub>t</sub>) / sin<sup>2</sup>(θ<sub>i</sub> + θ<sub>t</sub>) &nbsp;&nbsp; R<sub>p</sub>(θ<sub>B</sub>) = 0</p>
<p>Fórmulas de Fresnel. θ<sub>t</sub> es el ángulo refractado.</p>
<ul><li>Sílice fundida (n ≈ 1.45): θ<sub>B</sub> ≈ 55.4°; R<sub>s</sub> ≈ 13 % por superficie.</li><li>ZnSe en CO₂ (n ≈ 2.4): θ<sub>B</sub> ≈ 67°.</li><li>Pérdida para p: limitada por desajuste angular y suciedad.</li></ul>
<p><b>Error común:</b> creer que la ventana absorbe la luz s. Solo la refleja fuera del eje; esa pérdida impide que la polarización s alcance el umbral.</p>`,
 refs:[['RP Photonics: Brewster windows','https://www.rp-photonics.com/brewster_windows.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 chaqueta:{div:`<p>La chaqueta de enfriamiento es un tubo exterior por donde circula agua. Saca el calor que produce el láser.</p>
<p>Funciona como el sistema de enfriamiento de un auto: el agua pasa, se lleva el calor y sale más tibia.</p>
<p>Un láser de CO₂ de 100 W necesita agua circulando todo el tiempo. Sin ella, el tubo pierde potencia en minutos.</p>`,
 est:`<p>Envoltura con circulación de refrigerante (agua desionizada) alrededor del tubo o de la barra. Mantiene estable la temperatura del gas o del cristal.</p>
<p class="eq">P<sub>calor</sub> = ṁ c<sub>p</sub> ΔT</p>
<p>ṁ es el flujo másico, c<sub>p</sub> el calor específico (agua ≈ 4.18 kJ/(kg·K)) y ΔT la diferencia entre salida y entrada.</p>
<p class="eq">η<sub>láser</sub> = P<sub>sal</sub>/P<sub>eléc</sub> → P<sub>calor</sub> ≈ (1 − η) P<sub>eléc</sub></p>
<p>Casi toda la potencia eléctrica que no sale como haz termina en el agua.</p>
<ul><li>CO₂: eficiencia 10–20 %; enfriamiento a 15–25 °C.</li><li>Caudal: 1–10 L/min.</li><li>Con 1 L/min y ΔT = 5 K se retiran ≈ 350 W.</li></ul>
<p><b>Error común:</b> usar agua del grifo. Los iones conducen corriente en zonas de alto voltaje y forman depósitos que bloquean el flujo.</p>`,
 refs:[['RP Photonics: CO2 lasers','https://www.rp-photonics.com/co2_lasers.html'],['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html']]},

 caja:{div:`<p>La cámara de descarga del láser de excímero es una caja metálica llena de gas a presión. Dentro, una descarga eléctrica muy breve cruza el gas.</p>
<p>El gas forma moléculas que solo existen mientras están excitadas. Al emitir luz, se deshacen de inmediato.</p>
<p>Estos láseres emiten ultravioleta. Se usan para fabricar chips de computadora y para la cirugía de miopía.</p>`,
 est:`<p>Recinto con descarga transversal a alta presión y preionización. El medio es un dímero excitado de gas noble y halógeno (KrF*, ArF*, XeCl*).</p>
<p class="eq">Kr* + F<sub>2</sub> → KrF* + F &nbsp;&nbsp; KrF* → Kr + F + hν</p>
<p>El estado inferior es repulsivo y se disocia en ≈ 1 ps, así que la inversión es automática.</p>
<p class="eq">E<sub>fotón</sub>(eV) ≈ 1240 / λ(nm)</p>
<p>KrF a 248 nm da fotones de 5.0 eV; ArF a 193 nm, de 6.4 eV.</p>
<ul><li>ArF 193 nm, KrF 248 nm, XeCl 308 nm, XeF 351 nm.</li><li>Presión: 2–4 bar, sobre todo Ne o He; halógeno ≈ 0.1 %.</li><li>Pulsos: 10–30 ns; 10 Hz a 6 kHz; energías de mJ a J.</li></ul>
<p><b>Error común:</b> pensar que «excímero» siempre es un dímero de átomos iguales. Los usados en la práctica son exciplejos, de dos especies distintas.</p>`,
 refs:[['RP Photonics: Excimer lasers','https://www.rp-photonics.com/excimer_lasers.html'],['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 10','']]},

 camara:{div:`<p>La cámara de reacción es donde dos gases se mezclan y reaccionan. La propia reacción química produce las moléculas excitadas.</p>
<p>Es como una fogata que, en lugar de calor, da luz ordenada. No necesita enchufe: la energía viene de los químicos.</p>
<p>El láser de fluoruro de hidrógeno emite infrarrojo cerca de 2.7 µm. Se ensayó como arma con potencias de megavatios.</p>`,
 est:`<p>Zona de mezcla donde una reacción exotérmica deja productos en estados vibracionales altos. El ejemplo típico es el láser HF.</p>
<p class="eq">F + H<sub>2</sub> → HF(v) + H &nbsp;&nbsp; (ΔH ≈ −132 kJ/mol)</p>
<p>v es el nivel vibracional. La reacción favorece v = 2 y 3, lo que da inversión entre niveles vibracionales.</p>
<p class="eq">ν<sub>P</sub>(J) = ν<sub>v</sub> − (B′ + B″)J + (B′ − B″)J<sup>2</sup></p>
<p>Rama P de la transición vibro-rotacional. Puede haber ganancia con inversión parcial, aunque no haya inversión vibracional total.</p>
<ul><li>HF: 2.6–3.0 µm; DF: 3.6–4.2 µm.</li><li>COIL (oxígeno-yodo): 1.315 µm.</li><li>Presión en la cavidad: pocos mbar a decenas de mbar.</li></ul>
<p><b>Error común:</b> suponer que la luz sale de la combustión. Es emisión estimulada entre niveles vibracionales de las moléculas producto.</p>`,
 refs:[['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 10','']]},

 toberas:{div:`<p>Las toberas aceleran el gas a velocidades supersónicas antes de que llegue a la zona del láser.</p>
<p>Al expandirse tan rápido, el gas se enfría, igual que un aerosol se siente frío al salir de la lata.</p>
<p>El gas frío vacía los niveles bajos de energía. Así queda más fácil tener más moléculas arriba que abajo.</p>`,
 est:`<p>Conjunto de toberas convergente-divergentes. Expanden el gas para bajar su temperatura y presión, y congelan la distribución vibracional.</p>
<p class="eq">T / T<sub>0</sub> = [1 + (γ − 1)M<sup>2</sup>/2]<sup>−1</sup></p>
<p>Expansión isentrópica: T<sub>0</sub> es la temperatura de estancamiento, M el número de Mach y γ la razón de calores específicos.</p>
<p class="eq">A / A* = (1/M) [ (2/(γ+1)) (1 + (γ−1)M<sup>2</sup>/2) ]<sup>(γ+1)/(2(γ−1))</sup></p>
<p>A* es el área de la garganta. Fija el Mach de salida.</p>
<ul><li>Mach de salida: 2–4.</li><li>Temperatura tras la expansión: ≈ 100–400 K.</li><li>Se usan también en láseres gasodinámicos de CO₂.</li></ul>
<p><b>Error común:</b> creer que la tobera solo transporta gas. El enfriamiento por expansión es clave para la inversión y para estrechar la línea.</p>`,
 refs:[['Anderson, Gasdynamic Lasers: An Introduction (1976)','']]},

 escape:{div:`<p>El escape saca los gases usados de la cámara del láser. Mantiene el flujo continuo y baja la presión.</p>
<p>Es como el tubo de escape de un auto: sin él, los gases se acumularían y el motor se ahogaría.</p>
<p>En un láser químico los gases de salida son tóxicos y corrosivos, como el fluoruro de hidrógeno. Hay que tratarlos antes de liberarlos.</p>`,
 est:`<p>Difusor y sistema de vacío o eyectores que recuperan presión y retiran los productos de reacción. Evitan la desactivación por colisiones y el bloqueo térmico.</p>
<p class="eq">ṁ = ρ v A</p>
<p>Flujo másico que debe evacuarse continuamente: densidad por velocidad por área.</p>
<p class="eq">p<sub>sal</sub> / p<sub>cav</sub> &gt; 1 &nbsp;(recuperación en el difusor)</p>
<p>El difusor desacelera el flujo supersónico y eleva su presión para descargarlo.</p>
<ul><li>Presión en la cavidad: pocos mbar a decenas de mbar.</li><li>Gases: HF, He, DF; requieren lavado químico.</li><li>Sistemas de alta potencia consumen kg de reactivos por segundo.</li></ul>
<p><b>Error común:</b> ver el escape como algo secundario. Si la presión sube, el HF frío desactiva las moléculas excitadas y la ganancia cae.</p>`,
 refs:[['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 10','']]},

 canon:{div:`<p>El acelerador lanza electrones casi a la velocidad de la luz. Esos electrones son el «medio activo» del láser de electrones libres.</p>
<p>Es como una pista de lanzamiento muy larga: cada tramo da un empujón eléctrico a los electrones.</p>
<p>Los láseres de rayos X más grandes usan aceleradores de más de un kilómetro. Con ellos se filman moléculas en movimiento.</p>`,
 est:`<p>Cañón de electrones (fotoinyector) seguido de un acelerador lineal de radiofrecuencia. Produce haces de alta energía, baja emitancia y alta corriente pico.</p>
<p class="eq">γ = E / (m<sub>e</sub>c<sup>2</sup>) = 1 + E<sub>k</sub> / (0.511 MeV)</p>
<p>γ es el factor de Lorentz, E la energía total y E<sub>k</sub> la energía cinética del electrón.</p>
<p class="eq">ε<sub>n</sub> ≤ γλ / (4π)</p>
<p>Criterio aproximado: la emitancia normalizada ε<sub>n</sub> debe ser comparable o menor que la del haz de luz para que haya ganancia eficiente.</p>
<ul><li>FEL infrarrojos: 10–100 MeV.</li><li>FEL de rayos X duros: 6–17.5 GeV (LCLS, European XFEL).</li><li>Corriente pico: 1–5 kA; ε<sub>n</sub> ≈ 0.3–1 mm·mrad.</li></ul>
<p><b>Error común:</b> pensar que los electrones pasan entre niveles atómicos. Están libres; la longitud de onda la fijan su energía y el ondulador.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang y Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 ondulador:{div:`<p>El ondulador es una fila larga de imanes con polos alternados. Hace que los electrones zigzagueen al pasar.</p>
<p>Cada vez que un electrón cambia de dirección, emite luz. Es como un esquiador en eslalon que lanza destellos en cada curva.</p>
<p>Si los electrones van más rápido, la luz es de menor longitud de onda. Así se llega hasta los rayos X.</p>`,
 est:`<p>Arreglo periódico de imanes que impone un movimiento transversal sinusoidal. La interacción con la luz agrupa los electrones (microbunching) y produce emisión coherente.</p>
<p class="eq">λ = λ<sub>u</sub> (1 + K<sup>2</sup>/2) / (2γ<sup>2</sup>)</p>
<p>λ<sub>u</sub> es el periodo del ondulador, γ el factor de Lorentz y K el parámetro del ondulador.</p>
<p class="eq">K = eB<sub>0</sub>λ<sub>u</sub> / (2πm<sub>e</sub>c) ≈ 0.934 · B<sub>0</sub>[T] · λ<sub>u</sub>[cm]</p>
<p>B<sub>0</sub> es el campo magnético máximo en el eje.</p>
<ul><li>λ<sub>u</sub>: 1–10 cm; K ≈ 1–4.</li><li>Longitud: unos metros (infrarrojo) a más de 100 m (rayos X).</li><li>Ejemplo: γ ≈ 2×10⁴, λ<sub>u</sub> = 3 cm, K = 3 → λ ≈ 0.2 nm.</li></ul>
<p><b>Error común:</b> olvidar el factor 2γ². La contracción relativista y el efecto Doppler reducen el periodo de centímetros a nanómetros.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang y Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 dump:{div:`<p>El absorbedor del haz recibe a los electrones después de que produjeron la luz. Los frena de forma segura.</p>
<p>Es como la red al final de una pista de tiro: detiene lo que ya no sirve antes de que haga daño.</p>
<p>Los electrones llevan mucha energía. Al frenarse producen calor y radiación, así que el absorbedor va enterrado en concreto.</p>`,
 est:`<p>Bloque de material de bajo número atómico, enfriado, rodeado de blindaje. Absorbe la energía del haz de electrones y contiene la radiación secundaria.</p>
<p class="eq">P = E<sub>haz</sub> · Ī</p>
<p>Potencia depositada: energía por electrón (en eV, numéricamente V) por la corriente media Ī.</p>
<p class="eq">X<sub>0</sub>: longitud de radiación; I(x) ∝ e<sup>−x/X<sub>0</sub></sup></p>
<p>Los electrones de alta energía pierden energía por bremsstrahlung en distancias del orden de X<sub>0</sub>, generando cascadas.</p>
<ul><li>Materiales: grafito, aluminio, cobre; enfriamiento por agua.</li><li>X<sub>0</sub>: ≈ 19 cm en grafito, ≈ 1.4 cm en cobre.</li><li>Potencias: W a cientos de kW.</li></ul>
<p><b>Error común:</b> pensar que basta detener los electrones. Las cascadas producen rayos gamma y neutrones que exigen blindaje grueso.</p>`,
 refs:[['RP Photonics: Beam dumps','https://www.rp-photonics.com/beam_dumps.html'],['Particle Data Group, Review of Particle Physics: Passage of particles through matter','']]},

 ktp:{div:`<p>El cristal duplicador convierte luz infrarroja en luz de la mitad de longitud de onda. Así el infrarrojo de 1064 nm se vuelve verde de 532 nm.</p>
<p>Es como si dos fotones se fundieran en uno con el doble de energía. El color cambia sin perder el orden del haz.</p>
<p>Los punteros verdes llevan un cristal así, a menudo de KTP. Por eso pueden emitir algo de infrarrojo peligroso si les falta filtro.</p>`,
 est:`<p>Cristal no lineal no centrosimétrico. Genera segundo armónico (SHG) a través de la susceptibilidad de segundo orden χ<sup>(2)</sup>.</p>
<p class="eq">Δk = k<sub>2ω</sub> − 2k<sub>ω</sub> = 0 ⇔ n(2ω) = n(ω)</p>
<p>Ajuste de fases: se logra con birrefringencia, eligiendo ángulo, polarización y temperatura.</p>
<p class="eq">η<sub>SHG</sub> ∝ d<sub>ef</sub><sup>2</sup> L<sup>2</sup> I<sub>ω</sub> · sinc<sup>2</sup>(ΔkL/2) &nbsp;&nbsp; L<sub>c</sub> = π/Δk</p>
<p>Eficiencia en baja conversión: d<sub>ef</sub> es el coeficiente no lineal efectivo, L la longitud, I<sub>ω</sub> la intensidad fundamental y L<sub>c</sub> la longitud de coherencia.</p>
<ul><li>KTP (KTiOPO₄), tipo II para 1064→532 nm: d<sub>ef</sub> ≈ 3 pm/V.</li><li>Longitud: 2–10 mm.</li><li>Otros: LBO, BBO, PPLN (cuasi-ajuste de fases).</li></ul>
<p><b>Error común:</b> creer que la conversión crece sin fin con L. Si Δk ≠ 0, la potencia oscila con periodo 2L<sub>c</sub>; y en pulsos cortos también limita la aceptancia espectral.</p>`,
 refs:[['RP Photonics: Frequency doubling','https://www.rp-photonics.com/frequency_doubling.html'],['RP Photonics: Phase matching','https://www.rp-photonics.com/phase_matching.html'],['Boyd, Nonlinear Optics (3.ª ed., 2008), cap. 2','']]},

 sesam:{div:`<p>El espejo absorbedor saturable es un espejo que al principio absorbe un poco de luz. Cuando la luz es muy intensa, deja de absorber y refleja más.</p>
<p>Es como una puerta que solo se abre con un empujón fuerte. Los destellos intensos pasan; la luz débil se queda.</p>
<p>Con él se logran pulsos de picosegundos o femtosegundos. Son tan cortos que la luz avanza menos de un milímetro durante uno.</p>`,
 est:`<p>Espejo semiconductor (SESAM): un espejo de Bragg con pozos cuánticos absorbentes. Su pérdida baja con la fluencia y favorece los picos intensos (amarre de modos pasivo).</p>
<p class="eq">α(I) = α<sub>0</sub> / (1 + I/I<sub>sat</sub>)</p>
<p>Absorción saturable para luz continua: α<sub>0</sub> es la absorción no saturada e I<sub>sat</sub> la intensidad de saturación.</p>
<p class="eq">E<sub>p</sub><sup>2</sup> &gt; E<sub>sat,L</sub> E<sub>sat,A</sub> ΔR</p>
<p>Criterio contra el Q-switch con amarre de modos: E<sub>p</sub> es la energía del pulso intracavidad, E<sub>sat,L</sub> y E<sub>sat,A</sub> las energías de saturación del medio y del absorbedor y ΔR la profundidad de modulación.</p>
<ul><li>Profundidad de modulación ΔR: 0.1–10 %.</li><li>Fluencia de saturación: 10–100 µJ/cm².</li><li>Tiempo de recuperación: ps a decenas de ps.</li></ul>
<p><b>Error común:</b> creer que la duración del pulso es igual al tiempo de recuperación. En sólidos se obtienen pulsos más cortos gracias a la dispersión y a efectos de solitón.</p>`,
 refs:[['RP Photonics: Semiconductor saturable absorber mirrors','https://www.rp-photonics.com/semiconductor_saturable_absorber_mirrors.html'],['RP Photonics: Mode locking','https://www.rp-photonics.com/mode_locking.html'],['Keller, Nature 424, 831 (2003)','']]},

 chipmicro:{div:`<p>La microcavidad es un láser completo en un cristal de menos de un milímetro. Los espejos van pintados en sus dos caras.</p>
<p>Es tan corta que solo cabe un «tono» de luz. Como una cuerda de guitarra muy corta que da una nota limpia y aguda.</p>
<p>Estos láseres caben en la punta de un dedo. Se usan en punteros verdes, medición de distancias y LIDAR.</p>`,
 est:`<p>Láser de microchip: medio activo muy delgado con recubrimientos directos, a menudo unido a un absorbedor saturable o a un cristal duplicador.</p>
<p class="eq">Δν<sub>FSR</sub> = c / (2nL)</p>
<p>Con L muy pequeña, la separación entre modos supera el ancho de ganancia y oscila un solo modo longitudinal.</p>
<p class="eq">τ<sub>c</sub> = 2nL / (cδ)</p>
<p>El tiempo de vida del fotón es muy corto. Con Q-switch pasivo da pulsos de sub-ns.</p>
<ul><li>Nd:YVO₄: L ≈ 0.2–1 mm; n ≈ 2.17.</li><li>L = 0.5 mm, n = 2.17: Δν<sub>FSR</sub> ≈ 140 GHz.</li><li>Nd:YAG + Cr⁴⁺:YAG: pulsos de 0.3–2 ns.</li></ul>
<p><b>Error común:</b> pensar que «pequeño» implica poca potencia pico. Los pulsos sub-ns de µJ alcanzan kW de potencia pico.</p>`,
 refs:[['RP Photonics: Microchip lasers','https://www.rp-photonics.com/microchip_lasers.html']]},

 objetivo:{div:`<p>El objetivo de microscopio es un juego de lentes que concentra el haz en un punto diminuto.</p>
<p>Es la misma pieza que usan los microscopios del laboratorio escolar, pero aquí se usa al revés: para enfocar luz en lugar de para ver.</p>
<p>Con él se mete luz láser en una fibra de pocos micrómetros o se corta material con precisión de micras.</p>`,
 est:`<p>Sistema de lentes corregido de aberraciones, con gran apertura numérica. Enfoca el haz cerca del límite de difracción.</p>
<p class="eq">NA = n sin θ</p>
<p>n es el índice del medio entre lente y muestra y θ el semiángulo del cono de luz.</p>
<p class="eq">d = 1.22 λ / NA &nbsp;&nbsp; w<sub>0</sub> ≈ λ / (π NA)</p>
<p>d es el diámetro hasta el primer cero del disco de Airy (pupila llena). w<sub>0</sub> es la cintura de un haz gaussiano en aproximación paraxial.</p>
<p class="eq">M = f<sub>tubo</sub> / f<sub>obj</sub></p>
<p>La magnificación nominal depende de la focal del tubo del fabricante (por ejemplo, 180 o 200 mm).</p>
<ul><li>10×: NA ≈ 0.25; 40×: NA ≈ 0.65; 100× de inmersión: NA ≈ 1.25–1.4.</li><li>Distancia de trabajo: de 0.1 mm a más de 10 mm.</li><li>Fibra monomodo a 633 nm: diámetro de modo ≈ 4 µm.</li></ul>
<p><b>Error común:</b> elegir el objetivo por la magnificación. Para acoplar a fibra importa igualar el tamaño del foco y la NA de la fibra.</p>`,
 refs:[['RP Photonics: Microscope objectives','https://www.rp-photonics.com/microscope_objectives.html']]}
};
