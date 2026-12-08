/* Fiches des pièces en français : div = grand public, est = étudiant. HTML simple ; équations avec <sub>, <sup> et caractères Unicode (sans LaTeX, pour fonctionner sans internet). */
(window.TEXTOS=window.TEXTOS||{}).fr.piezasInfo={
 hr:{div:`<p>Le miroir de fond ferme une extrémité du laser. Il renvoie presque toute la lumière vers le milieu actif pour qu’elle continue de croître.</p>
<p>C’est comme le mur d’un court de squash : la balle revient encore et encore, et reçoit un nouveau coup à chaque trajet.</p>
<p>Ce n’est pas un miroir de salle de bains. Il est fait de dizaines de couches très fines de verre et d’oxydes. Il peut réfléchir plus de 99.9 % de la lumière d’une seule couleur.</p>`,
 est:`<p>Miroir diélectrique à haute réflectivité (HR) qui définit une extrémité du résonateur. C’est en général un empilement de couches quart d’onde d’indices fort et faible alternés.</p>
<p class="eq">δ = −ln(R<sub>1</sub>R<sub>2</sub>) + δ<sub>int</sub></p>
<p>δ est la perte logarithmique par aller-retour ; R<sub>1</sub> et R<sub>2</sub> sont les réflectivités des miroirs ; δ<sub>int</sub> regroupe les pertes internes (diffusion, absorption).</p>
<p class="eq">M = [[1, 0], [−2/R<sub>c</sub>, 1]] &nbsp;&nbsp; g = 1 − L/R<sub>c</sub></p>
<p>Un miroir de rayon R<sub>c</sub> se comporte comme une lentille de focale f = R<sub>c</sub>/2. Le paramètre g intervient dans la condition de stabilité 0 ≤ g<sub>1</sub>g<sub>2</sub> ≤ 1, avec L la longueur de la cavité.</p>
<ul><li>Réflectivité : 99.5 % à plus de 99.9 %.</li><li>Empilement typique : 15 à 40 couches (SiO₂/Ta₂O₅ ou SiO₂/TiO₂).</li><li>Rayons de courbure : plan à quelques mètres.</li><li>En pompage longitudinal, il est souvent dichroïque : il réfléchit le laser et transmet la pompe.</li></ul>
<p><b>Erreur courante :</b> croire qu’un miroir « 100 % » est possible ou qu’un miroir métallique suffit. Un miroir d’argent (environ 97 %) ajoute environ 30 fois plus de pertes qu’un miroir diélectrique à 99.9 %.</p>`,
 refs:[['RP Photonics: Laser mirrors','https://www.rp-photonics.com/laser_mirrors.html'],['RP Photonics: Dielectric mirrors','https://www.rp-photonics.com/dielectric_mirrors.html'],['Siegman, Lasers (1986), chap. 19','']]},

 oc:{div:`<p>Le coupleur de sortie est le miroir par lequel le faisceau sort. Il réfléchit la plus grande partie de la lumière et en laisse échapper une petite fraction.</p>
<p>C’est comme la vanne d’un barrage : si on l’ouvre peu, l’eau s’accumule ; si on l’ouvre trop, la retenue ne se remplit jamais.</p>
<p>Dans un pointeur ou un laser à cristal, il laisse passer en général entre 1 % et 10 % de la lumière. Dans un laser à excimère, il peut en laisser sortir jusqu’à 90 %, car son gain est énorme.</p>`,
 est:`<p>Miroir partiellement transparent qui extrait la puissance utile du résonateur. Sa transmission T = 1 − R fixe la perte utile par aller-retour.</p>
<p class="eq">P<sub>sal</sub> = T · P<sub>int</sub></p>
<p>P<sub>int</sub> est la puissance qui circule dans la cavité et qui arrive sur le coupleur.</p>
<p class="eq">2g<sub>0</sub>ℓ = −ln(R<sub>1</sub>R<sub>2</sub>) + δ<sub>int</sub> &nbsp;(seuil)</p>
<p>g<sub>0</sub> est le gain petit signal par unité de longueur et ℓ la longueur du milieu. Il existe une transmission optimale : avec un T petit, on gaspille de la puissance en pertes internes ; avec un T grand, on n’atteint pas le seuil.</p>
<ul><li>He-Ne : T ≈ 1 %.</li><li>Nd:YAG continu : T ≈ 5 % à 20 %.</li><li>CO₂ : T ≈ 10 % à 50 %.</li><li>Excimères : R ≈ 10 % à 30 %.</li></ul>
<p><b>Erreur courante :</b> penser qu’une transmission plus grande donne toujours plus de puissance. La courbe P<sub>sal</sub>(T) présente un maximum qui dépend du gain et des pertes internes.</p>`,
 refs:[['RP Photonics: Output couplers','https://www.rp-photonics.com/output_couplers.html'],['Siegman, Lasers (1986), chap. 12','']]},

 medio:{div:`<p>Le milieu actif est le cœur du laser. Ce peut être un cristal, un gaz ou un liquide avec un colorant. C’est là que la lumière se multiplie.</p>
<p>Imaginez une rangée de dominos debout. La pompe les redresse et un photon qui passe les fait tous tomber dans la même direction.</p>
<p>Chaque nouveau photon est une copie exacte de celui qui l’a provoqué : même couleur, même direction, même rythme. C’est pourquoi le faisceau est si ordonné.</p>
<p>Le cristal le plus célèbre est le Nd:YAG, qui émet dans l’infrarouge à 1064 nm. On l’utilise en chirurgie, en soudage et pour marquer les métaux.</p>`,
 est:`<p>Matériau doté d’une transition optique où le pompage crée une inversion de population. L’émission stimulée amplifie la lumière qui le traverse.</p>
<p class="eq">g = σ(N<sub>2</sub> − N<sub>1</sub>) ≈ σN<sub>2</sub> &nbsp;(système à quatre niveaux)</p>
<p>σ est la section efficace d’émission stimulée (cm²) et N<sub>2</sub>, N<sub>1</sub> sont les densités de population supérieure et inférieure (cm⁻³).</p>
<p class="eq">I<sub>sat</sub> = hν / (στ) &nbsp;&nbsp; g = g<sub>0</sub> / (1 + I/I<sub>sat</sub>)</p>
<p>τ est la durée de vie du niveau supérieur. Le gain sature lorsque l’intensité approche I<sub>sat</sub>.</p>
<ul><li>Nd:YAG : σ ≈ 2.8×10⁻¹⁹ cm², τ ≈ 230 µs, λ = 1064 nm.</li><li>Ti:saphir : σ ≈ 3×10⁻¹⁹ cm², τ ≈ 3.2 µs, accordable de 650 à 1100 nm.</li><li>He-Ne : λ = 632.8 nm, gain de quelques % seulement par passage.</li><li>Rhodamine 6G : σ ≈ 2×10⁻¹⁶ cm², τ ≈ 4 ns.</li></ul>
<p><b>Erreur courante :</b> croire qu’il faut toujours plus de la moitié des atomes excités. Dans un système à quatre niveaux, N<sub>2</sub> &gt; N<sub>1</sub> suffit, et N<sub>1</sub> est presque vide.</p>`,
 refs:[['RP Photonics: Laser gain media','https://www.rp-photonics.com/laser_gain_media.html'],['RP Photonics: Effective transition cross sections','https://www.rp-photonics.com/effective_transition_cross_sections.html'],['Svelto, Principles of Lasers (5e éd., 2010), chap. 2','']]},

 soporte:{div:`<p>Le support en cuivre maintient le cristal et lui retire la chaleur. Aucun laser ne transforme toute l’énergie en lumière ; le reste devient de la chaleur.</p>
<p>Il fonctionne comme une poêle qui répartit la flamme, mais à l’envers : il éloigne la chaleur du cristal vers l’eau ou l’air.</p>
<p>Le cuivre conduit la chaleur environ 30 fois mieux qu’un cristal de YAG. Entre les deux, on place une feuille d’indium pour que le contact soit parfait.</p>`,
 est:`<p>Monture conductrice qui évacue la chaleur générée dans le milieu actif. Elle limite le gradient de température responsable de la lentille thermique et des contraintes.</p>
<p class="eq">η<sub>calor</sub> ≈ 1 − λ<sub>b</sub>/λ<sub>l</sub> &nbsp;(défaut quantique)</p>
<p>λ<sub>b</sub> est la longueur d’onde de pompe et λ<sub>l</sub> celle du laser. C’est la fraction minimale de la puissance absorbée qui se transforme en chaleur.</p>
<p class="eq">ΔT = P<sub>c</sub> / (4πKℓ) &nbsp;&nbsp; f<sub>t</sub> ≈ πKw<sup>2</sup> / (P<sub>c</sub> · dn/dT)</p>
<p>ΔT est l’écart centre-bord d’un barreau chauffé uniformément ; P<sub>c</sub> la puissance thermique ; K la conductivité thermique ; ℓ la longueur ; w le rayon pompé ; f<sub>t</sub> la focale thermique approximative.</p>
<ul><li>Cuivre : K ≈ 400 W/(m·K).</li><li>YAG : K ≈ 10–14 W/(m·K) ; dn/dT ≈ 7–9×10⁻⁶ K⁻¹.</li><li>Défaut quantique : Nd:YAG (808→1064 nm) ≈ 24 % ; Yb:YAG (940→1030 nm) ≈ 9 %.</li></ul>
<p><b>Erreur courante :</b> penser que refroidir davantage supprime la lentille thermique. La lentille vient du gradient interne de température, pas de la température moyenne.</p>`,
 refs:[['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html'],['Koechner, Solid-State Laser Engineering (6e éd., 2006), chap. 7','']]},

 tubo:{div:`<p>Le tube à gaz est un tube de verre scellé rempli d’un mélange de gaz à basse pression. C’est là que vit le milieu actif des lasers à gaz.</p>
<p>C’est un cousin des tubes au néon des enseignes : l’électricité fait briller le gaz. La différence, c’est qu’ici il y a aussi des miroirs.</p>
<p>Un laser He-Ne contient environ dix parts d’hélium pour une de néon. Son capillaire mesure un ou deux millimètres de diamètre.</p>`,
 est:`<p>Enceinte qui confine le gaz actif et la décharge. Dans le He-Ne, le capillaire définit l’ouverture qui limite les modes transverses.</p>
<p class="eq">Δν<sub>D</sub> = (2ν<sub>0</sub>/c) √(2k<sub>B</sub>T ln 2 / m)</p>
<p>Largeur Doppler (FWHM), avec ν<sub>0</sub> la fréquence centrale, T la température du gaz et m la masse de l’atome émetteur.</p>
<p class="eq">Δν<sub>FSR</sub> = c / (2L) &nbsp;&nbsp; N<sub>F</sub> = a<sup>2</sup> / (λL)</p>
<p>L est la longueur optique de la cavité, a le rayon du capillaire et N<sub>F</sub> le nombre de Fresnel, qui mesure les pertes par diffraction.</p>
<ul><li>He-Ne : Δν<sub>D</sub> ≈ 1.5 GHz ; pression totale ≈ 1–5 mbar.</li><li>Tube He-Ne de 30 cm : Δν<sub>FSR</sub> ≈ 500 MHz.</li><li>CO₂ scellé : pression ≈ 10–100 mbar avec CO₂, N₂ et He.</li></ul>
<p><b>Erreur courante :</b> croire que si le tube brille, le laser fonctionne. La décharge émet de la lumière spontanée dans toutes les directions même si les miroirs sont désalignés.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['RP Photonics: Helium–neon lasers','https://www.rp-photonics.com/helium_neon_lasers.html']]},

 elec:{div:`<p>Les électrodes font passer le courant électrique dans le gaz. Cela forme une décharge, comme un petit éclair contrôlé.</p>
<p>Les électrons de la décharge heurtent les atomes et élèvent leur énergie. C’est comme secouer une boîte de billes pour qu’elles sautent.</p>
<p>Un He-Ne a besoin de milliers de volts pour s’allumer, mais il fonctionne ensuite avec seulement environ 5 milliampères.</p>`,
 est:`<p>Cathode et anode qui entretiennent la décharge électrique. Les électrons excitent le gaz par collision : e⁻ + A → e⁻ + A*.</p>
<p class="eq">V<sub>r</sub> = B p d / [ln(A p d) − ln ln(1 + 1/γ)]</p>
<p>Loi de Paschen : V<sub>r</sub> est la tension de claquage, p la pression, d la distance entre électrodes, A et B des constantes du gaz et γ le coefficient d’émission secondaire de la cathode.</p>
<p class="eq">V<sub>fuente</sub> = V<sub>desc</sub>(I) + I R<sub>b</sub></p>
<p>La décharge présente une résistance différentielle négative. Une résistance de ballast R<sub>b</sub> en série la stabilise.</p>
<ul><li>He-Ne : amorçage 7–10 kV ; fonctionnement 1–2 kV, 4–7 mA.</li><li>CO₂ scellé de 1 m : 10–30 kV, des dizaines de mA.</li><li>Cathode froide en aluminium de grande surface dans le He-Ne.</li></ul>
<p><b>Erreur courante :</b> brancher la décharge sans ballast. Le courant croît sans contrôle et détruit le tube ou l’alimentation.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['Svelto, Principles of Lasers (5e éd., 2010), chap. 6','']]},

 bomba:{div:`<p>La source de pompage fournit l’énergie que le laser convertit en lumière. Ce peut être une diode laser, une lampe ou une décharge électrique.</p>
<p>C’est comme la pompe qui monte l’eau jusqu’au château d’eau. Sans elle, le réservoir reste vide et rien ne sort du robinet.</p>
<p>Aujourd’hui, le plus courant est de pomper avec des diodes laser de 808 nm ou 976 nm. Elles convertissent en lumière plus de la moitié de l’électricité qu’elles reçoivent.</p>`,
 est:`<p>Source qui excite le milieu actif et crée l’inversion de population. Son spectre doit coïncider avec une bande d’absorption du milieu.</p>
<p class="eq">P<sub>sal</sub> = η<sub>s</sub> (P<sub>b</sub> − P<sub>umb</sub>)</p>
<p>η<sub>s</sub> est le rendement différentiel, P<sub>b</sub> la puissance de pompe et P<sub>umb</sub> la puissance de seuil.</p>
<p class="eq">η<sub>s</sub> = η<sub>abs</sub> · η<sub>q</sub> · η<sub>sal</sub> · η<sub>sol</sub>, &nbsp; η<sub>q</sub> = λ<sub>b</sub>/λ<sub>l</sub></p>
<p>Facteurs : absorption de la pompe, rendement quantique, fraction de la perte qui est utile (T/δ) et recouvrement entre la pompe et le mode laser.</p>
<ul><li>Nd : 808 nm ; Yb : 915–940 ou 976 nm ; Er : 980 ou 1480 nm.</li><li>Rendement électrique des diodes : 50–70 %.</li><li>La longueur d’onde de la diode se décale de ≈ 0.3 nm/K.</li></ul>
<p><b>Erreur courante :</b> supposer que n’importe quelle lumière intense pompe. Si la pompe tombe hors de la bande d’absorption, elle traverse le milieu sans effet.</p>`,
 refs:[['RP Photonics: Diode-pumped lasers','https://www.rp-photonics.com/diode_pumped_lasers.html'],['RP Photonics: Pump absorption','https://www.rp-photonics.com/pump_absorption.html']]},

 lente:{div:`<p>La lentille de focalisation concentre la lumière de pompe en un petit point du cristal. On excite ainsi juste la zone que le faisceau traverse.</p>
<p>C’est comme utiliser une loupe au soleil : la même lumière, concentrée, a bien plus d’effet.</p>
<p>Le point de pompage mesure en général quelques dixièmes de millimètre. S’il est trop grand, on gaspille de l’énergie.</p>`,
 est:`<p>Optique qui transforme le faisceau de pompe pour qu’il se recouvre avec le mode du résonateur dans le milieu (adaptation de mode).</p>
<p class="eq">1/f = 1/s + 1/s′</p>
<p>Lentille mince : f est la focale, s la distance à l’objet et s′ à l’image.</p>
<p class="eq">w<sub>0</sub> ≈ M<sup>2</sup>λf / (πw<sub>ent</sub>) &nbsp;&nbsp; z<sub>R</sub> = πw<sub>0</sub><sup>2</sup> / (M<sup>2</sup>λ)</p>
<p>w<sub>0</sub> est le rayon au foyer, w<sub>ent</sub> le rayon sur la lentille, M<sup>2</sup> la qualité du faisceau de pompe et z<sub>R</sub> la longueur de Rayleigh.</p>
<ul><li>Rayon de pompe : 50–300 µm.</li><li>Diodes fibrées : cœur 100–400 µm, NA ≈ 0.15–0.22.</li><li>Il convient d’avoir w<sub>bomba</sub> ≲ w<sub>láser</sub> dans le milieu.</li></ul>
<p><b>Erreur courante :</b> croire qu’un foyer plus petit est toujours meilleur. Avec un M<sup>2</sup> élevé, la pompe diverge vite et le recouvrement se perd le long du cristal.</p>`,
 refs:[['RP Photonics: Mode matching','https://www.rp-photonics.com/mode_matching.html'],['RP Photonics: Focal length','https://www.rp-photonics.com/focal_length.html']]},

 lamp:{div:`<p>Les lampes flash sont des tubes de quartz remplis de xénon ou de krypton. Une forte décharge les fait briller un instant d’une lumière blanche très intense.</p>
<p>Ce sont des cousines du flash d’un appareil photo, mais bien plus puissantes.</p>
<p>Ce fut la façon classique de pomper les lasers à rubis et à Nd:YAG. Le premier laser, en 1960, utilisait une lampe en spirale.</p>`,
 est:`<p>Lampes à arc en gaz noble qui émettent un spectre large. Seule une petite partie tombe dans les bandes d’absorption du milieu.</p>
<p class="eq">V = K<sub>0</sub> √I</p>
<p>Relation tension-courant de l’arc en régime de fort courant. K<sub>0</sub> (Ω·A<sup>1/2</sup>) dépend de la longueur, du diamètre et de la pression.</p>
<p class="eq">E<sub>x</sub> ≈ 1.2×10⁴ · ℓ · d · √t<sub>p</sub> &nbsp;&nbsp; durée de vie ∝ (E/E<sub>x</sub>)<sup>−8.5</sup></p>
<p>E<sub>x</sub> est l’énergie d’explosion (J), avec ℓ et d en cm et t<sub>p</sub> la durée d’impulsion en s. La durée de vie chute très vite lorsqu’on s’approche de E<sub>x</sub>.</p>
<ul><li>Gaz : Xe (impulsions) ou Kr (meilleur accord avec le Nd en continu).</li><li>Impulsions : 0.1–10 ms ; énergies de J à kJ.</li><li>Rendement total du laser : 1–3 %.</li></ul>
<p><b>Erreur courante :</b> comparer le rendement de la lampe à celui du laser. La lampe convertit bien l’électricité en lumière, mais la majeure partie de cette lumière n’est pas absorbée.</p>`,
 refs:[['RP Photonics: Flash lamps','https://www.rp-photonics.com/flash_lamps.html'],['RP Photonics: Lamp-pumped lasers','https://www.rp-photonics.com/lamp_pumped_lasers.html'],['Koechner, Solid-State Laser Engineering (6e éd., 2006), chap. 6','']]},

 refl:{div:`<p>Le réflecteur de la cavité de pompage entoure la lampe et le cristal. Il rassemble toute la lumière de la lampe sur le cristal.</p>
<p>Il fonctionne comme le réflecteur métallique d’une lampe de poche : sans lui, la lumière s’échapperait dans tous les sens.</p>
<p>Beaucoup ont la forme d’un cylindre elliptique plaqué or. La lampe se place à un foyer de l’ellipse et le cristal à l’autre.</p>`,
 est:`<p>Cavité qui transfère le rayonnement de la lampe vers le barreau actif. Elle peut être spéculaire (or, argent) ou diffuse (céramique, BaSO₄).</p>
<p class="eq">x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> = 1, &nbsp; c = √(a<sup>2</sup> − b<sup>2</sup>)</p>
<p>Dans une ellipse, tout rayon issu d’un foyer (±c, 0) arrive à l’autre après une réflexion. a et b sont les demi-axes.</p>
<p class="eq">η<sub>t</sub> = P<sub>barra</sub> / P<sub>lámpara</sub></p>
<p>Rendement de transfert : fraction de la lumière émise qui arrive au barreau.</p>
<ul><li>Or : R &gt; 95 % dans le proche infrarouge.</li><li>η<sub>t</sub> typique : 40–80 %.</li><li>Les cavités diffuses donnent un pompage plus uniforme.</li></ul>
<p><b>Erreur courante :</b> croire que l’ellipse focalise en un point. La lampe et le barreau ont une taille finie, donc l’image est floue et certains rayons n’arrivent pas.</p>`,
 refs:[['RP Photonics: Pump chambers','https://www.rp-photonics.com/pump_chambers.html'],['Koechner, Solid-State Laser Engineering (6e éd., 2006), chap. 6','']]},

 qsw:{div:`<p>Le Q-switch est un obturateur très rapide placé dans la cavité. Il bloque d’abord la lumière pendant que le milieu accumule de l’énergie. Puis il s’ouvre d’un coup.</p>
<p>C’est comme un barrage qui se remplit puis s’ouvre entièrement : une énorme vague sort en un instant.</p>
<p>On obtient ainsi des impulsions de quelques nanosecondes avec des puissances de mégawatts. On les utilise pour effacer des tatouages et marquer des métaux.</p>`,
 est:`<p>Modulateur de pertes (acousto-optique, électro-optique ou absorbant saturable) qui maintient la cavité sous le seuil pendant que l’inversion croît.</p>
<p class="eq">E ≈ (N<sub>i</sub> − N<sub>f</sub>) hν V</p>
<p>N<sub>i</sub> et N<sub>f</sub> sont les inversions initiale et finale, hν l’énergie du photon et V le volume du mode.</p>
<p class="eq">N<sub>umb</sub> ln(N<sub>i</sub>/N<sub>f</sub>) = N<sub>i</sub> − N<sub>f</sub></p>
<p>N<sub>umb</sub> est l’inversion de seuil. Cette relation fixe la fraction extraite selon r = N<sub>i</sub>/N<sub>umb</sub>.</p>
<p class="eq">τ<sub>c</sub> = 2L / (cδ) &nbsp;&nbsp; P<sub>pico</sub> ≈ E / τ<sub>p</sub></p>
<p>τ<sub>c</sub> est la durée de vie du photon ; la durée d’impulsion τ<sub>p</sub> vaut quelques τ<sub>c</sub>.</p>
<ul><li>Impulsions : 1–100 ns ; énergies de µJ à J.</li><li>Cellule de Pockels en KD*P : tension quart d’onde ≈ 3–4 kV.</li><li>Passif : Cr⁴⁺:YAG pour 1064 nm.</li></ul>
<p><b>Erreur courante :</b> appliquer un Q-switch à des milieux à courte durée de vie (He-Ne, colorants). Leur niveau supérieur se vide en quelques ns et ne stocke pas d’énergie.</p>`,
 refs:[['RP Photonics: Q-switching','https://www.rp-photonics.com/q_switching.html'],['RP Photonics: Q-switches','https://www.rp-photonics.com/q_switches.html'],['Siegman, Lasers (1986), chap. 26','']]},

 med:{div:`<p>Le puissancemètre indique quelle énergie par seconde transporte le faisceau. Elle se mesure en watts ou en milliwatts.</p>
<p>Beaucoup fonctionnent comme un thermomètre : le faisceau chauffe une plaque noire et l’appareil mesure de combien elle s’échauffe.</p>
<p>Un pointeur rouge émet moins de 5 mW. Un laser de découpe industriel peut atteindre 10 kW ou plus.</p>`,
 est:`<p>Détecteur étalonné de puissance moyenne. Les détecteurs thermiques (thermopile) absorbent le faisceau ; ceux à photodiode convertissent les photons en courant.</p>
<p class="eq">ℛ = ηqλ / (hc) &nbsp;(A/W)</p>
<p>Réponse d’une photodiode : η est le rendement quantique, q la charge de l’électron, λ la longueur d’onde.</p>
<p class="eq">P<sub>media</sub> = E<sub>p</sub> f<sub>rep</sub> &nbsp;&nbsp; P<sub>pico</sub> ≈ E<sub>p</sub> / τ<sub>p</sub></p>
<p>E<sub>p</sub> est l’énergie par impulsion, f<sub>rep</sub> la cadence de répétition et τ<sub>p</sub> la durée.</p>
<ul><li>Photodiode Si : ℛ ≈ 0.5 A/W à 800 nm ; plage de nW à mW.</li><li>Thermopile : mW à kW ; réponse en secondes.</li><li>Détecteurs pyroélectriques pour l’énergie par impulsion.</li></ul>
<p><b>Erreur courante :</b> confondre puissance moyenne et puissance crête. Un laser de 1 W de moyenne avec des impulsions de 10 ns à 10 kHz a 10 kW de crête, ce qui peut endommager le capteur.</p>`,
 refs:[['RP Photonics: Optical power meters','https://www.rp-photonics.com/optical_power_meters.html'],['RP Photonics: Thermal detectors','https://www.rp-photonics.com/thermal_detectors.html']]},

 perilla:{div:`<p>Les montures tiennent les miroirs et possèdent des vis fines pour les incliner. Elles servent à aligner la cavité.</p>
<p>Aligner un laser, c’est faire en sorte que deux miroirs face à face se voient exactement de face. Une erreur de l’épaisseur d’un cheveu suffit à l’éteindre.</p>
<p>Un quart de tour de vis peut incliner le miroir de quelques millièmes de degré seulement. Cette précision est nécessaire.</p>`,
 est:`<p>Montures cinématiques : trois points d’appui et deux vis à pas fin contrôlent l’inclinaison sur deux axes sans jeu mécanique.</p>
<p class="eq">Δθ = p · n / d</p>
<p>p est le pas de la vis, n le nombre de tours et d le bras de levier entre le pivot et la vis.</p>
<p class="eq">Δθ<sub>haz</sub> = 2Δθ<sub>espejo</sub></p>
<p>Un miroir incliné d’un angle dévie le faisceau réfléchi du double. Dans la cavité, l’inclinaison déplace et fait tourner l’axe optique.</p>
<ul><li>Pas typique : 0.25–0.5 mm (80–100 tours par pouce pour des vis fines).</li><li>Avec p = 0.25 mm et d = 25 mm : 10 mrad par tour.</li><li>Tolérance d’un résonateur stable : de quelques dizaines à quelques centaines de µrad.</li></ul>
<p><b>Erreur courante :</b> tourner les vis au hasard. Il faut d’abord aligner avec un faisceau guide, puis « marcher le faisceau » avec deux miroirs de façon systématique.</p>`,
 refs:[['RP Photonics: Laser resonators','https://www.rp-photonics.com/laser_resonators.html'],['Siegman, Lasers (1986), chap. 19','']]},

 fibra:{div:`<p>La fibre dopée est un fil de verre, plus fin qu’un cheveu, avec des atomes d’ytterbium ou d’erbium en son centre. C’est là que la lumière est amplifiée.</p>
<p>C’est comme un très long tuyau de lumière : la lumière y voyage sur des mètres et prend de la force tout au long du chemin.</p>
<p>Les lasers à fibre d’ytterbium découpent l’acier dans les usines. Certains dépassent 10 kW avec un seul mode.</p>`,
 est:`<p>Fibre dont le cœur est dopé aux terres rares. À double gaine, la pompe multimode voyage dans la gaine interne et est absorbée en traversant le cœur.</p>
<p class="eq">NA = √(n<sub>1</sub><sup>2</sup> − n<sub>2</sub><sup>2</sup>) &nbsp;&nbsp; V = (2πa/λ) · NA</p>
<p>n<sub>1</sub> et n<sub>2</sub> sont les indices du cœur et de la gaine, a le rayon du cœur. Elle est monomode si V &lt; 2.405.</p>
<p class="eq">α<sub>rev</sub> ≈ α<sub>núcleo</sub> · (A<sub>núcleo</sub> / A<sub>rev</sub>)</p>
<p>L’absorption de la pompe par la gaine évolue comme le rapport des aires.</p>
<ul><li>Yb : émet à 1030–1100 nm ; Er : 1530–1610 nm ; Tm : ≈ 2 µm.</li><li>Cœur : 5–30 µm ; gaine interne : 125–400 µm.</li><li>Longueur : 1–30 m.</li></ul>
<p><b>Erreur courante :</b> confondre la NA du cœur avec celle de la gaine interne. La pompe utilise la seconde, qui est bien plus grande (≈ 0.46).</p>`,
 refs:[['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html'],['RP Photonics: Double-clad fibers','https://www.rp-photonics.com/double_clad_fibers.html'],['RP Photonics: Rare-earth-doped fibers','https://www.rp-photonics.com/rare_earth_doped_fibers.html']]},

 fbg1:{div:`<p>Le réseau de Bragg arrière est un miroir gravé dans la fibre elle-même. Il réfléchit presque toute la lumière d’une seule couleur.</p>
<p>Imaginez un escalier avec des milliers de marches très fines. Chacune réfléchit un tout petit peu, et ensemble elles réfléchissent presque tout.</p>
<p>Les traits sont espacés d’un demi-micromètre. On les grave à la lumière ultraviolette à travers un masque.</p>`,
 est:`<p>Modulation périodique de l’indice dans le cœur. Il réfléchit une bande étroite autour de la longueur d’onde de Bragg et joue le rôle du miroir HR du laser à fibre.</p>
<p class="eq">λ<sub>B</sub> = 2n<sub>ef</sub>Λ</p>
<p>n<sub>ef</sub> est l’indice effectif du mode et Λ la période du réseau.</p>
<p class="eq">R<sub>máx</sub> = tanh<sup>2</sup>(κL) &nbsp;&nbsp; κ = πΔn η / λ</p>
<p>κ est le coefficient de couplage, L la longueur du réseau, Δn l’amplitude de la modulation et η la fraction de puissance dans le cœur.</p>
<ul><li>Réflectivité arrière : &gt; 99 % ; largeur : 0.5–3 nm.</li><li>Λ ≈ 0.36 µm pour λ<sub>B</sub> = 1064 nm.</li><li>Sensibilité : ≈ 10 pm/K et ≈ 1.2 pm/µε près de 1550 nm.</li></ul>
<p><b>Erreur courante :</b> penser que le réseau réfléchit la pompe. La pompe est loin de λ<sub>B</sub> et passe sans le voir.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['Kashyap, Fiber Bragg Gratings (2e éd., 2009)','']]},

 fbg2:{div:`<p>Le réseau de Bragg de sortie est un autre miroir dans la fibre. Celui-ci ne réfléchit qu’une partie de la lumière et laisse sortir le reste.</p>
<p>Il joue le rôle du coupleur de sortie, mais sans pièces séparées. Tout reste dans le verre et ne se désaligne pas.</p>
<p>Il réfléchit en général entre 5 % et 20 %. La fibre a tant de gain que cela suffit.</p>`,
 est:`<p>Réseau de Bragg à faible réflectivité qui ferme la cavité et extrait la puissance. Sa bande doit tomber à l’intérieur de celle du réseau arrière.</p>
<p class="eq">λ<sub>B</sub> = 2n<sub>ef</sub>Λ &nbsp;&nbsp; R = tanh<sup>2</sup>(κL)</p>
<p>On utilise un κL petit pour obtenir un R faible.</p>
<p class="eq">Δλ ≈ λ<sub>B</sub><sup>2</sup> / (π n<sub>ef</sub> L) · √((κL)<sup>2</sup> + π<sup>2</sup>)</p>
<p>Largeur de bande entre zéros d’un réseau uniforme. Un réseau plus long donne une bande plus étroite.</p>
<ul><li>R : 5–20 % (forte puissance) ou jusqu’à 50 %.</li><li>Largeur : 0.05–1 nm, plus étroite que le réseau arrière.</li><li>Un désaccord thermique entre les réseaux réduit le recouvrement et la puissance.</li></ul>
<p><b>Erreur courante :</b> croire que les deux réseaux doivent être identiques. Celui de sortie est en général plus étroit afin de fixer le spectre du laser.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 carrete:{div:`<p>La bobine enroule les mètres de fibre dopée dans un petit espace. Ainsi, un laser à fibre tient dans une boîte.</p>
<p>C’est comme enrouler un tuyau d’arrosage : il tient dans un coin, mais si on le plie trop, l’eau ne passe plus.</p>
<p>Les fibres de forte puissance sont enroulées avec des rayons d’environ 5 à 15 cm. Les courber avec soin filtre même la lumière indésirable.</p>`,
 est:`<p>Support qui fixe la courbure de la fibre. La courbure introduit des pertes qui dépendent du mode et sert de filtre modal.</p>
<p class="eq">α<sub>curv</sub> ∝ exp(−C · R<sub>c</sub>)</p>
<p>La perte par courbure croît exponentiellement quand le rayon R<sub>c</sub> diminue ; C dépend du mode et du guide. Les modes d’ordre élevé souffrent en premier.</p>
<p class="eq">q<sub>calor</sub> = P<sub>abs</sub> (1 − λ<sub>b</sub>/λ<sub>l</sub>) / ℓ</p>
<p>Chaleur par unité de longueur. La bobine évacue aussi cette chaleur hors de la fibre.</p>
<ul><li>Rayon d’enroulement : 5–15 cm (fibres à grande aire modale).</li><li>Les fibres de 125 µm tolèrent des rayons de quelques cm.</li><li>Chaleur : des dizaines de W/m dans les lasers de kW.</li></ul>
<p><b>Erreur courante :</b> enrouler « le plus serré possible ». Sous le rayon critique, on perd aussi le mode fondamental et la fibre peut casser.</p>`,
 refs:[['RP Photonics: Fibers','https://www.rp-photonics.com/fibers.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 empalme:{div:`<p>L’épissure relie deux fibres en les fondant avec un arc électrique. Le combineur rassemble la lumière de plusieurs diodes de pompage dans une seule fibre.</p>
<p>C’est comme souder deux tuyaux pour que l’eau passe sans fuite. S’ils sont mal alignés, on perd de la lumière et la jonction chauffe.</p>
<p>Une bonne épissure perd moins de 1 % de la lumière. Un combineur peut rassembler 7 ou 19 diodes dans une fibre.</p>`,
 est:`<p>Épissure par fusion entre fibres et combineur de pompe (N+1)×1 : faisceaux de fibres de pompe fusionnées et effilées sur la gaine de la fibre active.</p>
<p class="eq">η = [2w<sub>1</sub>w<sub>2</sub> / (w<sub>1</sub><sup>2</sup> + w<sub>2</sub><sup>2</sup>)]<sup>2</sup></p>
<p>Couplage entre modes gaussiens de rayons w<sub>1</sub> et w<sub>2</sub> parfaitement centrés. La perte en dB vaut −10 log₁₀ η.</p>
<p class="eq">D<sub>sal</sub> · NA<sub>sal</sub> ≥ √N · D<sub>ent</sub> · NA<sub>ent</sub></p>
<p>Conservation de la brillance (étendue) : on ne peut pas concentrer N fibres dans une plus petite sans augmenter la NA.</p>
<ul><li>Épissure entre fibres identiques : &lt; 0.05 dB.</li><li>Combineur : transmission de pompe &gt; 95 %.</li><li>Une mauvaise épissure peut chauffer et brûler le revêtement.</li></ul>
<p><b>Erreur courante :</b> ignorer la lumière qui s’échappe dans le revêtement polymère. En forte puissance, il faut l’évacuer avec un extracteur de lumière de gaine.</p>`,
 refs:[['RP Photonics: Fiber splices','https://www.rp-photonics.com/fiber_splices.html'],['RP Photonics: Fiber couplers','https://www.rp-photonics.com/fiber_couplers.html']]},

 chip:{div:`<p>La puce de diode laser est un cristal semi-conducteur de la taille d’un grain de sel. Le courant électrique s’y transforme directement en lumière laser.</p>
<p>C’est un cousin de la LED, mais avec des miroirs à ses extrémités. Cette différence en fait un laser.</p>
<p>On en trouve une dans chaque lecteur de code-barres et chaque pointeur. Elles pompent aussi presque tous les lasers à cristal et à fibre modernes.</p>`,
 est:`<p>Jonction p-n (avec puits quantiques) où électrons et trous se recombinent de façon stimulée. La cavité est formée par les faces de la puce elle-même.</p>
<p class="eq">λ ≈ hc / E<sub>g</sub> → λ(µm) ≈ 1.24 / E<sub>g</sub>(eV)</p>
<p>E<sub>g</sub> est l’énergie de bande interdite effective du matériau actif.</p>
<p class="eq">P = η<sub>d</sub> (hν/q)(I − I<sub>umb</sub>) &nbsp;&nbsp; I<sub>umb</sub>(T) = I<sub>0</sub> e<sup>T/T<sub>0</sub></sup></p>
<p>η<sub>d</sub> est le rendement différentiel externe, I le courant et T<sub>0</sub> la température caractéristique.</p>
<ul><li>AlGaInP : 635–690 nm ; GaAs/AlGaAs : 780–870 nm ; InGaAs : 900–1100 nm ; InGaAsP : 1300–1550 nm.</li><li>Longueur de cavité : 0.3–5 mm.</li><li>Pente : ≈ 1 W/A près de 900 nm.</li><li>T<sub>0</sub> : 50–200 K.</li></ul>
<p><b>Erreur courante :</b> l’alimenter à tension fixe. Il faut contrôler le courant ; un bref pic ou une décharge électrostatique le détruit.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Semiconductor lasers','https://www.rp-photonics.com/semiconductor_lasers.html'],['Coldren, Corzine et Mašanović, Diode Lasers and Photonic Integrated Circuits (2e éd., 2012)','']]},

 caras:{div:`<p>Les facettes de la puce sont ses deux extrémités. Elles font office de miroirs de la diode laser.</p>
<p>On les obtient en cassant le cristal, comme lorsqu’on coupe du verre en le rayant. La surface est lisse à l’échelle atomique.</p>
<p>Une facette non traitée réfléchit déjà environ un tiers de la lumière. Avec des couches spéciales, l’une devient presque un miroir total et l’autre laisse sortir le faisceau.</p>`,
 est:`<p>Facettes obtenues par clivage le long de plans cristallins. Elles forment un court résonateur Fabry-Pérot, souvent avec des traitements HR et AR.</p>
<p class="eq">R = [(n − 1)/(n + 1)]<sup>2</sup></p>
<p>Réflexion de Fresnel en incidence normale ; avec n ≈ 3.5, on obtient R ≈ 0.31.</p>
<p class="eq">Δλ = λ<sup>2</sup> / (2n<sub>g</sub>L)</p>
<p>Écart entre modes longitudinaux, avec n<sub>g</sub> l’indice de groupe et L la longueur de la puce.</p>
<ul><li>Facette arrière : R ≈ 90–98 % ; facette avant : R ≈ 1–10 % dans les diodes de puissance.</li><li>n<sub>g</sub> ≈ 4 ; avec L = 1 mm et λ = 980 nm : Δλ ≈ 0.12 nm.</li><li>Le dommage optique catastrophique (COD) sur la facette limite la puissance.</li></ul>
<p><b>Erreur courante :</b> croire que la puce a besoin de miroirs externes. Les facettes elles-mêmes assurent la rétroaction, car le gain du semi-conducteur est très élevé.</p>`,
 refs:[['RP Photonics: Edge-emitting semiconductor lasers','https://www.rp-photonics.com/edge_emitting_semiconductor_lasers.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 disip:{div:`<p>Le dissipateur éloigne la chaleur de la puce. Une diode laser convertit en lumière environ la moitié de l’énergie ; l’autre moitié est de la chaleur.</p>
<p>C’est comme le radiateur d’une voiture : sans lui, le moteur surchauffe en quelques minutes.</p>
<p>Si la puce chauffe, sa couleur change et sa durée de vie raccourcit. C’est pourquoi on la brase avec une soudure or-étain sur des bases en cuivre ou en céramique.</p>`,
 est:`<p>Embase et dissipateur qui conduisent la chaleur de la zone active. On recherche une faible résistance thermique et un coefficient de dilatation compatible.</p>
<p class="eq">ΔT<sub>j</sub> = R<sub>th</sub> · P<sub>dis</sub>, &nbsp; P<sub>dis</sub> = IV − P<sub>ópt</sub></p>
<p>ΔT<sub>j</sub> est l’élévation de température de la jonction, R<sub>th</sub> la résistance thermique (K/W) et P<sub>dis</sub> la puissance dissipée.</p>
<p class="eq">dλ/dT ≈ 0.3 nm/K &nbsp;(GaAs, diodes Fabry-Pérot)</p>
<p>Le décalage avec la température suit la bande interdite.</p>
<ul><li>R<sub>th</sub> : 1–10 K/W pour un émetteur ; ≈ 0.3–1 K/W pour une barrette.</li><li>Matériaux : Cu, CuW, AlN, diamant CVD ; soudure AuSn.</li><li>Rendement électrique : 50–70 %.</li></ul>
<p><b>Erreur courante :</b> fixer la température du boîtier et supposer fixe celle de la puce. La jonction est plus chaude et sa température change avec le courant.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Diode bars','https://www.rp-photonics.com/diode_bars.html']]},

 colim:{div:`<p>La lentille de collimation redresse la lumière qui sort de la diode. Sans elle, le faisceau s’ouvrirait comme un éventail.</p>
<p>La sortie de la puce est une fente très fine. C’est pourquoi la lumière s’ouvre beaucoup dans une direction et peu dans l’autre, comme l’eau d’un tuyau aplati.</p>
<p>C’est en général une lentille cylindrique de moins d’un millimètre, collée presque sur la puce.</p>`,
 est:`<p>Optique qui collimate le faisceau très astigmate de la diode. La zone active mesure ≈ 1 µm de haut et de 1 à 100 µm de large.</p>
<p class="eq">θ ≈ λ / (πw<sub>0</sub>) &nbsp;(demi-angle, faisceau gaussien)</p>
<p>w<sub>0</sub> est le rayon du col. C’est pourquoi l’axe rapide (vertical) diverge bien plus que l’axe lent.</p>
<p class="eq">D ≈ 2f tan(θ<sub>1/2</sub>)</p>
<p>D est le diamètre du faisceau collimaté, f la focale et θ<sub>1/2</sub> le demi-angle de divergence.</p>
<ul><li>Axe rapide : 30–40° (FWHM) ; axe lent : 6–12°.</li><li>Collimateur d’axe rapide (FAC) : f ≈ 0.1–1 mm, asphérique.</li><li>On utilise aussi un collimateur d’axe lent ou des prismes anamorphoseurs.</li></ul>
<p><b>Erreur courante :</b> attendre un faisceau rond d’une seule lentille sphérique. Le faisceau sort elliptique et astigmate, et chaque axe demande sa propre correction.</p>`,
 refs:[['RP Photonics: Cylindrical lenses','https://www.rp-photonics.com/cylindrical_lenses.html'],['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html']]},

 chorro:{div:`<p>Le jet de colorant est une fine nappe de liquide qui s’écoule à grande vitesse. Le colorant dissous est le milieu actif.</p>
<p>C’est comme un jet d’eau plat de fontaine, mais fait d’un colorant fluorescent qui brille sous la lumière de pompe.</p>
<p>Avec différents colorants, on couvre tout le visible. La rhodamine 6G, la plus utilisée, émet du jaune-orangé.</p>`,
 est:`<p>Nappe liquide libre, sans fenêtres, à l’angle de Brewster. Le flux renouvelle les molécules avant qu’elles ne s’accumulent dans l’état triplet ou ne se dégradent.</p>
<p class="eq">t<sub>tránsito</sub> = 2w / v</p>
<p>w est le rayon du foyer de pompe et v la vitesse du jet. Il doit être inférieur au temps de formation des triplets.</p>
<p class="eq">g = σ<sub>e</sub>N<sub>1</sub> − σ<sub>T</sub>N<sub>T</sub></p>
<p>σ<sub>e</sub> est la section d’émission, N<sub>1</sub> la population du singulet excité et σ<sub>T</sub>N<sub>T</sub> l’absorption depuis le triplet.</p>
<ul><li>Épaisseur : 0.1–0.3 mm ; vitesse : ≈ 10 m/s.</li><li>Concentration : 10⁻⁴–10⁻³ mol/L.</li><li>Rhodamine 6G : ≈ 560–640 nm.</li></ul>
<p><b>Erreur courante :</b> croire que le flux ne fait que refroidir. Sa fonction principale en continu est d’évacuer les molécules piégées dans le triplet.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html'],['Schäfer (éd.), Dye Lasers (3e éd., 1990)','']]},

 bombacol:{div:`<p>La pompe de circulation déplace le colorant d’un réservoir jusqu’à la buse du jet, puis le ramène.</p>
<p>C’est comme la pompe d’un aquarium : elle garde le liquide toujours en mouvement et le fait passer par un filtre.</p>
<p>Le réservoir contient d’un demi-litre à plusieurs litres. Ainsi, une même molécule travaille peu de temps avant de se reposer.</p>`,
 est:`<p>Pompe (à engrenages ou centrifuge) qui donne une pression stable à la buse. Le bruit de pression devient du bruit d’amplitude dans le laser.</p>
<p class="eq">v ≈ √(2Δp / ρ)</p>
<p>Équation de Bernoulli : Δp est la chute de pression dans la buse et ρ la masse volumique du solvant.</p>
<p class="eq">Q = v · A<sub>boq</sub></p>
<p>Q est le débit et A<sub>boq</sub> la section de sortie de la buse.</p>
<ul><li>Pression : 1–10 bar.</li><li>Solvant : éthylène glycol (ρ ≈ 1.1 g/cm³), pour sa viscosité.</li><li>Filtre de ≈ 1 µm pour éviter les particules dans le jet.</li></ul>
<p><b>Erreur courante :</b> ignorer les bulles et les pulsations. Une bulle dans le jet diffuse le faisceau et éteint le laser un instant.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html']]},

 brewster:{div:`<p>Les fenêtres de Brewster ferment les extrémités du tube. Elles sont inclinées selon un angle précis.</p>
<p>À cet angle, la lumière qui vibre dans une certaine direction passe sans aucune réflexion. C’est comme si le verre devenait invisible pour elle.</p>
<p>C’est pourquoi beaucoup de lasers à gaz sortent polarisés. C’est le même effet qu’utilisent les lunettes de soleil polarisantes contre les reflets.</p>`,
 est:`<p>Fenêtres inclinées à l’angle de Brewster : la polarisation p ne subit aucune réflexion. La polarisation s perd à chaque surface et se trouve supprimée.</p>
<p class="eq">tan θ<sub>B</sub> = n</p>
<p>θ<sub>B</sub> se mesure depuis la normale et n est l’indice de la fenêtre (avec de l’air de l’autre côté).</p>
<p class="eq">R<sub>s</sub> = sin<sup>2</sup>(θ<sub>i</sub> − θ<sub>t</sub>) / sin<sup>2</sup>(θ<sub>i</sub> + θ<sub>t</sub>) &nbsp;&nbsp; R<sub>p</sub>(θ<sub>B</sub>) = 0</p>
<p>Formules de Fresnel. θ<sub>t</sub> est l’angle réfracté.</p>
<ul><li>Silice fondue (n ≈ 1.45) : θ<sub>B</sub> ≈ 55.4° ; R<sub>s</sub> ≈ 13 % par surface.</li><li>ZnSe dans le CO₂ (n ≈ 2.4) : θ<sub>B</sub> ≈ 67°.</li><li>Perte pour p : limitée par le désaccord angulaire et la saleté.</li></ul>
<p><b>Erreur courante :</b> croire que la fenêtre absorbe la lumière s. Elle ne fait que la réfléchir hors de l’axe ; cette perte empêche la polarisation s d’atteindre le seuil.</p>`,
 refs:[['RP Photonics: Brewster windows','https://www.rp-photonics.com/brewster_windows.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 chaqueta:{div:`<p>La chemise de refroidissement est un tube extérieur dans lequel circule de l’eau. Elle évacue la chaleur que produit le laser.</p>
<p>Elle fonctionne comme le circuit de refroidissement d’une voiture : l’eau passe, emporte la chaleur et ressort plus tiède.</p>
<p>Un laser CO₂ de 100 W a besoin d’eau en circulation en permanence. Sans elle, le tube perd de la puissance en quelques minutes.</p>`,
 est:`<p>Enveloppe avec circulation de liquide de refroidissement (eau déionisée) autour du tube ou du barreau. Elle maintient stable la température du gaz ou du cristal.</p>
<p class="eq">P<sub>calor</sub> = ṁ c<sub>p</sub> ΔT</p>
<p>ṁ est le débit massique, c<sub>p</sub> la capacité thermique massique (eau ≈ 4.18 kJ/(kg·K)) et ΔT l’écart entre la sortie et l’entrée.</p>
<p class="eq">η<sub>láser</sub> = P<sub>sal</sub>/P<sub>eléc</sub> → P<sub>calor</sub> ≈ (1 − η) P<sub>eléc</sub></p>
<p>Presque toute la puissance électrique qui ne sort pas sous forme de faisceau finit dans l’eau.</p>
<ul><li>CO₂ : rendement 10–20 % ; refroidissement à 15–25 °C.</li><li>Débit : 1–10 L/min.</li><li>Avec 1 L/min et ΔT = 5 K, on évacue ≈ 350 W.</li></ul>
<p><b>Erreur courante :</b> utiliser de l’eau du robinet. Les ions conduisent le courant dans les zones à haute tension et forment des dépôts qui bloquent le flux.</p>`,
 refs:[['RP Photonics: CO2 lasers','https://www.rp-photonics.com/co2_lasers.html'],['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html']]},

 caja:{div:`<p>La chambre de décharge du laser à excimère est une boîte métallique remplie de gaz sous pression. À l’intérieur, une décharge électrique très brève traverse le gaz.</p>
<p>Le gaz forme des molécules qui n’existent que tant qu’elles sont excitées. En émettant de la lumière, elles se défont aussitôt.</p>
<p>Ces lasers émettent dans l’ultraviolet. On les utilise pour fabriquer des puces électroniques et pour la chirurgie de la myopie.</p>`,
 est:`<p>Enceinte à décharge transverse à haute pression avec préionisation. Le milieu est un dimère excité de gaz noble et d’halogène (KrF*, ArF*, XeCl*).</p>
<p class="eq">Kr* + F<sub>2</sub> → KrF* + F &nbsp;&nbsp; KrF* → Kr + F + hν</p>
<p>L’état inférieur est répulsif et se dissocie en ≈ 1 ps, donc l’inversion est automatique.</p>
<p class="eq">E<sub>fotón</sub>(eV) ≈ 1240 / λ(nm)</p>
<p>Le KrF à 248 nm donne des photons de 5.0 eV ; l’ArF à 193 nm, de 6.4 eV.</p>
<ul><li>ArF 193 nm, KrF 248 nm, XeCl 308 nm, XeF 351 nm.</li><li>Pression : 2–4 bar, surtout Ne ou He ; halogène ≈ 0.1 %.</li><li>Impulsions : 10–30 ns ; 10 Hz à 6 kHz ; énergies de mJ à J.</li></ul>
<p><b>Erreur courante :</b> penser qu’un « excimère » est toujours un dimère d’atomes identiques. Ceux utilisés en pratique sont des exciplexes, formés de deux espèces différentes.</p>`,
 refs:[['RP Photonics: Excimer lasers','https://www.rp-photonics.com/excimer_lasers.html'],['Svelto, Principles of Lasers (5e éd., 2010), chap. 10','']]},

 camara:{div:`<p>La chambre de réaction est l’endroit où deux gaz se mélangent et réagissent. La réaction chimique elle-même produit les molécules excitées.</p>
<p>C’est comme un feu de camp qui, au lieu de chaleur, donne une lumière ordonnée. Pas besoin de prise électrique : l’énergie vient des produits chimiques.</p>
<p>Le laser au fluorure d’hydrogène émet dans l’infrarouge près de 2.7 µm. Il a été testé comme arme avec des puissances de mégawatts.</p>`,
 est:`<p>Zone de mélange où une réaction exothermique laisse les produits dans des états vibrationnels élevés. L’exemple typique est le laser HF.</p>
<p class="eq">F + H<sub>2</sub> → HF(v) + H &nbsp;&nbsp; (ΔH ≈ −132 kJ/mol)</p>
<p>v est le niveau vibrationnel. La réaction favorise v = 2 et 3, ce qui donne une inversion entre niveaux vibrationnels.</p>
<p class="eq">ν<sub>P</sub>(J) = ν<sub>v</sub> − (B′ + B″)J + (B′ − B″)J<sup>2</sup></p>
<p>Branche P de la transition vibro-rotationnelle. Il peut y avoir du gain avec une inversion partielle, même sans inversion vibrationnelle totale.</p>
<ul><li>HF : 2.6–3.0 µm ; DF : 3.6–4.2 µm.</li><li>COIL (oxygène-iode) : 1.315 µm.</li><li>Pression dans la cavité : quelques mbar à quelques dizaines de mbar.</li></ul>
<p><b>Erreur courante :</b> supposer que la lumière provient de la combustion. C’est de l’émission stimulée entre niveaux vibrationnels des molécules produites.</p>`,
 refs:[['Svelto, Principles of Lasers (5e éd., 2010), chap. 10','']]},

 toberas:{div:`<p>Les tuyères accélèrent le gaz à des vitesses supersoniques avant qu’il n’arrive dans la zone du laser.</p>
<p>En se détendant si vite, le gaz se refroidit, comme une bombe aérosol paraît froide quand le gaz en sort.</p>
<p>Le gaz froid vide les niveaux d’énergie bas. Il devient ainsi plus facile d’avoir plus de molécules en haut qu’en bas.</p>`,
 est:`<p>Ensemble de tuyères convergentes-divergentes. Elles détendent le gaz pour abaisser sa température et sa pression, et figent la distribution vibrationnelle.</p>
<p class="eq">T / T<sub>0</sub> = [1 + (γ − 1)M<sup>2</sup>/2]<sup>−1</sup></p>
<p>Détente isentropique : T<sub>0</sub> est la température d’arrêt, M le nombre de Mach et γ le rapport des chaleurs spécifiques.</p>
<p class="eq">A / A* = (1/M) [ (2/(γ+1)) (1 + (γ−1)M<sup>2</sup>/2) ]<sup>(γ+1)/(2(γ−1))</sup></p>
<p>A* est la section du col. Elle fixe le Mach de sortie.</p>
<ul><li>Mach de sortie : 2–4.</li><li>Température après la détente : ≈ 100–400 K.</li><li>On les utilise aussi dans les lasers CO₂ gazodynamiques.</li></ul>
<p><b>Erreur courante :</b> croire que la tuyère ne fait que transporter le gaz. Le refroidissement par détente est essentiel pour l’inversion et pour affiner la raie.</p>`,
 refs:[['Anderson, Gasdynamic Lasers: An Introduction (1976)','']]},

 escape:{div:`<p>L’échappement évacue les gaz usés de la chambre du laser. Il maintient le flux continu et abaisse la pression.</p>
<p>C’est comme le pot d’échappement d’une voiture : sans lui, les gaz s’accumuleraient et le moteur s’étoufferait.</p>
<p>Dans un laser chimique, les gaz de sortie sont toxiques et corrosifs, comme le fluorure d’hydrogène. Il faut les traiter avant de les rejeter.</p>`,
 est:`<p>Diffuseur et système de vide ou éjecteurs qui récupèrent la pression et évacuent les produits de réaction. Ils évitent la désactivation par collisions et le blocage thermique.</p>
<p class="eq">ṁ = ρ v A</p>
<p>Débit massique à évacuer en continu : masse volumique fois vitesse fois section.</p>
<p class="eq">p<sub>sal</sub> / p<sub>cav</sub> &gt; 1 &nbsp;(récupération de pression dans le diffuseur)</p>
<p>Le diffuseur décélère l’écoulement supersonique et élève sa pression pour pouvoir le rejeter.</p>
<ul><li>Pression dans la cavité : quelques mbar à quelques dizaines de mbar.</li><li>Gaz : HF, He, DF ; ils exigent un lavage chimique.</li><li>Les systèmes de forte puissance consomment des kg de réactifs par seconde.</li></ul>
<p><b>Erreur courante :</b> voir l’échappement comme un élément secondaire. Si la pression monte, le HF froid désactive les molécules excitées et le gain chute.</p>`,
 refs:[['Svelto, Principles of Lasers (5e éd., 2010), chap. 10','']]},

 canon:{div:`<p>L’accélérateur lance des électrons presque à la vitesse de la lumière. Ces électrons sont le « milieu actif » du laser à électrons libres.</p>
<p>C’est comme une très longue piste de lancement : chaque tronçon donne une poussée électrique aux électrons.</p>
<p>Les plus grands lasers à rayons X utilisent des accélérateurs de plus d’un kilomètre. Ils permettent de filmer des molécules en mouvement.</p>`,
 est:`<p>Canon à électrons (photo-injecteur) suivi d’un accélérateur linéaire radiofréquence. Il produit des faisceaux de haute énergie, de faible émittance et de fort courant crête.</p>
<p class="eq">γ = E / (m<sub>e</sub>c<sup>2</sup>) = 1 + E<sub>k</sub> / (0.511 MeV)</p>
<p>γ est le facteur de Lorentz, E l’énergie totale et E<sub>k</sub> l’énergie cinétique de l’électron.</p>
<p class="eq">ε<sub>n</sub> ≤ γλ / (4π)</p>
<p>Critère approximatif : l’émittance normalisée ε<sub>n</sub> doit être comparable ou inférieure à celle du faisceau lumineux pour qu’il y ait un gain efficace.</p>
<ul><li>FEL infrarouges : 10–100 MeV.</li><li>FEL à rayons X durs : 6–17.5 GeV (LCLS, European XFEL).</li><li>Courant crête : 1–5 kA ; ε<sub>n</sub> ≈ 0.3–1 mm·mrad.</li></ul>
<p><b>Erreur courante :</b> penser que les électrons passent entre des niveaux atomiques. Ils sont libres ; la longueur d’onde est fixée par leur énergie et par l’onduleur.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang et Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 ondulador:{div:`<p>L’onduleur est une longue rangée d’aimants aux pôles alternés. Il fait zigzaguer les électrons à leur passage.</p>
<p>Chaque fois qu’un électron change de direction, il émet de la lumière. C’est comme un skieur de slalom qui lance des éclats à chaque virage.</p>
<p>Plus les électrons vont vite, plus la longueur d’onde de la lumière est courte. C’est ainsi qu’on arrive aux rayons X.</p>`,
 est:`<p>Réseau périodique d’aimants qui impose un mouvement transverse sinusoïdal. L’interaction avec la lumière regroupe les électrons (microbunching) et produit une émission cohérente.</p>
<p class="eq">λ = λ<sub>u</sub> (1 + K<sup>2</sup>/2) / (2γ<sup>2</sup>)</p>
<p>λ<sub>u</sub> est la période de l’onduleur, γ le facteur de Lorentz et K le paramètre de l’onduleur.</p>
<p class="eq">K = eB<sub>0</sub>λ<sub>u</sub> / (2πm<sub>e</sub>c) ≈ 0.934 · B<sub>0</sub>[T] · λ<sub>u</sub>[cm]</p>
<p>B<sub>0</sub> est le champ magnétique maximal sur l’axe.</p>
<ul><li>λ<sub>u</sub> : 1–10 cm ; K ≈ 1–4.</li><li>Longueur : quelques mètres (infrarouge) à plus de 100 m (rayons X).</li><li>Exemple : γ ≈ 2×10⁴, λ<sub>u</sub> = 3 cm, K = 3 → λ ≈ 0.2 nm.</li></ul>
<p><b>Erreur courante :</b> oublier le facteur 2γ². La contraction relativiste et l’effet Doppler réduisent la période de centimètres à nanomètres.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang et Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 dump:{div:`<p>L’absorbeur de faisceau reçoit les électrons une fois qu’ils ont produit la lumière. Il les arrête en toute sécurité.</p>
<p>C’est comme le filet au bout d’un stand de tir : il arrête ce qui ne sert plus avant que cela fasse des dégâts.</p>
<p>Les électrons transportent beaucoup d’énergie. En freinant, ils produisent de la chaleur et du rayonnement, c’est pourquoi l’absorbeur est enterré dans du béton.</p>`,
 est:`<p>Bloc de matériau de faible numéro atomique, refroidi et entouré d’un blindage. Il absorbe l’énergie du faisceau d’électrons et confine le rayonnement secondaire.</p>
<p class="eq">P = E<sub>haz</sub> · Ī</p>
<p>Puissance déposée : énergie par électron (en eV, numériquement V) fois le courant moyen Ī.</p>
<p class="eq">X<sub>0</sub> : longueur de radiation ; I(x) ∝ e<sup>−x/X<sub>0</sub></sup></p>
<p>Les électrons de haute énergie perdent de l’énergie par rayonnement de freinage (bremsstrahlung) sur des distances de l’ordre de X<sub>0</sub>, en générant des gerbes.</p>
<ul><li>Matériaux : graphite, aluminium, cuivre ; refroidissement à l’eau.</li><li>X<sub>0</sub> : ≈ 19 cm dans le graphite, ≈ 1.4 cm dans le cuivre.</li><li>Puissances : W à des centaines de kW.</li></ul>
<p><b>Erreur courante :</b> penser qu’il suffit d’arrêter les électrons. Les gerbes produisent des rayons gamma et des neutrons qui exigent un blindage épais.</p>`,
 refs:[['RP Photonics: Beam dumps','https://www.rp-photonics.com/beam_dumps.html'],['Particle Data Group, Review of Particle Physics: Passage of particles through matter','']]},

 ktp:{div:`<p>Le cristal doubleur convertit la lumière infrarouge en lumière de longueur d’onde moitié. Ainsi, l’infrarouge de 1064 nm devient du vert à 532 nm.</p>
<p>C’est comme si deux photons fusionnaient en un seul d’énergie double. La couleur change sans perdre l’ordre du faisceau.</p>
<p>Les pointeurs verts contiennent un cristal de ce type, souvent du KTP. C’est pourquoi ils peuvent émettre un peu d’infrarouge dangereux s’il leur manque un filtre.</p>`,
 est:`<p>Cristal non linéaire non centrosymétrique. Il génère le second harmonique (SHG) grâce à la susceptibilité du second ordre χ<sup>(2)</sup>.</p>
<p class="eq">Δk = k<sub>2ω</sub> − 2k<sub>ω</sub> = 0 ⇔ n(2ω) = n(ω)</p>
<p>Accord de phase : obtenu par biréfringence, en choisissant l’angle, la polarisation et la température.</p>
<p class="eq">η<sub>SHG</sub> ∝ d<sub>ef</sub><sup>2</sup> L<sup>2</sup> I<sub>ω</sub> · sinc<sup>2</sup>(ΔkL/2) &nbsp;&nbsp; L<sub>c</sub> = π/Δk</p>
<p>Rendement à faible conversion : d<sub>ef</sub> est le coefficient non linéaire effectif, L la longueur, I<sub>ω</sub> l’intensité fondamentale et L<sub>c</sub> la longueur de cohérence.</p>
<ul><li>KTP (KTiOPO₄), type II pour 1064→532 nm : d<sub>ef</sub> ≈ 3 pm/V.</li><li>Longueur : 2–10 mm.</li><li>Autres : LBO, BBO, PPLN (quasi-accord de phase).</li></ul>
<p><b>Erreur courante :</b> croire que la conversion croît sans fin avec L. Si Δk ≠ 0, la puissance oscille avec une période 2L<sub>c</sub> ; et avec des impulsions courtes, l’acceptance spectrale limite aussi la conversion.</p>`,
 refs:[['RP Photonics: Frequency doubling','https://www.rp-photonics.com/frequency_doubling.html'],['RP Photonics: Phase matching','https://www.rp-photonics.com/phase_matching.html'],['Boyd, Nonlinear Optics (3e éd., 2008), chap. 2','']]},

 sesam:{div:`<p>Le miroir à absorbant saturable est un miroir qui, au départ, absorbe un peu de lumière. Quand la lumière est très intense, il cesse d’absorber et réfléchit davantage.</p>
<p>C’est comme une porte qui ne s’ouvre qu’avec une forte poussée. Les éclats intenses passent ; la lumière faible reste.</p>
<p>Il permet d’obtenir des impulsions de picosecondes ou de femtosecondes. Elles sont si courtes que la lumière avance de moins d’un millimètre pendant l’une d’elles.</p>`,
 est:`<p>Miroir semi-conducteur (SESAM) : un miroir de Bragg avec des puits quantiques absorbants. Sa perte diminue avec la fluence et favorise les pics intenses (verrouillage de modes passif).</p>
<p class="eq">α(I) = α<sub>0</sub> / (1 + I/I<sub>sat</sub>)</p>
<p>Absorption saturable pour la lumière continue : α<sub>0</sub> est l’absorption non saturée et I<sub>sat</sub> l’intensité de saturation.</p>
<p class="eq">E<sub>p</sub><sup>2</sup> &gt; E<sub>sat,L</sub> E<sub>sat,A</sub> ΔR</p>
<p>Critère contre le verrouillage de modes avec Q-switch : E<sub>p</sub> est l’énergie de l’impulsion intracavité, E<sub>sat,L</sub> et E<sub>sat,A</sub> les énergies de saturation du milieu et de l’absorbant, et ΔR la profondeur de modulation.</p>
<ul><li>Profondeur de modulation ΔR : 0.1–10 %.</li><li>Fluence de saturation : 10–100 µJ/cm².</li><li>Temps de récupération : ps à quelques dizaines de ps.</li></ul>
<p><b>Erreur courante :</b> croire que la durée de l’impulsion est égale au temps de récupération. Dans les solides, on obtient des impulsions plus courtes grâce à la dispersion et aux effets de soliton.</p>`,
 refs:[['RP Photonics: Semiconductor saturable absorber mirrors','https://www.rp-photonics.com/semiconductor_saturable_absorber_mirrors.html'],['RP Photonics: Mode locking','https://www.rp-photonics.com/mode_locking.html'],['Keller, Nature 424, 831 (2003)','']]},

 chipmicro:{div:`<p>La microcavité est un laser complet dans un cristal de moins d’un millimètre. Les miroirs sont déposés sur ses deux faces.</p>
<p>Elle est si courte qu’un seul « ton » de lumière y tient. Comme une corde de guitare très courte qui donne une note nette et aiguë.</p>
<p>Ces lasers tiennent au bout d’un doigt. On les utilise dans les pointeurs verts, la mesure de distances et le LIDAR.</p>`,
 est:`<p>Laser à microcavité (microchip) : milieu actif très mince avec des traitements déposés directement, souvent collé à un absorbant saturable ou à un cristal doubleur.</p>
<p class="eq">Δν<sub>FSR</sub> = c / (2nL)</p>
<p>Avec un L très petit, l’écart entre modes dépasse la largeur du gain et un seul mode longitudinal oscille.</p>
<p class="eq">τ<sub>c</sub> = 2nL / (cδ)</p>
<p>La durée de vie du photon est très courte. Avec un Q-switch passif, elle donne des impulsions sub-ns.</p>
<ul><li>Nd:YVO₄ : L ≈ 0.2–1 mm ; n ≈ 2.17.</li><li>L = 0.5 mm, n = 2.17 : Δν<sub>FSR</sub> ≈ 140 GHz.</li><li>Nd:YAG + Cr⁴⁺:YAG : impulsions de 0.3–2 ns.</li></ul>
<p><b>Erreur courante :</b> penser que « petit » implique une faible puissance crête. Des impulsions sub-ns de µJ atteignent des kW de puissance crête.</p>`,
 refs:[['RP Photonics: Microchip lasers','https://www.rp-photonics.com/microchip_lasers.html']]},

 objetivo:{div:`<p>L’objectif de microscope est un ensemble de lentilles qui concentre le faisceau en un point minuscule.</p>
<p>C’est la même pièce que celle des microscopes de laboratoire scolaire, mais ici on l’utilise à l’envers : pour focaliser la lumière au lieu de regarder.</p>
<p>Avec lui, on injecte la lumière laser dans une fibre de quelques micromètres ou on découpe de la matière avec une précision de l’ordre du micron.</p>`,
 est:`<p>Système de lentilles corrigé des aberrations, à grande ouverture numérique. Il focalise le faisceau près de la limite de diffraction.</p>
<p class="eq">NA = n sin θ</p>
<p>n est l’indice du milieu entre la lentille et l’échantillon et θ le demi-angle du cône de lumière.</p>
<p class="eq">d = 1.22 λ / NA &nbsp;&nbsp; w<sub>0</sub> ≈ λ / (π NA)</p>
<p>d est le diamètre jusqu’au premier zéro du disque d’Airy (pupille pleine). w<sub>0</sub> est le col d’un faisceau gaussien dans l’approximation paraxiale.</p>
<p class="eq">M = f<sub>tubo</sub> / f<sub>obj</sub></p>
<p>Le grossissement nominal dépend de la focale de tube du fabricant (par exemple, 180 ou 200 mm).</p>
<ul><li>10× : NA ≈ 0.25 ; 40× : NA ≈ 0.65 ; 100× à immersion : NA ≈ 1.25–1.4.</li><li>Distance de travail : de 0.1 mm à plus de 10 mm.</li><li>Fibre monomode à 633 nm : diamètre de mode ≈ 4 µm.</li></ul>
<p><b>Erreur courante :</b> choisir l’objectif d’après le grossissement. Pour coupler dans une fibre, ce qui compte est d’égaler la taille du foyer et la NA de la fibre.</p>`,
 refs:[['RP Photonics: Microscope objectives','https://www.rp-photonics.com/microscope_objectives.html']]}
};
