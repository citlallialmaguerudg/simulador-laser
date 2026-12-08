/* Fichas de pieza en español: div = divulgación, est = estudiante. HTML simple; ecuaciones en LaTeX (KaTeX local en lib/katex, funciona sin internet). */
(window.TEXTOS=window.TEXTOS||{}).es.piezasInfo={
 hr:{div:`<p>El espejo total cierra un extremo del láser. Devuelve casi toda la luz hacia el medio activo para que siga creciendo.</p>
<p>Es como la pared de una cancha de frontón: la pelota regresa una y otra vez, y en cada viaje recibe otro golpe.</p>
<p>No es un espejo de baño. Está hecho de decenas de capas finísimas de vidrio y óxidos. Puede reflejar más del 99.9 % de la luz de un solo color.</p>`,
 est:`<p>Espejo dieléctrico de alta reflectividad (HR) que define un extremo del resonador. Suele ser una pila de capas de cuarto de onda con índices alto y bajo alternados.</p>
<p class="eq">\\[ \\delta = -\\ln(R_1R_2) + \\delta_{\\mathrm{int}} \\]</p>
<p>\\( \\delta \\) es la pérdida logarítmica por vuelta; \\( R_{1} \\) y \\( R_{2} \\) son las reflectividades de los espejos; \\( \\delta_{\\mathrm{int}} \\) agrupa pérdidas internas (dispersión, absorción).</p>
<p class="eq">\\[ M = \\begin{pmatrix} 1 & 0 \\\\ -\\frac{2}{R_{\\mathrm{c}}} & 1 \\end{pmatrix} \\qquad g = 1 - \\frac{L}{R_{\\mathrm{c}}} \\]</p>
<p>Un espejo de radio \\( R_{\\mathrm{c}} \\) actúa como una lente de foco \\( f = R_{\\mathrm{c}}/2 \\). El parámetro \\( g \\) entra en la condición de estabilidad \\( 0 \\le g_{1}g_{2} \\le 1 \\), con \\( L \\) la longitud de la cavidad.</p>
<ul><li>Reflectividad: 99.5 % a más de 99.9 %.</li><li>Pila típica: 15 a 40 capas (SiO₂/Ta₂O₅ o SiO₂/TiO₂).</li><li>Radios de curvatura: plano a unos metros.</li><li>En bombeo longitudinal suele ser dicroico: refleja el láser y transmite el bombeo.</li></ul>
<p><b>Error común:</b> creer que un espejo «100 %» es posible o que un espejo metálico basta. Un espejo de plata (unos 97 %) añade unas 30 veces más pérdida que uno dieléctrico de 99.9 %.</p>`,
 refs:[['RP Photonics: Laser mirrors','https://www.rp-photonics.com/laser_mirrors.html'],['RP Photonics: Dielectric mirrors','https://www.rp-photonics.com/dielectric_mirrors.html'],['Siegman, Lasers (1986), cap. 19','']]},

 oc:{div:`<p>El acoplador de salida es el espejo por donde sale el haz. Refleja la mayor parte de la luz y deja escapar una fracción pequeña.</p>
<p>Es como la llave de una presa: si abres poco, el agua se acumula; si abres demasiado, el embalse nunca se llena.</p>
<p>En un puntero o un láser de cristal suele dejar pasar entre 1 % y 10 % de la luz. En un láser de excímero puede dejar salir hasta 90 %, porque su ganancia es enorme.</p>`,
 est:`<p>Espejo parcialmente transmisor que extrae potencia útil del resonador. Su transmisión \\( T = 1 - R \\) fija la pérdida útil por vuelta.</p>
<p class="eq">\\[ P_{\\mathrm{sal}} = T \\cdot P_{\\mathrm{int}} \\]</p>
<p>\\( P_{\\mathrm{int}} \\) es la potencia que circula dentro de la cavidad incidente sobre el acoplador.</p>
<p class="eq">\\[ 2g_0\\ell = -\\ln(R_1R_2) + \\delta_{\\mathrm{int}} \\qquad \\text{(umbral)} \\]</p>
<p>\\( g_{0} \\) es la ganancia de pequeña señal por unidad de longitud y \\( \\ell \\) la longitud del medio. Existe una transmisión óptima: con \\( T \\) pequeño se desperdicia potencia en pérdidas internas; con \\( T \\) grande no se alcanza el umbral.</p>
<ul><li>He-Ne: \\( T \\approx 1\\,\\% \\).</li><li>Nd:YAG continuo: \\( T \\approx 5\\,\\% \\) a 20 %.</li><li>CO₂: \\( T \\approx 10\\,\\% \\) a 50 %.</li><li>Excímeros: \\( R \\approx 10\\,\\% \\) a 30 %.</li></ul>
<p><b>Error común:</b> pensar que más transmisión siempre da más potencia. La curva \\( P_{\\mathrm{sal}}(T) \\) tiene un máximo que depende de la ganancia y de las pérdidas internas.</p>`,
 refs:[['RP Photonics: Output couplers','https://www.rp-photonics.com/output_couplers.html'],['Siegman, Lasers (1986), cap. 12','']]},

 medio:{div:`<p>El medio activo es el corazón del láser. Puede ser un cristal, un gas o un líquido con colorante. Ahí la luz se multiplica.</p>
<p>Imagina una fila de fichas de dominó paradas. El bombeo las levanta y un fotón que pasa las tumba todas en la misma dirección.</p>
<p>Cada fotón nuevo es copia exacta del que lo provocó: mismo color, misma dirección, mismo ritmo. Por eso el haz es tan ordenado.</p>
<p>El cristal más famoso es el Nd:YAG, que emite infrarrojo a 1064 nm. Se usa en cirugía, soldadura y marcado de metales.</p>`,
 est:`<p>Material con una transición óptica donde el bombeo crea inversión de población. La emisión estimulada amplifica la luz que pasa por él.</p>
<p class="eq">\\[ g = \\sigma(N_2 - N_1) \\approx \\sigma N_2 \\qquad \\text{(sistema de cuatro niveles)} \\]</p>
<p>\\( \\sigma \\) es la sección eficaz de emisión estimulada (cm²) y \\( N_{2} \\), \\( N_{1} \\) las densidades de población superior e inferior (cm⁻³).</p>
<p class="eq">\\[ I_{\\mathrm{sat}} = \\frac{h\\nu}{\\sigma\\tau} \\qquad g = \\frac{g_0}{1 + I/I_{\\mathrm{sat}}} \\]</p>
<p>\\( \\tau \\) es el tiempo de vida del nivel superior. La ganancia se satura cuando la intensidad se acerca a \\( I_{\\mathrm{sat}} \\).</p>
<ul><li>Nd:YAG: \\( \\sigma \\approx 2.8\\times10^{-19}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 230\\,\\mathrm{\\mu s} \\), \\( \\lambda = 1064\\,\\mathrm{nm} \\).</li><li>Ti:zafiro: \\( \\sigma \\approx 3\\times10^{-19}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 3.2\\,\\mathrm{\\mu s} \\), sintonizable 650–1100 nm.</li><li>He-Ne: \\( \\lambda = 632.8\\,\\mathrm{nm} \\), ganancia de solo unos % por paso.</li><li>Rodamina 6G: \\( \\sigma \\approx 2\\times10^{-16}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 4\\,\\mathrm{ns} \\).</li></ul>
<p><b>Error común:</b> creer que siempre hace falta más de la mitad de los átomos excitados. En un sistema de cuatro niveles basta \\( N_{2} \\gt N_{1} \\), y \\( N_{1} \\) está casi vacío.</p>`,
 refs:[['RP Photonics: Laser gain media','https://www.rp-photonics.com/laser_gain_media.html'],['RP Photonics: Effective transition cross sections','https://www.rp-photonics.com/effective_transition_cross_sections.html'],['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 2','']]},

 soporte:{div:`<p>El soporte de cobre sostiene el cristal y le quita el calor. Ningún láser convierte toda la energía en luz; el resto se vuelve calor.</p>
<p>Funciona como el sartén que reparte el fuego, pero al revés: aleja el calor del cristal hacia el agua o el aire.</p>
<p>El cobre conduce el calor unas 30 veces mejor que un cristal de YAG. Entre ambos se pone una lámina de indio para que el contacto sea perfecto.</p>`,
 est:`<p>Montura conductora que extrae el calor generado en el medio activo. Limita el gradiente de temperatura que causa lente térmica y tensiones.</p>
<p class="eq">\\[ \\eta_{\\mathrm{calor}} \\approx 1 - \\frac{\\lambda_{\\mathrm{b}}}{\\lambda_{\\mathrm{l}}} \\qquad \\text{(defecto cuántico)} \\]</p>
<p>\\( \\lambda_{\\mathrm{b}} \\) es la longitud de onda de bombeo y \\( \\lambda_{\\mathrm{l}} \\) la del láser. Es la fracción mínima de la potencia absorbida que se vuelve calor.</p>
<p class="eq">\\[ \\Delta T = \\frac{P_{\\mathrm{c}}}{4\\pi K\\ell} \\qquad f_{\\mathrm{t}} \\approx \\frac{\\pi K w^2}{P_{\\mathrm{c}} \\cdot dn/dT} \\]</p>
<p>\\( \\Delta T \\) es la diferencia centro-borde de una barra calentada uniformemente; \\( P_{\\mathrm{c}} \\) la potencia de calor; \\( K \\) la conductividad térmica; \\( \\ell \\) la longitud; \\( w \\) el radio bombeado; \\( f_{\\mathrm{t}} \\) la focal térmica aproximada.</p>
<ul><li>Cobre: \\( K \\approx 400\\,\\mathrm{W/(m\\cdot K)} \\).</li><li>YAG: \\( K \\approx 10\\text{–}14\\,\\mathrm{W/(m\\cdot K)} \\); \\( dn/dT \\approx 7\\text{–}9\\times10^{-6}\\,\\mathrm{K^{-1}} \\).</li><li>Defecto cuántico: Nd:YAG (808→1064 nm) ≈ 24 %; Yb:YAG (940→1030 nm) ≈ 9 %.</li></ul>
<p><b>Error común:</b> pensar que enfriar más elimina la lente térmica. La lente viene del gradiente interno de temperatura, no de la temperatura media.</p>`,
 refs:[['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html'],['Koechner, Solid-State Laser Engineering (6.ª ed., 2006), cap. 7','']]},

 tubo:{div:`<p>El tubo de gas es un tubo de vidrio sellado lleno de una mezcla de gases a baja presión. Ahí vive el medio activo de los láseres de gas.</p>
<p>Es pariente del tubo de neón de los anuncios: la electricidad hace brillar el gas. La diferencia es que aquí, además, hay espejos.</p>
<p>Un láser de He-Ne lleva unas diez partes de helio por una de neón. Su capilar mide uno o dos milímetros de diámetro.</p>`,
 est:`<p>Recinto que confina el gas activo y la descarga. En el He-Ne, el capilar define la apertura que limita los modos transversales.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{D}} = \\frac{2\\nu_0}{c}\\sqrt{\\frac{2k_{\\mathrm{B}}T\\ln 2}{m}} \\]</p>
<p>Ancho Doppler (FWHM) con \\( \\nu_{0} \\) la frecuencia central, \\( T \\) la temperatura del gas y \\( m \\) la masa del átomo emisor.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{FSR}} = \\frac{c}{2L} \\qquad N_{\\mathrm{F}} = \\frac{a^2}{\\lambda L} \\]</p>
<p>\\( L \\) es la longitud óptica de la cavidad, \\( a \\) el radio del capilar y \\( N_{\\mathrm{F}} \\) el número de Fresnel, que mide las pérdidas por difracción.</p>
<ul><li>He-Ne: \\( \\Delta \\nu_{\\mathrm{D}} \\approx 1.5\\,\\mathrm{GHz} \\); presión total ≈ 1–5 mbar.</li><li>Tubo He-Ne de 30 cm: \\( \\Delta \\nu_{\\mathrm{FSR}} \\approx 500\\,\\mathrm{MHz} \\).</li><li>CO₂ sellado: presión ≈ 10–100 mbar con CO₂, N₂ y He.</li></ul>
<p><b>Error común:</b> creer que si el tubo brilla, el láser funciona. La descarga emite luz espontánea en todas direcciones aunque los espejos estén desalineados.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['RP Photonics: Helium–neon lasers','https://www.rp-photonics.com/helium_neon_lasers.html']]},

 elec:{div:`<p>Los electrodos meten la corriente eléctrica en el gas. Así se forma una descarga, como un rayo pequeño y controlado.</p>
<p>Los electrones de la descarga chocan con los átomos y los suben de energía. Es como agitar una caja de canicas para que salten.</p>
<p>Un He-Ne necesita miles de voltios para encender, pero luego trabaja con solo unos 5 miliamperios.</p>`,
 est:`<p>Cátodo y ánodo que sostienen la descarga eléctrica. Los electrones excitan el gas por colisión: e⁻ + A → e⁻ + A*.</p>
<p class="eq">\\[ V_{\\mathrm{r}} = \\frac{B\\,p\\,d}{\\ln(A\\,p\\,d) - \\ln\\ln(1 + 1/\\gamma)} \\]</p>
<p>Ley de Paschen: \\( V_{\\mathrm{r}} \\) es el voltaje de ruptura, \\( p \\) la presión, \\( d \\) la distancia entre electrodos, \\( A \\) y \\( B \\) constantes del gas y \\( \\gamma \\) el coeficiente de emisión secundaria del cátodo.</p>
<p class="eq">\\[ V_{\\mathrm{fuente}} = V_{\\mathrm{desc}}(I) + I R_{\\mathrm{b}} \\]</p>
<p>La descarga tiene resistencia diferencial negativa. Una resistencia de balasto \\( R_{\\mathrm{b}} \\) en serie la estabiliza.</p>
<ul><li>He-Ne: arranque 7–10 kV; operación 1–2 kV, 4–7 mA.</li><li>CO₂ sellado de 1 m: 10–30 kV, decenas de mA.</li><li>Cátodo frío de aluminio de gran área en He-Ne.</li></ul>
<p><b>Error común:</b> conectar la descarga sin balasto. La corriente crece sin control y destruye el tubo o la fuente.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 6','']]},

 bomba:{div:`<p>La fuente de bombeo entrega la energía que el láser convierte en luz. Puede ser un diodo láser, una lámpara o una descarga eléctrica.</p>
<p>Es como la bomba que sube agua a un tinaco. Sin ella, el depósito queda vacío y no sale nada por la llave.</p>
<p>Hoy lo más común es bombear con diodos láser de 808 nm o 976 nm. Convierten en luz más de la mitad de la electricidad que reciben.</p>`,
 est:`<p>Fuente que excita el medio activo y crea la inversión de población. Su espectro debe coincidir con una banda de absorción del medio.</p>
<p class="eq">\\[ P_{\\mathrm{sal}} = \\eta_{\\mathrm{s}}\\,(P_{\\mathrm{b}} - P_{\\mathrm{umb}}) \\]</p>
<p>\\( \\eta_{\\mathrm{s}} \\) es la eficiencia de pendiente, \\( P_{\\mathrm{b}} \\) la potencia de bombeo y \\( P_{\\mathrm{umb}} \\) la potencia umbral.</p>
<p class="eq">\\[ \\eta_{\\mathrm{s}} = \\eta_{\\mathrm{abs}} \\cdot \\eta_{\\mathrm{q}} \\cdot \\eta_{\\mathrm{sal}} \\cdot \\eta_{\\mathrm{sol}}, \\qquad \\eta_{\\mathrm{q}} = \\frac{\\lambda_{\\mathrm{b}}}{\\lambda_{\\mathrm{l}}} \\]</p>
<p>Factores: absorción del bombeo, eficiencia cuántica, fracción de pérdida que es útil \\( (T/\\delta) \\) y solapamiento entre bombeo y modo láser.</p>
<ul><li>Nd: 808 nm; Yb: 915–940 o 976 nm; Er: 980 o 1480 nm.</li><li>Eficiencia eléctrica de diodos: 50–70 %.</li><li>La longitud de onda del diodo se corre ≈ 0.3 nm/K.</li></ul>
<p><b>Error común:</b> suponer que cualquier luz intensa bombea. Si el bombeo cae fuera de la banda de absorción, atraviesa el medio sin efecto.</p>`,
 refs:[['RP Photonics: Diode-pumped lasers','https://www.rp-photonics.com/diode_pumped_lasers.html'],['RP Photonics: Pump absorption','https://www.rp-photonics.com/pump_absorption.html']]},

 lente:{div:`<p>La lente de enfoque concentra la luz de bombeo en un punto pequeño del cristal. Así se excita justo la zona por donde viaja el haz.</p>
<p>Es como usar una lupa con el sol: la misma luz, concentrada, hace mucho más efecto.</p>
<p>El punto de bombeo suele medir unas décimas de milímetro. Si es demasiado grande, se desperdicia energía.</p>`,
 est:`<p>Óptica que transforma el haz de bombeo para que se solape con el modo del resonador dentro del medio (acoplamiento de modos).</p>
<p class="eq">\\[ \\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s'} \\]</p>
<p>Lente delgada: \\( f \\) es la focal, \\( s \\) la distancia al objeto y \\( s' \\) a la imagen.</p>
<p class="eq">\\[ w_0 \\approx \\frac{M^2\\lambda f}{\\pi w_{\\mathrm{ent}}} \\qquad z_{\\mathrm{R}} = \\frac{\\pi w_0^2}{M^2\\lambda} \\]</p>
<p>\\( w_{0} \\) es el radio en el foco, \\( w_{\\mathrm{ent}} \\) el radio en la lente, \\( M^{2} \\) la calidad del haz de bombeo y \\( z_{\\mathrm{R}} \\) la distancia de Rayleigh.</p>
<ul><li>Radio de bombeo: 50–300 µm.</li><li>Diodos acoplados a fibra: núcleo 100–400 µm, \\( \\mathrm{NA} \\approx 0.15\\text{–}0.22 \\).</li><li>Conviene \\( w_{\\mathrm{bomba}} \\lesssim w_{\\text{láser}} \\) en el medio.</li></ul>
<p><b>Error común:</b> creer que un foco más pequeño siempre es mejor. Con \\( M^{2} \\) alto, el bombeo diverge rápido y se pierde solapamiento a lo largo del cristal.</p>`,
 refs:[['RP Photonics: Mode matching','https://www.rp-photonics.com/mode_matching.html'],['RP Photonics: Focal length','https://www.rp-photonics.com/focal_length.html']]},

 lamp:{div:`<p>Las lámparas de destello son tubos de cuarzo con gas xenón o kriptón. Una descarga fuerte las hace brillar un instante con luz blanca muy intensa.</p>
<p>Son primas del flash de una cámara fotográfica, pero mucho más potentes.</p>
<p>Fueron la forma clásica de bombear láseres de rubí y de Nd:YAG. El primer láser, de 1960, usó una lámpara en espiral.</p>`,
 est:`<p>Lámparas de arco en gas noble que emiten un espectro amplio. Solo una pequeña parte cae en las bandas de absorción del medio.</p>
<p class="eq">\\[ V = K_0\\sqrt{I} \\]</p>
<p>Relación voltaje-corriente del arco en régimen de alta corriente. \\( K_{0} \\) (\\( \\Omega\\cdot\\mathrm{A}^{1/2} \\)) depende de la longitud, el diámetro y la presión.</p>
<p class="eq">\\[ E_{\\mathrm{x}} \\approx 1.2\\times10^{4} \\cdot \\ell \\cdot d \\cdot \\sqrt{t_{\\mathrm{p}}} \\qquad \\text{vida} \\propto \\left(\\frac{E}{E_{\\mathrm{x}}}\\right)^{-8.5} \\]</p>
<p>\\( E_{\\mathrm{x}} \\) es la energía de explosión (J), con \\( \\ell \\) y \\( d \\) en cm y \\( t_{\\mathrm{p}} \\) la duración del pulso en s. La vida útil cae muy rápido al acercarse a \\( E_{\\mathrm{x}} \\).</p>
<ul><li>Gas: Xe (pulsos) o Kr (mejor ajuste a Nd en continuo).</li><li>Pulsos: 0.1–10 ms; energías de J a kJ.</li><li>Eficiencia total del láser: 1–3 %.</li></ul>
<p><b>Error común:</b> comparar la eficiencia de la lámpara con la del láser. La lámpara convierte bien electricidad en luz, pero la mayor parte de esa luz no se absorbe.</p>`,
 refs:[['RP Photonics: Flash lamps','https://www.rp-photonics.com/flash_lamps.html'],['RP Photonics: Lamp-pumped lasers','https://www.rp-photonics.com/lamp_pumped_lasers.html'],['Koechner, Solid-State Laser Engineering (6.ª ed., 2006), cap. 6','']]},

 refl:{div:`<p>El reflector de la cavidad de bombeo rodea la lámpara y el cristal. Junta toda la luz de la lámpara sobre el cristal.</p>
<p>Funciona como el plato metálico de una linterna: sin él, la luz se escaparía hacia todos lados.</p>
<p>Muchos tienen forma de cilindro elíptico chapado en oro. La lámpara va en un foco de la elipse y el cristal en el otro.</p>`,
 est:`<p>Cavidad que transfiere la radiación de la lámpara a la barra activa. Puede ser especular (oro, plata) o difusa (cerámica, BaSO₄).</p>
<p class="eq">\\[ \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\qquad c = \\sqrt{a^2 - b^2} \\]</p>
<p>En una elipse, todo rayo que sale de un foco \\( (\\pm c, 0) \\) llega al otro tras una reflexión. \\( a \\) y \\( b \\) son los semiejes.</p>
<p class="eq">\\[ \\eta_{\\mathrm{t}} = \\frac{P_{\\mathrm{barra}}}{P_{\\text{lámpara}}} \\]</p>
<p>Eficiencia de transferencia: fracción de la luz emitida que llega a la barra.</p>
<ul><li>Oro: \\( R \\gt 95\\,\\% \\) en el infrarrojo cercano.</li><li>\\( \\eta_{\\mathrm{t}} \\) típica: 40–80 %.</li><li>Las cavidades difusas dan un bombeo más uniforme.</li></ul>
<p><b>Error común:</b> creer que la elipse enfoca a un punto. La lámpara y la barra tienen tamaño finito, así que la imagen es borrosa y algunos rayos no llegan.</p>`,
 refs:[['RP Photonics: Pump chambers','https://www.rp-photonics.com/pump_chambers.html'],['Koechner, Solid-State Laser Engineering (6.ª ed., 2006), cap. 6','']]},

 qsw:{div:`<p>El Q-switch es un obturador muy rápido dentro de la cavidad. Primero bloquea la luz mientras el medio acumula energía. Luego se abre de golpe.</p>
<p>Es como una presa que se llena y después se abre por completo: sale una ola enorme en un instante.</p>
<p>Así se obtienen pulsos de unos nanosegundos con potencias de megavatios. Se usan para quitar tatuajes y marcar metales.</p>`,
 est:`<p>Modulador de pérdidas (acustoóptico, electroóptico o absorbedor saturable) que mantiene la cavidad bajo umbral mientras crece la inversión.</p>
<p class="eq">\\[ E \\approx (N_{\\mathrm{i}} - N_{\\mathrm{f}})\\,h\\nu\\,V \\]</p>
<p>\\( N_{\\mathrm{i}} \\) y \\( N_{\\mathrm{f}} \\) son las inversiones inicial y final, \\( h\\nu \\) la energía del fotón y \\( V \\) el volumen de modo.</p>
<p class="eq">\\[ N_{\\mathrm{umb}}\\ln\\frac{N_{\\mathrm{i}}}{N_{\\mathrm{f}}} = N_{\\mathrm{i}} - N_{\\mathrm{f}} \\]</p>
<p>\\( N_{\\mathrm{umb}} \\) es la inversión umbral. Esta relación fija la fracción extraída según \\( r = N_{\\mathrm{i}}/N_{\\mathrm{umb}} \\).</p>
<p class="eq">\\[ \\tau_{\\mathrm{c}} = \\frac{2L}{c\\delta} \\qquad P_{\\mathrm{pico}} \\approx \\frac{E}{\\tau_{\\mathrm{p}}} \\]</p>
<p>\\( \\tau_{\\mathrm{c}} \\) es el tiempo de vida del fotón; la duración del pulso \\( \\tau_{\\mathrm{p}} \\) es de unos pocos \\( \\tau_{\\mathrm{c}} \\).</p>
<ul><li>Pulsos: 1–100 ns; energías de µJ a J.</li><li>Pockels en KD*P: voltaje de cuarto de onda ≈ 3–4 kV.</li><li>Pasivo: Cr⁴⁺:YAG para 1064 nm.</li></ul>
<p><b>Error común:</b> aplicar Q-switch a medios de vida corta (He-Ne, colorantes). Su nivel superior decae en ns y no almacena energía.</p>`,
 refs:[['RP Photonics: Q-switching','https://www.rp-photonics.com/q_switching.html'],['RP Photonics: Q-switches','https://www.rp-photonics.com/q_switches.html'],['Siegman, Lasers (1986), cap. 26','']]},

 med:{div:`<p>El medidor de potencia dice cuánta energía por segundo lleva el haz. Se mide en vatios o milivatios.</p>
<p>Muchos funcionan como un termómetro: el haz calienta una placa negra y el aparato mide cuánto se calienta.</p>
<p>Un puntero rojo emite menos de 5 mW. Un láser de corte industrial puede llegar a 10 kW o más.</p>`,
 est:`<p>Detector calibrado de potencia media. Los térmicos (termopila) absorben el haz; los de fotodiodo convierten fotones en corriente.</p>
<p class="eq">\\[ \\mathcal{R} = \\frac{\\eta q\\lambda}{hc} \\qquad (\\mathrm{A/W}) \\]</p>
<p>Respuesta de un fotodiodo: \\( \\eta \\) es la eficiencia cuántica, \\( q \\) la carga del electrón, \\( \\lambda \\) la longitud de onda.</p>
<p class="eq">\\[ P_{\\mathrm{media}} = E_{\\mathrm{p}}\\,f_{\\mathrm{rep}} \\qquad P_{\\mathrm{pico}} \\approx \\frac{E_{\\mathrm{p}}}{\\tau_{\\mathrm{p}}} \\]</p>
<p>\\( E_{\\mathrm{p}} \\) es la energía por pulso, \\( f_{\\mathrm{rep}} \\) la tasa de repetición y \\( \\tau_{\\mathrm{p}} \\) la duración.</p>
<ul><li>Fotodiodo de Si: \\( \\mathcal{R} \\approx 0.5\\,\\mathrm{A/W} \\) a 800 nm; rango nW a mW.</li><li>Termopila: mW a kW; respuesta en segundos.</li><li>Medidores piroeléctricos para energía por pulso.</li></ul>
<p><b>Error común:</b> confundir potencia media y pico. Un láser de 1 W medio con pulsos de 10 ns a 10 kHz tiene 10 kW de pico, que puede dañar el sensor.</p>`,
 refs:[['RP Photonics: Optical power meters','https://www.rp-photonics.com/optical_power_meters.html'],['RP Photonics: Thermal detectors','https://www.rp-photonics.com/thermal_detectors.html']]},

 perilla:{div:`<p>Las monturas sujetan los espejos y tienen tornillos finos para inclinarlos. Con ellos se alinea la cavidad.</p>
<p>Alinear un láser es como hacer que dos espejos frente a frente se vean exactamente de frente. Un error de un cabello basta para apagarlo.</p>
<p>Un cuarto de vuelta de tornillo puede inclinar el espejo apenas unas milésimas de grado. Esa precisión es necesaria.</p>`,
 est:`<p>Monturas cinemáticas: tres puntos de apoyo y dos tornillos de paso fino controlan la inclinación en dos ejes sin juego mecánico.</p>
<p class="eq">\\[ \\Delta\\theta = \\frac{p \\cdot n}{d} \\]</p>
<p>\\( p \\) es el paso del tornillo, \\( n \\) el número de vueltas y \\( d \\) el brazo de palanca entre el pivote y el tornillo.</p>
<p class="eq">\\[ \\Delta\\theta_{\\mathrm{haz}} = 2\\,\\Delta\\theta_{\\mathrm{espejo}} \\]</p>
<p>Un espejo inclinado un ángulo desvía el haz reflejado el doble. En la cavidad, la inclinación desplaza y gira el eje óptico.</p>
<ul><li>Paso típico: 0.25–0.5 mm (80–100 vueltas por pulgada en tornillos finos).</li><li>Con \\( p = 0.25\\,\\mathrm{mm} \\) y \\( d = 25\\,\\mathrm{mm} \\): 10 mrad por vuelta.</li><li>Tolerancia de un resonador estable: decenas a cientos de µrad.</li></ul>
<p><b>Error común:</b> girar tornillos al azar. Se debe alinear primero con un haz guía y luego «caminar el haz» con dos espejos de forma sistemática.</p>`,
 refs:[['RP Photonics: Laser resonators','https://www.rp-photonics.com/laser_resonators.html'],['Siegman, Lasers (1986), cap. 19','']]},

 fibra:{div:`<p>La fibra dopada es un hilo de vidrio, más delgado que un cabello, con átomos de iterbio o erbio en su centro. Ahí la luz se amplifica.</p>
<p>Es como una manguera de luz muy larga: la luz viaja metros por dentro y gana fuerza todo el camino.</p>
<p>Los láseres de fibra de iterbio cortan acero en las fábricas. Algunos superan los 10 kW con un solo modo.</p>`,
 est:`<p>Fibra con núcleo dopado con tierras raras. En doble revestimiento, el bombeo multimodo viaja por el revestimiento interno y se absorbe al cruzar el núcleo.</p>
<p class="eq">\\[ \\mathrm{NA} = \\sqrt{n_1^2 - n_2^2} \\qquad V = \\frac{2\\pi a}{\\lambda} \\cdot \\mathrm{NA} \\]</p>
<p>\\( n_{1} \\) y \\( n_{2} \\) son los índices de núcleo y revestimiento, \\( a \\) el radio del núcleo. Es monomodo si \\( V \\lt 2.405 \\).</p>
<p class="eq">\\[ \\alpha_{\\mathrm{rev}} \\approx \\alpha_{\\text{núcleo}} \\cdot \\frac{A_{\\text{núcleo}}}{A_{\\mathrm{rev}}} \\]</p>
<p>La absorción del bombeo por el revestimiento escala con la razón de áreas.</p>
<ul><li>Yb: emite 1030–1100 nm; Er: 1530–1610 nm; Tm: ≈ 2 µm.</li><li>Núcleo: 5–30 µm; revestimiento interno: 125–400 µm.</li><li>Longitud: 1–30 m.</li></ul>
<p><b>Error común:</b> confundir la NA del núcleo con la del revestimiento interno. El bombeo usa la segunda, que es mucho mayor (≈ 0.46).</p>`,
 refs:[['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html'],['RP Photonics: Double-clad fibers','https://www.rp-photonics.com/double_clad_fibers.html'],['RP Photonics: Rare-earth-doped fibers','https://www.rp-photonics.com/rare_earth_doped_fibers.html']]},

 fbg1:{div:`<p>La red de Bragg trasera es un espejo grabado dentro de la propia fibra. Refleja casi toda la luz de un solo color.</p>
<p>Imagina una escalera con miles de peldaños finísimos. Cada uno refleja un poquito, y juntos reflejan casi todo.</p>
<p>Las rayas están separadas por medio micrómetro. Se graban con luz ultravioleta a través de una máscara.</p>`,
 est:`<p>Modulación periódica del índice en el núcleo. Refleja una banda estrecha alrededor de la longitud de onda de Bragg y hace de espejo HR del láser de fibra.</p>
<p class="eq">\\[ \\lambda_{\\mathrm{B}} = 2n_{\\mathrm{ef}}\\Lambda \\]</p>
<p>\\( n_{\\mathrm{ef}} \\) es el índice efectivo del modo y \\( \\Lambda \\) el periodo de la red.</p>
<p class="eq">\\[ R_{\\text{máx}} = \\tanh^2(\\kappa L) \\qquad \\kappa = \\frac{\\pi\\,\\Delta n\\,\\eta}{\\lambda} \\]</p>
<p>\\( \\kappa \\) es el coeficiente de acoplamiento, \\( L \\) la longitud de la red, \\( \\Delta n \\) la amplitud de la modulación y \\( \\eta \\) la fracción de potencia en el núcleo.</p>
<ul><li>Reflectividad trasera: &gt; 99 %; ancho: 0.5–3 nm.</li><li>\\( \\Lambda \\approx 0.36\\,\\mathrm{\\mu m} \\) para \\( \\lambda_{\\mathrm{B}} = 1064\\,\\mathrm{nm} \\).</li><li>Sensibilidad: ≈ 10 pm/K y ≈ 1.2 pm/µε cerca de 1550 nm.</li></ul>
<p><b>Error común:</b> pensar que la red refleja el bombeo. El bombeo está lejos de \\( \\lambda_{\\mathrm{B}} \\) y pasa sin verla.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['Kashyap, Fiber Bragg Gratings (2.ª ed., 2009)','']]},

 fbg2:{div:`<p>La red de Bragg de salida es otro espejo dentro de la fibra. Este refleja solo una parte de la luz y deja salir el resto.</p>
<p>Hace el papel del acoplador de salida, pero sin piezas sueltas. Todo queda dentro del vidrio y no se desalinea.</p>
<p>Suele reflejar entre 5 % y 20 %. La fibra tiene tanta ganancia que con eso basta.</p>`,
 est:`<p>Red de Bragg de baja reflectividad que cierra la cavidad y extrae la potencia. Su banda debe caer dentro de la de la red trasera.</p>
<p class="eq">\\[ \\lambda_{\\mathrm{B}} = 2n_{\\mathrm{ef}}\\Lambda \\qquad R = \\tanh^2(\\kappa L) \\]</p>
<p>Se usa \\( \\kappa L \\) pequeño para obtener \\( R \\) baja.</p>
<p class="eq">\\[ \\Delta\\lambda \\approx \\frac{\\lambda_{\\mathrm{B}}^2}{\\pi n_{\\mathrm{ef}} L} \\cdot \\sqrt{(\\kappa L)^2 + \\pi^2} \\]</p>
<p>Ancho de banda entre ceros de una red uniforme. Una red más larga da una banda más estrecha.</p>
<ul><li>\\( R \\): 5–20 % (alta potencia) o hasta 50 %.</li><li>Ancho: 0.05–1 nm, más estrecho que la red trasera.</li><li>Un desajuste térmico entre redes reduce el solapamiento y la potencia.</li></ul>
<p><b>Error común:</b> creer que ambas redes deben ser idénticas. La de salida suele ser más estrecha para fijar el espectro del láser.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 carrete:{div:`<p>El carrete enrolla los metros de fibra dopada en poco espacio. Así un láser de fibra cabe en una caja.</p>
<p>Es como enrollar una manguera de jardín: cabe en un rincón, pero si la doblas demasiado, el agua deja de pasar.</p>
<p>Las fibras de alta potencia se enrollan en radios de unos 5 a 15 cm. Doblarlas con cuidado incluso filtra la luz no deseada.</p>`,
 est:`<p>Soporte que fija la curvatura de la fibra. La curvatura introduce pérdidas que dependen del modo y sirve como filtro modal.</p>
<p class="eq">\\[ \\alpha_{\\mathrm{curv}} \\propto \\exp(-C \\cdot R_{\\mathrm{c}}) \\]</p>
<p>La pérdida por curvatura crece exponencialmente al bajar el radio \\( R_{\\mathrm{c}} \\); \\( C \\) depende del modo y la guía. Los modos de orden alto sufren primero.</p>
<p class="eq">\\[ q_{\\mathrm{calor}} = \\frac{P_{\\mathrm{abs}}\\,(1 - \\lambda_{\\mathrm{b}}/\\lambda_{\\mathrm{l}})}{\\ell} \\]</p>
<p>Calor por unidad de longitud. El carrete también conduce ese calor fuera de la fibra.</p>
<ul><li>Radio de enrollado: 5–15 cm (fibras de área modal grande).</li><li>Fibras de 125 µm toleran radios de pocos cm.</li><li>Calor: decenas de W/m en láseres de kW.</li></ul>
<p><b>Error común:</b> enrollar «lo más apretado posible». Por debajo del radio crítico se pierde también el modo fundamental y la fibra puede romperse.</p>`,
 refs:[['RP Photonics: Fibers','https://www.rp-photonics.com/fibers.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 empalme:{div:`<p>El empalme une dos fibras fundiéndolas con un arco eléctrico. El combinador junta la luz de varios diodos de bombeo en una sola fibra.</p>
<p>Es como soldar dos tubos para que el agua pase sin fugas. Si quedan desalineados, se pierde luz y se calienta la unión.</p>
<p>Un buen empalme pierde menos del 1 % de la luz. Un combinador puede juntar 7 o 19 diodos en una fibra.</p>`,
 est:`<p>Empalme por fusión entre fibras y combinador de bombeo (N+1)×1: haces de fibras de bombeo fusionadas y estrechadas sobre el revestimiento de la fibra activa.</p>
<p class="eq">\\[ \\eta = \\left[\\frac{2w_1w_2}{w_1^2 + w_2^2}\\right]^2 \\]</p>
<p>Acoplamiento entre modos gaussianos de radios \\( w_{1} \\) y \\( w_{2} \\) perfectamente centrados. La pérdida en dB es \\( -10\\log_{10}\\eta \\).</p>
<p class="eq">\\[ D_{\\mathrm{sal}} \\cdot \\mathrm{NA}_{\\mathrm{sal}} \\ge \\sqrt{N} \\cdot D_{\\mathrm{ent}} \\cdot \\mathrm{NA}_{\\mathrm{ent}} \\]</p>
<p>Conservación de la brillantez (étendue): no se puede concentrar \\( N \\) fibras en una más pequeña sin aumentar la NA.</p>
<ul><li>Empalme entre fibras iguales: &lt; 0.05 dB.</li><li>Combinador: transmisión de bombeo &gt; 95 %.</li><li>Un empalme malo puede calentarse y quemar el recubrimiento.</li></ul>
<p><b>Error común:</b> ignorar la luz que escapa al recubrimiento de polímero. En alta potencia se debe retirar con un removedor de luz de revestimiento.</p>`,
 refs:[['RP Photonics: Fiber splices','https://www.rp-photonics.com/fiber_splices.html'],['RP Photonics: Fiber couplers','https://www.rp-photonics.com/fiber_couplers.html']]},

 chip:{div:`<p>El chip de diodo láser es un cristal semiconductor del tamaño de un grano de sal. La corriente eléctrica se convierte ahí directamente en luz láser.</p>
<p>Es pariente del LED, pero con espejos en sus extremos. Esa diferencia lo vuelve láser.</p>
<p>Hay uno en cada lector de código de barras y en cada puntero. También bombean casi todos los láseres de cristal y de fibra modernos.</p>`,
 est:`<p>Unión p-n (con pozos cuánticos) donde electrones y huecos se recombinan de forma estimulada. La cavidad la forman las caras del propio chip.</p>
<p class="eq">\\[ \\lambda \\approx \\frac{hc}{E_{\\mathrm{g}}} \\;\\to\\; \\lambda(\\mathrm{\\mu m}) \\approx \\frac{1.24}{E_{\\mathrm{g}}(\\mathrm{eV})} \\]</p>
<p>\\( E_{\\mathrm{g}} \\) es la energía de la banda prohibida efectiva del material activo.</p>
<p class="eq">\\[ P = \\eta_{\\mathrm{d}}\\left(\\frac{h\\nu}{q}\\right)(I - I_{\\mathrm{umb}}) \\qquad I_{\\mathrm{umb}}(T) = I_0\\,e^{T/T_0} \\]</p>
<p>\\( \\eta_{\\mathrm{d}} \\) es la eficiencia diferencial externa, \\( I \\) la corriente y \\( T_{0} \\) la temperatura característica.</p>
<ul><li>AlGaInP: 635–690 nm; GaAs/AlGaAs: 780–870 nm; InGaAs: 900–1100 nm; InGaAsP: 1300–1550 nm.</li><li>Longitud de cavidad: 0.3–5 mm.</li><li>Pendiente: ≈ 1 W/A cerca de 900 nm.</li><li>\\( T_{0} \\): 50–200 K.</li></ul>
<p><b>Error común:</b> alimentarlo con voltaje fijo. Debe controlarse la corriente; un pico breve o una descarga electrostática lo destruye.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Semiconductor lasers','https://www.rp-photonics.com/semiconductor_lasers.html'],['Coldren, Corzine y Mašanović, Diode Lasers and Photonic Integrated Circuits (2.ª ed., 2012)','']]},

 caras:{div:`<p>Las caras del chip son sus dos extremos. Funcionan como los espejos del diodo láser.</p>
<p>Se obtienen partiendo el cristal, como cuando se corta un vidrio rayándolo. La superficie queda lisa a nivel atómico.</p>
<p>Una cara sin recubrir ya refleja cerca de un tercio de la luz. Con capas especiales, una se vuelve casi espejo total y la otra deja salir el haz.</p>`,
 est:`<p>Facetas obtenidas por clivaje a lo largo de planos cristalinos. Forman un resonador Fabry-Pérot corto, a menudo con recubrimientos HR y AR.</p>
<p class="eq">\\[ R = \\left(\\frac{n - 1}{n + 1}\\right)^2 \\]</p>
<p>Reflexión de Fresnel a incidencia normal; con \\( n \\approx 3.5 \\) resulta \\( R \\approx 0.31 \\).</p>
<p class="eq">\\[ \\Delta\\lambda = \\frac{\\lambda^2}{2n_{\\mathrm{g}}L} \\]</p>
<p>Separación de modos longitudinales, con \\( n_{\\mathrm{g}} \\) el índice de grupo y \\( L \\) la longitud del chip.</p>
<ul><li>Cara trasera: \\( R \\approx 90\\text{–}98\\,\\% \\); cara frontal: \\( R \\approx 1\\text{–}10\\,\\% \\) en diodos de potencia.</li><li>\\( n_{\\mathrm{g}} \\approx 4 \\); con \\( L = 1\\,\\mathrm{mm} \\) y \\( \\lambda = 980\\,\\mathrm{nm} \\): \\( \\Delta \\lambda \\approx 0.12\\,\\mathrm{nm} \\).</li><li>El daño óptico catastrófico (COD) en la cara limita la potencia.</li></ul>
<p><b>Error común:</b> creer que el chip necesita espejos externos. Las propias caras dan la realimentación porque la ganancia del semiconductor es muy alta.</p>`,
 refs:[['RP Photonics: Edge-emitting semiconductor lasers','https://www.rp-photonics.com/edge_emitting_semiconductor_lasers.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 disip:{div:`<p>El disipador aleja el calor del chip. Un diodo láser convierte en luz cerca de la mitad de la energía; la otra mitad es calor.</p>
<p>Es como el radiador de un auto: sin él, el motor se sobrecalienta en minutos.</p>
<p>Si el chip se calienta, su color cambia y su vida útil se acorta. Por eso se pega con soldadura de oro y estaño a bases de cobre o cerámica.</p>`,
 est:`<p>Submontura y disipador que conducen el calor de la zona activa. Se busca resistencia térmica baja y coeficiente de dilatación compatible.</p>
<p class="eq">\\[ \\Delta T_{\\mathrm{j}} = R_{\\mathrm{th}} \\cdot P_{\\mathrm{dis}}, \\qquad P_{\\mathrm{dis}} = IV - P_{\\text{ópt}} \\]</p>
<p>\\( \\Delta T_{\\mathrm{j}} \\) es el aumento de temperatura de la unión, \\( R_{\\mathrm{th}} \\) la resistencia térmica (K/W) y \\( P_{\\mathrm{dis}} \\) la potencia disipada.</p>
<p class="eq">\\[ \\frac{d\\lambda}{dT} \\approx 0.3\\,\\mathrm{nm/K} \\qquad \\text{(GaAs, diodos Fabry-Pérot)} \\]</p>
<p>El corrimiento con la temperatura sigue a la banda prohibida.</p>
<ul><li>\\( R_{\\mathrm{th}} \\): 1–10 K/W para un emisor; ≈ 0.3–1 K/W para una barra.</li><li>Materiales: Cu, CuW, AlN, diamante CVD; soldadura AuSn.</li><li>Eficiencia eléctrica: 50–70 %.</li></ul>
<p><b>Error común:</b> fijar la temperatura de la carcasa y suponer fija la del chip. La unión está más caliente y su temperatura cambia con la corriente.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Diode bars','https://www.rp-photonics.com/diode_bars.html']]},

 colim:{div:`<p>La lente colimadora endereza la luz que sale del diodo. Sin ella, el haz se abriría como un abanico.</p>
<p>La salida del chip es una rendija finísima. Por eso la luz se abre mucho en una dirección y poco en la otra, como el agua de una manguera aplastada.</p>
<p>Suele ser una lente cilíndrica de menos de un milímetro, pegada casi encima del chip.</p>`,
 est:`<p>Óptica que colima el haz muy astigmático del diodo. La zona activa mide ≈ 1 µm de alto y de 1 a 100 µm de ancho.</p>
<p class="eq">\\[ \\theta \\approx \\frac{\\lambda}{\\pi w_0} \\qquad \\text{(semiángulo, haz gaussiano)} \\]</p>
<p>\\( w_{0} \\) es el radio de la cintura. Por eso el eje rápido (vertical) diverge mucho más que el eje lento.</p>
<p class="eq">\\[ D \\approx 2f\\tan\\theta_{1/2} \\]</p>
<p>\\( D \\) es el diámetro del haz colimado, \\( f \\) la focal y \\( \\theta_{1/2} \\) el semiángulo de divergencia.</p>
<ul><li>Eje rápido: 30–40° (FWHM); eje lento: 6–12°.</li><li>Colimador de eje rápido (FAC): \\( f \\approx 0.1\\text{–}1\\,\\mathrm{mm} \\), asférico.</li><li>Se usa además un colimador de eje lento o prismas anamórficos.</li></ul>
<p><b>Error común:</b> esperar un haz redondo con una sola lente esférica. El haz sale elíptico y astigmático, y cada eje requiere su propia corrección.</p>`,
 refs:[['RP Photonics: Cylindrical lenses','https://www.rp-photonics.com/cylindrical_lenses.html'],['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html']]},

 chorro:{div:`<p>El chorro de colorante es una lámina delgada de líquido que fluye a gran velocidad. El colorante disuelto es el medio activo.</p>
<p>Es como un chorro de agua plano de una fuente, pero de un tinte fluorescente que brilla con la luz del bombeo.</p>
<p>Con distintos colorantes se cubre todo el visible. La rodamina 6G, la más usada, emite amarillo-naranja.</p>`,
 est:`<p>Lámina líquida libre, sin ventanas, a ángulo de Brewster. El flujo renueva las moléculas antes de que se acumulen en el estado triplete o se degraden.</p>
<p class="eq">\\[ t_{\\text{tránsito}} = \\frac{2w}{v} \\]</p>
<p>\\( w \\) es el radio del foco de bombeo y \\( v \\) la velocidad del chorro. Debe ser menor que el tiempo de formación de tripletes.</p>
<p class="eq">\\[ g = \\sigma_{\\mathrm{e}}N_1 - \\sigma_{\\mathrm{T}}N_{\\mathrm{T}} \\]</p>
<p>\\( \\sigma_{\\mathrm{e}} \\) es la sección de emisión, \\( N_{1} \\) la población del singlete excitado y \\( \\sigma_{\\mathrm{T}}N_{\\mathrm{T}} \\) la absorción desde el triplete.</p>
<ul><li>Espesor: 0.1–0.3 mm; velocidad: ≈ 10 m/s.</li><li>Concentración: 10⁻⁴–10⁻³ mol/L.</li><li>Rodamina 6G: ≈ 560–640 nm.</li></ul>
<p><b>Error común:</b> creer que el flujo solo enfría. Su función principal en continuo es sacar moléculas atrapadas en el triplete.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html'],['Schäfer (ed.), Dye Lasers (3.ª ed., 1990)','']]},

 bombacol:{div:`<p>La bomba de circulación mueve el colorante desde un depósito hasta la boquilla del chorro y de regreso.</p>
<p>Es como la bomba de una pecera: mantiene el líquido siempre en movimiento y lo pasa por un filtro.</p>
<p>El depósito tiene de medio litro a varios litros. Así la misma molécula se usa poco antes de descansar.</p>`,
 est:`<p>Bomba (de engranes o centrífuga) que da presión estable a la boquilla. El ruido de presión se vuelve ruido de amplitud en el láser.</p>
<p class="eq">\\[ v \\approx \\sqrt{\\frac{2\\Delta p}{\\rho}} \\]</p>
<p>Ecuación de Bernoulli: \\( \\Delta p \\) es la caída de presión en la boquilla y \\( \\rho \\) la densidad del solvente.</p>
<p class="eq">\\[ Q = v \\cdot A_{\\mathrm{boq}} \\]</p>
<p>\\( Q \\) es el caudal y \\( A_{\\mathrm{boq}} \\) el área de salida de la boquilla.</p>
<ul><li>Presión: 1–10 bar.</li><li>Solvente: etilenglicol (\\( \\rho \\approx 1.1\\,\\mathrm{g/cm^3} \\)), por su viscosidad.</li><li>Filtro de ≈ 1 µm para evitar partículas en el chorro.</li></ul>
<p><b>Error común:</b> ignorar las burbujas y pulsaciones. Una burbuja en el chorro dispersa el haz y apaga el láser por un instante.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html']]},

 brewster:{div:`<p>Las ventanas de Brewster cierran los extremos del tubo. Están inclinadas a un ángulo preciso.</p>
<p>A ese ángulo, la luz que vibra en cierta dirección pasa sin reflejarse nada. Es como si el vidrio se volviera invisible para ella.</p>
<p>Por eso muchos láseres de gas salen polarizados. Es el mismo efecto que usan los lentes de sol polarizados contra los reflejos.</p>`,
 est:`<p>Ventanas inclinadas al ángulo de Brewster: la polarización p no sufre reflexión. La s pierde en cada superficie y queda suprimida.</p>
<p class="eq">\\[ \\tan\\theta_{\\mathrm{B}} = n \\]</p>
<p>\\( \\theta_{\\mathrm{B}} \\) se mide desde la normal y \\( n \\) es el índice de la ventana (con aire del otro lado).</p>
<p class="eq">\\[ R_{\\mathrm{s}} = \\frac{\\sin^2(\\theta_{\\mathrm{i}} - \\theta_{\\mathrm{t}})}{\\sin^2(\\theta_{\\mathrm{i}} + \\theta_{\\mathrm{t}})} \\qquad R_{\\mathrm{p}}(\\theta_{\\mathrm{B}}) = 0 \\]</p>
<p>Fórmulas de Fresnel. \\( \\theta_{\\mathrm{t}} \\) es el ángulo refractado.</p>
<ul><li>Sílice fundida \\( (n \\approx 1.45) \\): \\( \\theta_{\\mathrm{B}} \\approx 55.4^\\circ \\); \\( R_{\\mathrm{s}} \\approx 13\\,\\% \\) por superficie.</li><li>ZnSe en CO₂ \\( (n \\approx 2.4) \\): \\( \\theta_{\\mathrm{B}} \\approx 67^\\circ \\).</li><li>Pérdida para p: limitada por desajuste angular y suciedad.</li></ul>
<p><b>Error común:</b> creer que la ventana absorbe la luz s. Solo la refleja fuera del eje; esa pérdida impide que la polarización s alcance el umbral.</p>`,
 refs:[['RP Photonics: Brewster windows','https://www.rp-photonics.com/brewster_windows.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 chaqueta:{div:`<p>La chaqueta de enfriamiento es un tubo exterior por donde circula agua. Saca el calor que produce el láser.</p>
<p>Funciona como el sistema de enfriamiento de un auto: el agua pasa, se lleva el calor y sale más tibia.</p>
<p>Un láser de CO₂ de 100 W necesita agua circulando todo el tiempo. Sin ella, el tubo pierde potencia en minutos.</p>`,
 est:`<p>Envoltura con circulación de refrigerante (agua desionizada) alrededor del tubo o de la barra. Mantiene estable la temperatura del gas o del cristal.</p>
<p class="eq">\\[ P_{\\mathrm{calor}} = \\dot{m}\\,c_{\\mathrm{p}}\\,\\Delta T \\]</p>
<p>\\( \\dot{m} \\) es el flujo másico, \\( c_{\\mathrm{p}} \\) el calor específico (agua ≈ 4.18 kJ/(kg·K)) y \\( \\Delta T \\) la diferencia entre salida y entrada.</p>
<p class="eq">\\[ \\eta_{\\text{láser}} = \\frac{P_{\\mathrm{sal}}}{P_{\\text{eléc}}} \\;\\to\\; P_{\\mathrm{calor}} \\approx (1 - \\eta)\\,P_{\\text{eléc}} \\]</p>
<p>Casi toda la potencia eléctrica que no sale como haz termina en el agua.</p>
<ul><li>CO₂: eficiencia 10–20 %; enfriamiento a 15–25 °C.</li><li>Caudal: 1–10 L/min.</li><li>Con 1 L/min y \\( \\Delta T = 5\\,\\mathrm{K} \\) se retiran ≈ 350 W.</li></ul>
<p><b>Error común:</b> usar agua del grifo. Los iones conducen corriente en zonas de alto voltaje y forman depósitos que bloquean el flujo.</p>`,
 refs:[['RP Photonics: CO2 lasers','https://www.rp-photonics.com/co2_lasers.html'],['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html']]},

 caja:{div:`<p>La cámara de descarga del láser de excímero es una caja metálica llena de gas a presión. Dentro, una descarga eléctrica muy breve cruza el gas.</p>
<p>El gas forma moléculas que solo existen mientras están excitadas. Al emitir luz, se deshacen de inmediato.</p>
<p>Estos láseres emiten ultravioleta. Se usan para fabricar chips de computadora y para la cirugía de miopía.</p>`,
 est:`<p>Recinto con descarga transversal a alta presión y preionización. El medio es un dímero excitado de gas noble y halógeno (KrF*, ArF*, XeCl*).</p>
<p class="eq">\\[ \\mathrm{Kr}^* + \\mathrm{F_2} \\to \\mathrm{KrF}^* + \\mathrm{F} \\qquad \\mathrm{KrF}^* \\to \\mathrm{Kr} + \\mathrm{F} + h\\nu \\]</p>
<p>El estado inferior es repulsivo y se disocia en ≈ 1 ps, así que la inversión es automática.</p>
<p class="eq">\\[ E_{\\text{fotón}}(\\mathrm{eV}) \\approx \\frac{1240}{\\lambda(\\mathrm{nm})} \\]</p>
<p>KrF a 248 nm da fotones de 5.0 eV; ArF a 193 nm, de 6.4 eV.</p>
<ul><li>ArF 193 nm, KrF 248 nm, XeCl 308 nm, XeF 351 nm.</li><li>Presión: 2–4 bar, sobre todo Ne o He; halógeno ≈ 0.1 %.</li><li>Pulsos: 10–30 ns; 10 Hz a 6 kHz; energías de mJ a J.</li></ul>
<p><b>Error común:</b> pensar que «excímero» siempre es un dímero de átomos iguales. Los usados en la práctica son exciplejos, de dos especies distintas.</p>`,
 refs:[['RP Photonics: Excimer lasers','https://www.rp-photonics.com/excimer_lasers.html'],['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 10','']]},

 camara:{div:`<p>La cámara de reacción es donde dos gases se mezclan y reaccionan. La propia reacción química produce las moléculas excitadas.</p>
<p>Es como una fogata que, en lugar de calor, da luz ordenada. No necesita enchufe: la energía viene de los químicos.</p>
<p>El láser de fluoruro de hidrógeno emite infrarrojo cerca de 2.7 µm. Se ensayó como arma con potencias de megavatios.</p>`,
 est:`<p>Zona de mezcla donde una reacción exotérmica deja productos en estados vibracionales altos. El ejemplo típico es el láser HF.</p>
<p class="eq">\\[ \\mathrm{F} + \\mathrm{H_2} \\to \\mathrm{HF}(v) + \\mathrm{H} \\qquad (\\Delta H \\approx -132\\,\\mathrm{kJ/mol}) \\]</p>
<p>\\( v \\) es el nivel vibracional. La reacción favorece \\( v = 2 \\) y 3, lo que da inversión entre niveles vibracionales.</p>
<p class="eq">\\[ \\nu_{\\mathrm{P}}(J) = \\nu_v - (B' + B'')J + (B' - B'')J^2 \\]</p>
<p>Rama P de la transición vibro-rotacional. Puede haber ganancia con inversión parcial, aunque no haya inversión vibracional total.</p>
<ul><li>HF: 2.6–3.0 µm; DF: 3.6–4.2 µm.</li><li>COIL (oxígeno-yodo): 1.315 µm.</li><li>Presión en la cavidad: pocos mbar a decenas de mbar.</li></ul>
<p><b>Error común:</b> suponer que la luz sale de la combustión. Es emisión estimulada entre niveles vibracionales de las moléculas producto.</p>`,
 refs:[['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 10','']]},

 toberas:{div:`<p>Las toberas aceleran el gas a velocidades supersónicas antes de que llegue a la zona del láser.</p>
<p>Al expandirse tan rápido, el gas se enfría, igual que un aerosol se siente frío al salir de la lata.</p>
<p>El gas frío vacía los niveles bajos de energía. Así queda más fácil tener más moléculas arriba que abajo.</p>`,
 est:`<p>Conjunto de toberas convergente-divergentes. Expanden el gas para bajar su temperatura y presión, y congelan la distribución vibracional.</p>
<p class="eq">\\[ \\frac{T}{T_0} = \\left[1 + \\frac{(\\gamma - 1)M^2}{2}\\right]^{-1} \\]</p>
<p>Expansión isentrópica: \\( T_{0} \\) es la temperatura de estancamiento, \\( M \\) el número de Mach y \\( \\gamma \\) la razón de calores específicos.</p>
<p class="eq">\\[ \\frac{A}{A^*} = \\frac{1}{M}\\left[\\frac{2}{\\gamma + 1}\\left(1 + \\frac{(\\gamma - 1)M^2}{2}\\right)\\right]^{\\frac{\\gamma + 1}{2(\\gamma - 1)}} \\]</p>
<p>A* es el área de la garganta. Fija el Mach de salida.</p>
<ul><li>Mach de salida: 2–4.</li><li>Temperatura tras la expansión: ≈ 100–400 K.</li><li>Se usan también en láseres gasodinámicos de CO₂.</li></ul>
<p><b>Error común:</b> creer que la tobera solo transporta gas. El enfriamiento por expansión es clave para la inversión y para estrechar la línea.</p>`,
 refs:[['Anderson, Gasdynamic Lasers: An Introduction (1976)','']]},

 escape:{div:`<p>El escape saca los gases usados de la cámara del láser. Mantiene el flujo continuo y baja la presión.</p>
<p>Es como el tubo de escape de un auto: sin él, los gases se acumularían y el motor se ahogaría.</p>
<p>En un láser químico los gases de salida son tóxicos y corrosivos, como el fluoruro de hidrógeno. Hay que tratarlos antes de liberarlos.</p>`,
 est:`<p>Difusor y sistema de vacío o eyectores que recuperan presión y retiran los productos de reacción. Evitan la desactivación por colisiones y el bloqueo térmico.</p>
<p class="eq">\\[ \\dot{m} = \\rho\\,v\\,A \\]</p>
<p>Flujo másico que debe evacuarse continuamente: densidad por velocidad por área.</p>
<p class="eq">\\[ \\frac{p_{\\mathrm{sal}}}{p_{\\mathrm{cav}}} \\gt 1 \\qquad \\text{(recuperación en el difusor)} \\]</p>
<p>El difusor desacelera el flujo supersónico y eleva su presión para descargarlo.</p>
<ul><li>Presión en la cavidad: pocos mbar a decenas de mbar.</li><li>Gases: HF, He, DF; requieren lavado químico.</li><li>Sistemas de alta potencia consumen kg de reactivos por segundo.</li></ul>
<p><b>Error común:</b> ver el escape como algo secundario. Si la presión sube, el HF frío desactiva las moléculas excitadas y la ganancia cae.</p>`,
 refs:[['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 10','']]},

 canon:{div:`<p>El acelerador lanza electrones casi a la velocidad de la luz. Esos electrones son el «medio activo» del láser de electrones libres.</p>
<p>Es como una pista de lanzamiento muy larga: cada tramo da un empujón eléctrico a los electrones.</p>
<p>Los láseres de rayos X más grandes usan aceleradores de más de un kilómetro. Con ellos se filman moléculas en movimiento.</p>`,
 est:`<p>Cañón de electrones (fotoinyector) seguido de un acelerador lineal de radiofrecuencia. Produce haces de alta energía, baja emitancia y alta corriente pico.</p>
<p class="eq">\\[ \\gamma = \\frac{E}{m_{\\mathrm{e}}c^2} = 1 + \\frac{E_{\\mathrm{k}}}{0.511\\,\\mathrm{MeV}} \\]</p>
<p>\\( \\gamma \\) es el factor de Lorentz, \\( E \\) la energía total y \\( E_{\\mathrm{k}} \\) la energía cinética del electrón.</p>
<p class="eq">\\[ \\varepsilon_{\\mathrm{n}} \\le \\frac{\\gamma\\lambda}{4\\pi} \\]</p>
<p>Criterio aproximado: la emitancia normalizada \\( \\varepsilon_{\\mathrm{n}} \\) debe ser comparable o menor que la del haz de luz para que haya ganancia eficiente.</p>
<ul><li>FEL infrarrojos: 10–100 MeV.</li><li>FEL de rayos X duros: 6–17.5 GeV (LCLS, European XFEL).</li><li>Corriente pico: 1–5 kA; \\( \\varepsilon_{\\mathrm{n}} \\approx 0.3\\text{–}1\\,\\mathrm{mm\\cdot mrad} \\).</li></ul>
<p><b>Error común:</b> pensar que los electrones pasan entre niveles atómicos. Están libres; la longitud de onda la fijan su energía y el ondulador.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang y Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 ondulador:{div:`<p>El ondulador es una fila larga de imanes con polos alternados. Hace que los electrones zigzagueen al pasar.</p>
<p>Cada vez que un electrón cambia de dirección, emite luz. Es como un esquiador en eslalon que lanza destellos en cada curva.</p>
<p>Si los electrones van más rápido, la luz es de menor longitud de onda. Así se llega hasta los rayos X.</p>`,
 est:`<p>Arreglo periódico de imanes que impone un movimiento transversal sinusoidal. La interacción con la luz agrupa los electrones (microbunching) y produce emisión coherente.</p>
<p class="eq">\\[ \\lambda = \\frac{\\lambda_{\\mathrm{u}}\\,(1 + K^2/2)}{2\\gamma^2} \\]</p>
<p>\\( \\lambda_{\\mathrm{u}} \\) es el periodo del ondulador, \\( \\gamma \\) el factor de Lorentz y \\( K \\) el parámetro del ondulador.</p>
<p class="eq">\\[ K = \\frac{eB_0\\lambda_{\\mathrm{u}}}{2\\pi m_{\\mathrm{e}}c} \\approx 0.934 \\cdot B_0[\\mathrm{T}] \\cdot \\lambda_{\\mathrm{u}}[\\mathrm{cm}] \\]</p>
<p>\\( B_{0} \\) es el campo magnético máximo en el eje.</p>
<ul><li>\\( \\lambda_{\\mathrm{u}} \\): 1–10 cm; \\( K \\approx 1\\text{–}4 \\).</li><li>Longitud: unos metros (infrarrojo) a más de 100 m (rayos X).</li><li>Ejemplo: \\( \\gamma \\approx 2\\times10^{4} \\), \\( \\lambda_{\\mathrm{u}} = 3\\,\\mathrm{cm} \\), \\( K = 3 \\to \\lambda \\approx 0.2\\,\\mathrm{nm} \\).</li></ul>
<p><b>Error común:</b> olvidar el factor \\( 2\\gamma^2 \\). La contracción relativista y el efecto Doppler reducen el periodo de centímetros a nanómetros.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang y Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 dump:{div:`<p>El absorbedor del haz recibe a los electrones después de que produjeron la luz. Los frena de forma segura.</p>
<p>Es como la red al final de una pista de tiro: detiene lo que ya no sirve antes de que haga daño.</p>
<p>Los electrones llevan mucha energía. Al frenarse producen calor y radiación, así que el absorbedor va enterrado en concreto.</p>`,
 est:`<p>Bloque de material de bajo número atómico, enfriado, rodeado de blindaje. Absorbe la energía del haz de electrones y contiene la radiación secundaria.</p>
<p class="eq">\\[ P = E_{\\mathrm{haz}} \\cdot \\bar{I} \\]</p>
<p>Potencia depositada: energía por electrón (en eV, numéricamente V) por la corriente media \\( \\bar{I} \\).</p>
<p class="eq">\\[ X_0\\text{: longitud de radiación; } \\quad I(x) \\propto e^{-x/X_0} \\]</p>
<p>Los electrones de alta energía pierden energía por bremsstrahlung en distancias del orden de \\( X_{0} \\), generando cascadas.</p>
<ul><li>Materiales: grafito, aluminio, cobre; enfriamiento por agua.</li><li>\\( X_{0} \\): ≈ 19 cm en grafito, ≈ 1.4 cm en cobre.</li><li>Potencias: W a cientos de kW.</li></ul>
<p><b>Error común:</b> pensar que basta detener los electrones. Las cascadas producen rayos gamma y neutrones que exigen blindaje grueso.</p>`,
 refs:[['RP Photonics: Beam dumps','https://www.rp-photonics.com/beam_dumps.html'],['Particle Data Group, Review of Particle Physics: Passage of particles through matter','']]},

 ktp:{div:`<p>El cristal duplicador convierte luz infrarroja en luz de la mitad de longitud de onda. Así el infrarrojo de 1064 nm se vuelve verde de 532 nm.</p>
<p>Es como si dos fotones se fundieran en uno con el doble de energía. El color cambia sin perder el orden del haz.</p>
<p>Los punteros verdes llevan un cristal así, a menudo de KTP. Por eso pueden emitir algo de infrarrojo peligroso si les falta filtro.</p>`,
 est:`<p>Cristal no lineal no centrosimétrico. Genera segundo armónico (SHG) a través de la susceptibilidad de segundo orden \\( \\chi^{(2)} \\).</p>
<p class="eq">\\[ \\Delta k = k_{2\\omega} - 2k_{\\omega} = 0 \\;\\Leftrightarrow\\; n(2\\omega) = n(\\omega) \\]</p>
<p>Ajuste de fases: se logra con birrefringencia, eligiendo ángulo, polarización y temperatura.</p>
<p class="eq">\\[ \\eta_{\\mathrm{SHG}} \\propto d_{\\mathrm{ef}}^2\\,L^2\\,I_{\\omega} \\cdot \\operatorname{sinc}^2(\\Delta k L/2) \\qquad L_{\\mathrm{c}} = \\pi/\\Delta k \\]</p>
<p>Eficiencia en baja conversión: \\( d_{\\mathrm{ef}} \\) es el coeficiente no lineal efectivo, \\( L \\) la longitud, \\( I_{\\omega} \\) la intensidad fundamental y \\( L_{\\mathrm{c}} \\) la longitud de coherencia.</p>
<ul><li>KTP (KTiOPO₄), tipo II para 1064→532 nm: \\( d_{\\mathrm{ef}} \\approx 3\\,\\mathrm{pm/V} \\).</li><li>Longitud: 2–10 mm.</li><li>Otros: LBO, BBO, PPLN (cuasi-ajuste de fases).</li></ul>
<p><b>Error común:</b> creer que la conversión crece sin fin con \\( L \\). Si \\( \\Delta k \\neq 0 \\), la potencia oscila con periodo \\( 2L_{\\mathrm{c}} \\); y en pulsos cortos también limita la aceptancia espectral.</p>`,
 refs:[['RP Photonics: Frequency doubling','https://www.rp-photonics.com/frequency_doubling.html'],['RP Photonics: Phase matching','https://www.rp-photonics.com/phase_matching.html'],['Boyd, Nonlinear Optics (3.ª ed., 2008), cap. 2','']]},

 sesam:{div:`<p>El espejo absorbedor saturable es un espejo que al principio absorbe un poco de luz. Cuando la luz es muy intensa, deja de absorber y refleja más.</p>
<p>Es como una puerta que solo se abre con un empujón fuerte. Los destellos intensos pasan; la luz débil se queda.</p>
<p>Con él se logran pulsos de picosegundos o femtosegundos. Son tan cortos que la luz avanza menos de un milímetro durante uno.</p>`,
 est:`<p>Espejo semiconductor (SESAM): un espejo de Bragg con pozos cuánticos absorbentes. Su pérdida baja con la fluencia y favorece los picos intensos (amarre de modos pasivo).</p>
<p class="eq">\\[ \\alpha(I) = \\frac{\\alpha_0}{1 + I/I_{\\mathrm{sat}}} \\]</p>
<p>Absorción saturable para luz continua: \\( \\alpha_{0} \\) es la absorción no saturada e \\( I_{\\mathrm{sat}} \\) la intensidad de saturación.</p>
<p class="eq">\\[ E_{\\mathrm{p}}^2 \\gt E_{\\mathrm{sat,L}}\\,E_{\\mathrm{sat,A}}\\,\\Delta R \\]</p>
<p>Criterio contra el Q-switch con amarre de modos: \\( E_{\\mathrm{p}} \\) es la energía del pulso intracavidad, \\( E_{\\mathrm{sat,L}} \\) y \\( E_{\\mathrm{sat,A}} \\) las energías de saturación del medio y del absorbedor y \\( \\Delta R \\) la profundidad de modulación.</p>
<ul><li>Profundidad de modulación \\( \\Delta R \\): 0.1–10 %.</li><li>Fluencia de saturación: 10–100 µJ/cm².</li><li>Tiempo de recuperación: ps a decenas de ps.</li></ul>
<p><b>Error común:</b> creer que la duración del pulso es igual al tiempo de recuperación. En sólidos se obtienen pulsos más cortos gracias a la dispersión y a efectos de solitón.</p>`,
 refs:[['RP Photonics: Semiconductor saturable absorber mirrors','https://www.rp-photonics.com/semiconductor_saturable_absorber_mirrors.html'],['RP Photonics: Mode locking','https://www.rp-photonics.com/mode_locking.html'],['Keller, Nature 424, 831 (2003)','']]},

 chipmicro:{div:`<p>La microcavidad es un láser completo en un cristal de menos de un milímetro. Los espejos van pintados en sus dos caras.</p>
<p>Es tan corta que solo cabe un «tono» de luz. Como una cuerda de guitarra muy corta que da una nota limpia y aguda.</p>
<p>Estos láseres caben en la punta de un dedo. Se usan en punteros verdes, medición de distancias y LIDAR.</p>`,
 est:`<p>Láser de microchip: medio activo muy delgado con recubrimientos directos, a menudo unido a un absorbedor saturable o a un cristal duplicador.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{FSR}} = \\frac{c}{2nL} \\]</p>
<p>Con \\( L \\) muy pequeña, la separación entre modos supera el ancho de ganancia y oscila un solo modo longitudinal.</p>
<p class="eq">\\[ \\tau_{\\mathrm{c}} = \\frac{2nL}{c\\delta} \\]</p>
<p>El tiempo de vida del fotón es muy corto. Con Q-switch pasivo da pulsos de sub-ns.</p>
<ul><li>Nd:YVO₄: \\( L \\approx 0.2\\text{–}1\\,\\mathrm{mm} \\); \\( n \\approx 2.17 \\).</li><li>\\( L = 0.5\\,\\mathrm{mm} \\), \\( n = 2.17 \\): \\( \\Delta \\nu_{\\mathrm{FSR}} \\approx 140\\,\\mathrm{GHz} \\).</li><li>Nd:YAG + Cr⁴⁺:YAG: pulsos de 0.3–2 ns.</li></ul>
<p><b>Error común:</b> pensar que «pequeño» implica poca potencia pico. Los pulsos sub-ns de µJ alcanzan kW de potencia pico.</p>`,
 refs:[['RP Photonics: Microchip lasers','https://www.rp-photonics.com/microchip_lasers.html']]},

 objetivo:{div:`<p>El objetivo de microscopio es un juego de lentes que concentra el haz en un punto diminuto.</p>
<p>Es la misma pieza que usan los microscopios del laboratorio escolar, pero aquí se usa al revés: para enfocar luz en lugar de para ver.</p>
<p>Con él se mete luz láser en una fibra de pocos micrómetros o se corta material con precisión de micras.</p>`,
 est:`<p>Sistema de lentes corregido de aberraciones, con gran apertura numérica. Enfoca el haz cerca del límite de difracción.</p>
<p class="eq">\\[ \\mathrm{NA} = n\\sin\\theta \\]</p>
<p>\\( n \\) es el índice del medio entre lente y muestra y \\( \\theta \\) el semiángulo del cono de luz.</p>
<p class="eq">\\[ d = \\frac{1.22\\,\\lambda}{\\mathrm{NA}} \\qquad w_0 \\approx \\frac{\\lambda}{\\pi\\,\\mathrm{NA}} \\]</p>
<p>\\( d \\) es el diámetro hasta el primer cero del disco de Airy (pupila llena). \\( w_{0} \\) es la cintura de un haz gaussiano en aproximación paraxial.</p>
<p class="eq">\\[ M = \\frac{f_{\\mathrm{tubo}}}{f_{\\mathrm{obj}}} \\]</p>
<p>La magnificación nominal depende de la focal del tubo del fabricante (por ejemplo, 180 o 200 mm).</p>
<ul><li>10×: \\( \\mathrm{NA} \\approx 0.25 \\); 40×: \\( \\mathrm{NA} \\approx 0.65 \\); 100× de inmersión: \\( \\mathrm{NA} \\approx 1.25\\text{–}1.4 \\).</li><li>Distancia de trabajo: de 0.1 mm a más de 10 mm.</li><li>Fibra monomodo a 633 nm: diámetro de modo ≈ 4 µm.</li></ul>
<p><b>Error común:</b> elegir el objetivo por la magnificación. Para acoplar a fibra importa igualar el tamaño del foco y la NA de la fibra.</p>`,
 refs:[['RP Photonics: Microscope objectives','https://www.rp-photonics.com/microscope_objectives.html']]}
};
