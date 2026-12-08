/* Piece sheets (fr): div = outreach, est = student. Equations in LaTeX, rendered offline with lib/katex. */
(window.TEXTOS=window.TEXTOS||{}).fr.piezasInfo={
 hr:{div:`<p>Le miroir de fond ferme une extrémité du laser. Il renvoie presque toute la lumière vers le milieu actif pour qu’elle continue de croître.</p>
<p>C’est comme le mur d’un court de squash : la balle revient encore et encore, et reçoit un nouveau coup à chaque trajet.</p>
<p>Ce n’est pas un miroir de salle de bains. Il est fait de dizaines de couches très fines de verre et d’oxydes. Il peut réfléchir plus de 99.9 % de la lumière d’une seule couleur.</p>`,
 est:`<p>Miroir diélectrique à haute réflectivité (HR) qui définit une extrémité du résonateur. C’est en général un empilement de couches quart d’onde d’indices fort et faible alternés.</p>
<p class="eq">\\[ \\delta = -\\ln(R_1R_2) + \\delta_{\\mathrm{int}} \\]</p>
<p>\\( \\delta \\) est la perte logarithmique par aller-retour ; \\( R_{1} \\) et \\( R_{2} \\) sont les réflectivités des miroirs ; \\( \\delta_{\\mathrm{int}} \\) regroupe les pertes internes (diffusion, absorption).</p>
<p class="eq">\\[ M = \\begin{pmatrix} 1 & 0 \\\\ -\\frac{2}{R_{\\mathrm{c}}} & 1 \\end{pmatrix} \\qquad g = 1 - \\frac{L}{R_{\\mathrm{c}}} \\]</p>
<p>Un miroir de rayon \\( R_{\\mathrm{c}} \\) se comporte comme une lentille de focale \\( f = R_{\\mathrm{c}}/2 \\). Le paramètre \\( g \\) intervient dans la condition de stabilité \\( 0 \\le g_{1}g_{2} \\le 1 \\), avec \\( L \\) la longueur de la cavité.</p>
<ul><li>Réflectivité : 99.5 % à plus de 99.9 %.</li><li>Empilement typique : 15 à 40 couches (SiO₂/Ta₂O₅ ou SiO₂/TiO₂).</li><li>Rayons de courbure : plan à quelques mètres.</li><li>En pompage longitudinal, il est souvent dichroïque : il réfléchit le laser et transmet la pompe.</li></ul>
<p><b>Erreur courante :</b> croire qu’un miroir « 100 % » est possible ou qu’un miroir métallique suffit. Un miroir d’argent (environ 97 %) ajoute environ 30 fois plus de pertes qu’un miroir diélectrique à 99.9 %.</p>`,
 refs:[['RP Photonics: Laser mirrors','https://www.rp-photonics.com/laser_mirrors.html'],['RP Photonics: Dielectric mirrors','https://www.rp-photonics.com/dielectric_mirrors.html'],['Siegman, Lasers (1986), chap. 19','']]},

 oc:{div:`<p>Le coupleur de sortie est le miroir par lequel le faisceau sort. Il réfléchit la plus grande partie de la lumière et en laisse échapper une petite fraction.</p>
<p>C’est comme la vanne d’un barrage : si on l’ouvre peu, l’eau s’accumule ; si on l’ouvre trop, la retenue ne se remplit jamais.</p>
<p>Dans un pointeur ou un laser à cristal, il laisse passer en général entre 1 % et 10 % de la lumière. Dans un laser à excimère, il peut en laisser sortir jusqu’à 90 %, car son gain est énorme.</p>`,
 est:`<p>Miroir partiellement transparent qui extrait la puissance utile du résonateur. Sa transmission \\( T = 1 - R \\) fixe la perte utile par aller-retour.</p>
<p class="eq">\\[ P_{\\mathrm{sortie}} = T \\cdot P_{\\mathrm{int}} \\]</p>
<p>\\( P_{\\mathrm{int}} \\) est la puissance qui circule dans la cavité et qui arrive sur le coupleur.</p>
<p class="eq">\\[ 2g_0\\ell = -\\ln(R_1R_2) + \\delta_{\\mathrm{int}} \\qquad \\text{(seuil)} \\]</p>
<p>\\( g_{0} \\) est le gain petit signal par unité de longueur et \\( \\ell \\) la longueur du milieu. Il existe une transmission optimale : avec un \\( T \\) petit, on gaspille de la puissance en pertes internes ; avec un \\( T \\) grand, on n’atteint pas le seuil.</p>
<ul><li>He-Ne : \\( T \\approx 1\\,\\% \\).</li><li>Nd:YAG continu : \\( T \\approx 5\\,\\% \\) à 20 %.</li><li>CO₂ : \\( T \\approx 10\\,\\% \\) à 50 %.</li><li>Excimères : \\( R \\approx 10\\,\\% \\) à 30 %.</li></ul>
<p><b>Erreur courante :</b> penser qu’une transmission plus grande donne toujours plus de puissance. La courbe \\( P_{\\mathrm{sortie}}(T) \\) présente un maximum qui dépend du gain et des pertes internes.</p>`,
 refs:[['RP Photonics: Output couplers','https://www.rp-photonics.com/output_couplers.html'],['Siegman, Lasers (1986), chap. 12','']]},

 medio:{div:`<p>Le milieu actif est le cœur du laser. Ce peut être un cristal, un gaz ou un liquide avec un colorant. C’est là que la lumière se multiplie.</p>
<p>Imaginez une rangée de dominos debout. La pompe les redresse et un photon qui passe les fait tous tomber dans la même direction.</p>
<p>Chaque nouveau photon est une copie exacte de celui qui l’a provoqué : même couleur, même direction, même rythme. C’est pourquoi le faisceau est si ordonné.</p>
<p>Le cristal le plus célèbre est le Nd:YAG, qui émet dans l’infrarouge à 1064 nm. On l’utilise en chirurgie, en soudage et pour marquer les métaux.</p>`,
 est:`<p>Matériau doté d’une transition optique où le pompage crée une inversion de population. L’émission stimulée amplifie la lumière qui le traverse.</p>
<p class="eq">\\[ g = \\sigma(N_2 - N_1) \\approx \\sigma N_2 \\qquad \\text{(système à quatre niveaux)} \\]</p>
<p>\\( \\sigma \\) est la section efficace d’émission stimulée (cm²) et \\( N_{2} \\), \\( N_{1} \\) sont les densités de population supérieure et inférieure (cm⁻³).</p>
<p class="eq">\\[ I_{\\mathrm{sat}} = \\frac{h\\nu}{\\sigma\\tau} \\qquad g = \\frac{g_0}{1 + I/I_{\\mathrm{sat}}} \\]</p>
<p>\\( \\tau \\) est la durée de vie du niveau supérieur. Le gain sature lorsque l’intensité approche \\( I_{\\mathrm{sat}} \\).</p>
<ul><li>Nd:YAG : \\( \\sigma \\approx 2.8\\times10^{-19}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 230\\,\\mathrm{\\mu s} \\), \\( \\lambda = 1064\\,\\mathrm{nm} \\).</li><li>Ti:saphir : \\( \\sigma \\approx 3\\times10^{-19}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 3.2\\,\\mathrm{\\mu s} \\), accordable de 650 à 1100 nm.</li><li>He-Ne : \\( \\lambda = 632.8\\,\\mathrm{nm} \\), gain de quelques % seulement par passage.</li><li>Rhodamine 6G : \\( \\sigma \\approx 2\\times10^{-16}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 4\\,\\mathrm{ns} \\).</li></ul>
<p><b>Erreur courante :</b> croire qu’il faut toujours plus de la moitié des atomes excités. Dans un système à quatre niveaux, \\( N_{2} \\gt N_{1} \\) suffit, et \\( N_{1} \\) est presque vide.</p>`,
 refs:[['RP Photonics: Laser gain media','https://www.rp-photonics.com/laser_gain_media.html'],['RP Photonics: Effective transition cross sections','https://www.rp-photonics.com/effective_transition_cross_sections.html'],['Svelto, Principles of Lasers (5e éd., 2010), chap. 2','']]},

 soporte:{div:`<p>Le support en cuivre maintient le cristal et lui retire la chaleur. Aucun laser ne transforme toute l’énergie en lumière ; le reste devient de la chaleur.</p>
<p>Il fonctionne comme une poêle qui répartit la flamme, mais à l’envers : il éloigne la chaleur du cristal vers l’eau ou l’air.</p>
<p>Le cuivre conduit la chaleur environ 30 fois mieux qu’un cristal de YAG. Entre les deux, on place une feuille d’indium pour que le contact soit parfait.</p>`,
 est:`<p>Monture conductrice qui évacue la chaleur générée dans le milieu actif. Elle limite le gradient de température responsable de la lentille thermique et des contraintes.</p>
<p class="eq">\\[ \\eta_{\\mathrm{th}} \\approx 1 - \\frac{\\lambda_{\\mathrm{p}}}{\\lambda_{\\mathrm{l}}} \\qquad \\text{(défaut quantique)} \\]</p>
<p>\\( \\lambda_{\\mathrm{p}} \\) est la longueur d’onde de pompe et \\( \\lambda_{\\mathrm{l}} \\) celle du laser. C’est la fraction minimale de la puissance absorbée qui se transforme en chaleur.</p>
<p class="eq">\\[ \\Delta T = \\frac{P_{\\mathrm{c}}}{4\\pi K\\ell} \\qquad f_{\\mathrm{t}} \\approx \\frac{\\pi K w^2}{P_{\\mathrm{c}} \\cdot dn/dT} \\]</p>
<p>\\( \\Delta T \\) est l’écart centre-bord d’un barreau chauffé uniformément ; \\( P_{\\mathrm{c}} \\) la puissance thermique ; \\( K \\) la conductivité thermique ; \\( \\ell \\) la longueur ; \\( w \\) le rayon pompé ; \\( f_{\\mathrm{t}} \\) la focale thermique approximative.</p>
<ul><li>Cuivre : \\( K \\approx 400\\,\\mathrm{W/(m\\cdot K)} \\).</li><li>YAG : \\( K \\approx 10\\text{–}14\\,\\mathrm{W/(m\\cdot K)} \\) ; \\( dn/dT \\approx 7\\text{–}9\\times10^{-6}\\,\\mathrm{K^{-1}} \\).</li><li>Défaut quantique : Nd:YAG (808→1064 nm) ≈ 24 % ; Yb:YAG (940→1030 nm) ≈ 9 %.</li></ul>
<p><b>Erreur courante :</b> penser que refroidir davantage supprime la lentille thermique. La lentille vient du gradient interne de température, pas de la température moyenne.</p>`,
 refs:[['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html'],['Koechner, Solid-State Laser Engineering (6e éd., 2006), chap. 7','']]},

 tubo:{div:`<p>Le tube à gaz est un tube de verre scellé rempli d’un mélange de gaz à basse pression. C’est là que vit le milieu actif des lasers à gaz.</p>
<p>C’est un cousin des tubes au néon des enseignes : l’électricité fait briller le gaz. La différence, c’est qu’ici il y a aussi des miroirs.</p>
<p>Un laser He-Ne contient environ dix parts d’hélium pour une de néon. Son capillaire mesure un ou deux millimètres de diamètre.</p>`,
 est:`<p>Enceinte qui confine le gaz actif et la décharge. Dans le He-Ne, le capillaire définit l’ouverture qui limite les modes transverses.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{D}} = \\frac{2\\nu_0}{c}\\sqrt{\\frac{2k_{\\mathrm{B}}T\\ln 2}{m}} \\]</p>
<p>Largeur Doppler (FWHM), avec \\( \\nu_{0} \\) la fréquence centrale, \\( T \\) la température du gaz et \\( m \\) la masse de l’atome émetteur.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{FSR}} = \\frac{c}{2L} \\qquad N_{\\mathrm{F}} = \\frac{a^2}{\\lambda L} \\]</p>
<p>\\( L \\) est la longueur optique de la cavité, \\( a \\) le rayon du capillaire et \\( N_{\\mathrm{F}} \\) le nombre de Fresnel, qui mesure les pertes par diffraction.</p>
<ul><li>He-Ne : \\( \\Delta \\nu_{\\mathrm{D}} \\approx 1.5\\,\\mathrm{GHz} \\) ; pression totale ≈ 1–5 mbar.</li><li>Tube He-Ne de 30 cm : \\( \\Delta \\nu_{\\mathrm{FSR}} \\approx 500\\,\\mathrm{MHz} \\).</li><li>CO₂ scellé : pression ≈ 10–100 mbar avec CO₂, N₂ et He.</li></ul>
<p><b>Erreur courante :</b> croire que si le tube brille, le laser fonctionne. La décharge émet de la lumière spontanée dans toutes les directions même si les miroirs sont désalignés.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['RP Photonics: Helium–neon lasers','https://www.rp-photonics.com/helium_neon_lasers.html']]},

 elec:{div:`<p>Les électrodes font passer le courant électrique dans le gaz. Cela forme une décharge, comme un petit éclair contrôlé.</p>
<p>Les électrons de la décharge heurtent les atomes et élèvent leur énergie. C’est comme secouer une boîte de billes pour qu’elles sautent.</p>
<p>Un He-Ne a besoin de milliers de volts pour s’allumer, mais il fonctionne ensuite avec seulement environ 5 milliampères.</p>`,
 est:`<p>Cathode et anode qui entretiennent la décharge électrique. Les électrons excitent le gaz par collision : e⁻ + A → e⁻ + A*.</p>
<p class="eq">\\[ V_{\\mathrm{r}} = \\frac{B\\,p\\,d}{\\ln(A\\,p\\,d) - \\ln\\ln(1 + 1/\\gamma)} \\]</p>
<p>Loi de Paschen : \\( V_{\\mathrm{r}} \\) est la tension de claquage, \\( p \\) la pression, \\( d \\) la distance entre électrodes, \\( A \\) et \\( B \\) des constantes du gaz et \\( \\gamma \\) le coefficient d’émission secondaire de la cathode.</p>
<p class="eq">\\[ V_{\\mathrm{source}} = V_{\\text{déch}}(I) + I R_{\\mathrm{b}} \\]</p>
<p>La décharge présente une résistance différentielle négative. Une résistance de ballast \\( R_{\\mathrm{b}} \\) en série la stabilise.</p>
<ul><li>He-Ne : amorçage 7–10 kV ; fonctionnement 1–2 kV, 4–7 mA.</li><li>CO₂ scellé de 1 m : 10–30 kV, des dizaines de mA.</li><li>Cathode froide en aluminium de grande surface dans le He-Ne.</li></ul>
<p><b>Erreur courante :</b> brancher la décharge sans ballast. Le courant croît sans contrôle et détruit le tube ou l’alimentation.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['Svelto, Principles of Lasers (5e éd., 2010), chap. 6','']]},

 bomba:{div:`<p>La source de pompage fournit l’énergie que le laser convertit en lumière. Ce peut être une diode laser, une lampe ou une décharge électrique.</p>
<p>C’est comme la pompe qui monte l’eau jusqu’au château d’eau. Sans elle, le réservoir reste vide et rien ne sort du robinet.</p>
<p>Aujourd’hui, le plus courant est de pomper avec des diodes laser de 808 nm ou 976 nm. Elles convertissent en lumière plus de la moitié de l’électricité qu’elles reçoivent.</p>`,
 est:`<p>Source qui excite le milieu actif et crée l’inversion de population. Son spectre doit coïncider avec une bande d’absorption du milieu.</p>
<p class="eq">\\[ P_{\\mathrm{sortie}} = \\eta_{\\mathrm{s}}\\,(P_{\\mathrm{p}} - P_{\\mathrm{seuil}}) \\]</p>
<p>\\( \\eta_{\\mathrm{s}} \\) est le rendement différentiel, \\( P_{\\mathrm{p}} \\) la puissance de pompe et \\( P_{\\mathrm{seuil}} \\) la puissance de seuil.</p>
<p class="eq">\\[ \\eta_{\\mathrm{s}} = \\eta_{\\mathrm{abs}} \\cdot \\eta_{\\mathrm{q}} \\cdot \\eta_{\\mathrm{sortie}} \\cdot \\eta_{\\mathrm{rec}}, \\qquad \\eta_{\\mathrm{q}} = \\frac{\\lambda_{\\mathrm{p}}}{\\lambda_{\\mathrm{l}}} \\]</p>
<p>Facteurs : absorption de la pompe, rendement quantique, fraction de la perte qui est utile \\( (T/\\delta) \\) et recouvrement entre la pompe et le mode laser.</p>
<ul><li>Nd : 808 nm ; Yb : 915–940 ou 976 nm ; Er : 980 ou 1480 nm.</li><li>Rendement électrique des diodes : 50–70 %.</li><li>La longueur d’onde de la diode se décale de ≈ 0.3 nm/K.</li></ul>
<p><b>Erreur courante :</b> supposer que n’importe quelle lumière intense pompe. Si la pompe tombe hors de la bande d’absorption, elle traverse le milieu sans effet.</p>`,
 refs:[['RP Photonics: Diode-pumped lasers','https://www.rp-photonics.com/diode_pumped_lasers.html'],['RP Photonics: Pump absorption','https://www.rp-photonics.com/pump_absorption.html']]},

 lente:{div:`<p>La lentille de focalisation concentre la lumière de pompe en un petit point du cristal. On excite ainsi juste la zone que le faisceau traverse.</p>
<p>C’est comme utiliser une loupe au soleil : la même lumière, concentrée, a bien plus d’effet.</p>
<p>Le point de pompage mesure en général quelques dixièmes de millimètre. S’il est trop grand, on gaspille de l’énergie.</p>`,
 est:`<p>Optique qui transforme le faisceau de pompe pour qu’il se recouvre avec le mode du résonateur dans le milieu (adaptation de mode).</p>
<p class="eq">\\[ \\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s'} \\]</p>
<p>Lentille mince : \\( f \\) est la focale, \\( s \\) la distance à l’objet et \\( s' \\) à l’image.</p>
<p class="eq">\\[ w_0 \\approx \\frac{M^2\\lambda f}{\\pi w_{\\mathrm{ent}}} \\qquad z_{\\mathrm{R}} = \\frac{\\pi w_0^2}{M^2\\lambda} \\]</p>
<p>\\( w_{0} \\) est le rayon au foyer, \\( w_{\\mathrm{ent}} \\) le rayon sur la lentille, \\( M^{2} \\) la qualité du faisceau de pompe et \\( z_{\\mathrm{R}} \\) la longueur de Rayleigh.</p>
<ul><li>Rayon de pompe : 50–300 µm.</li><li>Diodes fibrées : cœur 100–400 µm, \\( \\mathrm{NA} \\approx 0.15\\text{–}0.22 \\).</li><li>Il convient d’avoir \\( w_{\\mathrm{pompe}} \\lesssim w_{\\mathrm{laser}} \\) dans le milieu.</li></ul>
<p><b>Erreur courante :</b> croire qu’un foyer plus petit est toujours meilleur. Avec un \\( M^{2} \\) élevé, la pompe diverge vite et le recouvrement se perd le long du cristal.</p>`,
 refs:[['RP Photonics: Mode matching','https://www.rp-photonics.com/mode_matching.html'],['RP Photonics: Focal length','https://www.rp-photonics.com/focal_length.html']]},

 lamp:{div:`<p>Les lampes flash sont des tubes de quartz remplis de xénon ou de krypton. Une forte décharge les fait briller un instant d’une lumière blanche très intense.</p>
<p>Ce sont des cousines du flash d’un appareil photo, mais bien plus puissantes.</p>
<p>Ce fut la façon classique de pomper les lasers à rubis et à Nd:YAG. Le premier laser, en 1960, utilisait une lampe en spirale.</p>`,
 est:`<p>Lampes à arc en gaz noble qui émettent un spectre large. Seule une petite partie tombe dans les bandes d’absorption du milieu.</p>
<p class="eq">\\[ V = K_0\\sqrt{I} \\]</p>
<p>Relation tension-courant de l’arc en régime de fort courant. \\( K_{0} \\) (\\( \\Omega\\cdot\\mathrm{A}^{1/2} \\)) dépend de la longueur, du diamètre et de la pression.</p>
<p class="eq">\\[ E_{\\mathrm{x}} \\approx 1.2\\times10^{4} \\cdot \\ell \\cdot d \\cdot \\sqrt{t_{\\mathrm{p}}} \\qquad \\text{durée de vie} \\propto \\left(\\frac{E}{E_{\\mathrm{x}}}\\right)^{-8.5} \\]</p>
<p>\\( E_{\\mathrm{x}} \\) est l’énergie d’explosion (J), avec \\( \\ell \\) et \\( d \\) en cm et \\( t_{\\mathrm{p}} \\) la durée d’impulsion en s. La durée de vie chute très vite lorsqu’on s’approche de \\( E_{\\mathrm{x}} \\).</p>
<ul><li>Gaz : Xe (impulsions) ou Kr (meilleur accord avec le Nd en continu).</li><li>Impulsions : 0.1–10 ms ; énergies de J à kJ.</li><li>Rendement total du laser : 1–3 %.</li></ul>
<p><b>Erreur courante :</b> comparer le rendement de la lampe à celui du laser. La lampe convertit bien l’électricité en lumière, mais la majeure partie de cette lumière n’est pas absorbée.</p>`,
 refs:[['RP Photonics: Flash lamps','https://www.rp-photonics.com/flash_lamps.html'],['RP Photonics: Lamp-pumped lasers','https://www.rp-photonics.com/lamp_pumped_lasers.html'],['Koechner, Solid-State Laser Engineering (6e éd., 2006), chap. 6','']]},

 refl:{div:`<p>Le réflecteur de la cavité de pompage entoure la lampe et le cristal. Il rassemble toute la lumière de la lampe sur le cristal.</p>
<p>Il fonctionne comme le réflecteur métallique d’une lampe de poche : sans lui, la lumière s’échapperait dans tous les sens.</p>
<p>Beaucoup ont la forme d’un cylindre elliptique plaqué or. La lampe se place à un foyer de l’ellipse et le cristal à l’autre.</p>`,
 est:`<p>Cavité qui transfère le rayonnement de la lampe vers le barreau actif. Elle peut être spéculaire (or, argent) ou diffuse (céramique, BaSO₄).</p>
<p class="eq">\\[ \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\qquad c = \\sqrt{a^2 - b^2} \\]</p>
<p>Dans une ellipse, tout rayon issu d’un foyer \\( (\\pm c, 0) \\) arrive à l’autre après une réflexion. \\( a \\) et \\( b \\) sont les demi-axes.</p>
<p class="eq">\\[ \\eta_{\\mathrm{t}} = \\frac{P_{\\mathrm{barreau}}}{P_{\\mathrm{lampe}}} \\]</p>
<p>Rendement de transfert : fraction de la lumière émise qui arrive au barreau.</p>
<ul><li>Or : \\( R \\gt 95\\,\\% \\) dans le proche infrarouge.</li><li>\\( \\eta_{\\mathrm{t}} \\) typique : 40–80 %.</li><li>Les cavités diffuses donnent un pompage plus uniforme.</li></ul>
<p><b>Erreur courante :</b> croire que l’ellipse focalise en un point. La lampe et le barreau ont une taille finie, donc l’image est floue et certains rayons n’arrivent pas.</p>`,
 refs:[['RP Photonics: Pump chambers','https://www.rp-photonics.com/pump_chambers.html'],['Koechner, Solid-State Laser Engineering (6e éd., 2006), chap. 6','']]},

 qsw:{div:`<p>Le Q-switch est un obturateur très rapide placé dans la cavité. Il bloque d’abord la lumière pendant que le milieu accumule de l’énergie. Puis il s’ouvre d’un coup.</p>
<p>C’est comme un barrage qui se remplit puis s’ouvre entièrement : une énorme vague sort en un instant.</p>
<p>On obtient ainsi des impulsions de quelques nanosecondes avec des puissances de mégawatts. On les utilise pour effacer des tatouages et marquer des métaux.</p>`,
 est:`<p>Modulateur de pertes (acousto-optique, électro-optique ou absorbant saturable) qui maintient la cavité sous le seuil pendant que l’inversion croît.</p>
<p class="eq">\\[ E \\approx (N_{\\mathrm{i}} - N_{\\mathrm{f}})\\,h\\nu\\,V \\]</p>
<p>\\( N_{\\mathrm{i}} \\) et \\( N_{\\mathrm{f}} \\) sont les inversions initiale et finale, \\( h\\nu \\) l’énergie du photon et \\( V \\) le volume du mode.</p>
<p class="eq">\\[ N_{\\mathrm{seuil}}\\ln\\frac{N_{\\mathrm{i}}}{N_{\\mathrm{f}}} = N_{\\mathrm{i}} - N_{\\mathrm{f}} \\]</p>
<p>\\( N_{\\mathrm{seuil}} \\) est l’inversion de seuil. Cette relation fixe la fraction extraite selon \\( r = N_{\\mathrm{i}}/N_{\\mathrm{seuil}} \\).</p>
<p class="eq">\\[ \\tau_{\\mathrm{c}} = \\frac{2L}{c\\delta} \\qquad P_{\\text{crête}} \\approx \\frac{E}{\\tau_{\\mathrm{p}}} \\]</p>
<p>\\( \\tau_{\\mathrm{c}} \\) est la durée de vie du photon ; la durée d’impulsion \\( \\tau_{\\mathrm{p}} \\) vaut quelques \\( \\tau_{\\mathrm{c}} \\).</p>
<ul><li>Impulsions : 1–100 ns ; énergies de µJ à J.</li><li>Cellule de Pockels en KD*P : tension quart d’onde ≈ 3–4 kV.</li><li>Passif : Cr⁴⁺:YAG pour 1064 nm.</li></ul>
<p><b>Erreur courante :</b> appliquer un Q-switch à des milieux à courte durée de vie (He-Ne, colorants). Leur niveau supérieur se vide en quelques ns et ne stocke pas d’énergie.</p>`,
 refs:[['RP Photonics: Q-switching','https://www.rp-photonics.com/q_switching.html'],['RP Photonics: Q-switches','https://www.rp-photonics.com/q_switches.html'],['Siegman, Lasers (1986), chap. 26','']]},

 med:{div:`<p>Le puissancemètre indique quelle énergie par seconde transporte le faisceau. Elle se mesure en watts ou en milliwatts.</p>
<p>Beaucoup fonctionnent comme un thermomètre : le faisceau chauffe une plaque noire et l’appareil mesure de combien elle s’échauffe.</p>
<p>Un pointeur rouge émet moins de 5 mW. Un laser de découpe industriel peut atteindre 10 kW ou plus.</p>`,
 est:`<p>Détecteur étalonné de puissance moyenne. Les détecteurs thermiques (thermopile) absorbent le faisceau ; ceux à photodiode convertissent les photons en courant.</p>
<p class="eq">\\[ \\mathcal{R} = \\frac{\\eta q\\lambda}{hc} \\qquad (\\mathrm{A/W}) \\]</p>
<p>Réponse d’une photodiode : \\( \\eta \\) est le rendement quantique, \\( q \\) la charge de l’électron, \\( \\lambda \\) la longueur d’onde.</p>
<p class="eq">\\[ P_{\\mathrm{moy}} = E_{\\mathrm{p}}\\,f_{\\mathrm{rep}} \\qquad P_{\\text{crête}} \\approx \\frac{E_{\\mathrm{p}}}{\\tau_{\\mathrm{p}}} \\]</p>
<p>\\( E_{\\mathrm{p}} \\) est l’énergie par impulsion, \\( f_{\\mathrm{rep}} \\) la cadence de répétition et \\( \\tau_{\\mathrm{p}} \\) la durée.</p>
<ul><li>Photodiode Si : \\( \\mathcal{R} \\approx 0.5\\,\\mathrm{A/W} \\) à 800 nm ; plage de nW à mW.</li><li>Thermopile : mW à kW ; réponse en secondes.</li><li>Détecteurs pyroélectriques pour l’énergie par impulsion.</li></ul>
<p><b>Erreur courante :</b> confondre puissance moyenne et puissance crête. Un laser de 1 W de moyenne avec des impulsions de 10 ns à 10 kHz a 10 kW de crête, ce qui peut endommager le capteur.</p>`,
 refs:[['RP Photonics: Optical power meters','https://www.rp-photonics.com/optical_power_meters.html'],['RP Photonics: Thermal detectors','https://www.rp-photonics.com/thermal_detectors.html']]},

 perilla:{div:`<p>Les montures tiennent les miroirs et possèdent des vis fines pour les incliner. Elles servent à aligner la cavité.</p>
<p>Aligner un laser, c’est faire en sorte que deux miroirs face à face se voient exactement de face. Une erreur de l’épaisseur d’un cheveu suffit à l’éteindre.</p>
<p>Un quart de tour de vis peut incliner le miroir de quelques millièmes de degré seulement. Cette précision est nécessaire.</p>`,
 est:`<p>Montures cinématiques : trois points d’appui et deux vis à pas fin contrôlent l’inclinaison sur deux axes sans jeu mécanique.</p>
<p class="eq">\\[ \\Delta\\theta = \\frac{p \\cdot n}{d} \\]</p>
<p>\\( p \\) est le pas de la vis, \\( n \\) le nombre de tours et \\( d \\) le bras de levier entre le pivot et la vis.</p>
<p class="eq">\\[ \\Delta\\theta_{\\mathrm{faisceau}} = 2\\,\\Delta\\theta_{\\mathrm{miroir}} \\]</p>
<p>Un miroir incliné d’un angle dévie le faisceau réfléchi du double. Dans la cavité, l’inclinaison déplace et fait tourner l’axe optique.</p>
<ul><li>Pas typique : 0.25–0.5 mm (80–100 tours par pouce pour des vis fines).</li><li>Avec \\( p = 0.25\\,\\mathrm{mm} \\) et \\( d = 25\\,\\mathrm{mm} \\) : 10 mrad par tour.</li><li>Tolérance d’un résonateur stable : de quelques dizaines à quelques centaines de µrad.</li></ul>
<p><b>Erreur courante :</b> tourner les vis au hasard. Il faut d’abord aligner avec un faisceau guide, puis « marcher le faisceau » avec deux miroirs de façon systématique.</p>`,
 refs:[['RP Photonics: Laser resonators','https://www.rp-photonics.com/laser_resonators.html'],['Siegman, Lasers (1986), chap. 19','']]},

 fibra:{div:`<p>La fibre dopée est un fil de verre, plus fin qu’un cheveu, avec des atomes d’ytterbium ou d’erbium en son centre. C’est là que la lumière est amplifiée.</p>
<p>C’est comme un très long tuyau de lumière : la lumière y voyage sur des mètres et prend de la force tout au long du chemin.</p>
<p>Les lasers à fibre d’ytterbium découpent l’acier dans les usines. Certains dépassent 10 kW avec un seul mode.</p>`,
 est:`<p>Fibre dont le cœur est dopé aux terres rares. À double gaine, la pompe multimode voyage dans la gaine interne et est absorbée en traversant le cœur.</p>
<p class="eq">\\[ \\mathrm{NA} = \\sqrt{n_1^2 - n_2^2} \\qquad V = \\frac{2\\pi a}{\\lambda} \\cdot \\mathrm{NA} \\]</p>
<p>\\( n_{1} \\) et \\( n_{2} \\) sont les indices du cœur et de la gaine, \\( a \\) le rayon du cœur. Elle est monomode si \\( V \\lt 2.405 \\).</p>
<p class="eq">\\[ \\alpha_{\\mathrm{gaine}} \\approx \\alpha_{\\text{cœur}} \\cdot \\frac{A_{\\text{cœur}}}{A_{\\mathrm{gaine}}} \\]</p>
<p>L’absorption de la pompe par la gaine évolue comme le rapport des aires.</p>
<ul><li>Yb : émet à 1030–1100 nm ; Er : 1530–1610 nm ; Tm : ≈ 2 µm.</li><li>Cœur : 5–30 µm ; gaine interne : 125–400 µm.</li><li>Longueur : 1–30 m.</li></ul>
<p><b>Erreur courante :</b> confondre la NA du cœur avec celle de la gaine interne. La pompe utilise la seconde, qui est bien plus grande (≈ 0.46).</p>`,
 refs:[['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html'],['RP Photonics: Double-clad fibers','https://www.rp-photonics.com/double_clad_fibers.html'],['RP Photonics: Rare-earth-doped fibers','https://www.rp-photonics.com/rare_earth_doped_fibers.html']]},

 fbg1:{div:`<p>Le réseau de Bragg arrière est un miroir gravé dans la fibre elle-même. Il réfléchit presque toute la lumière d’une seule couleur.</p>
<p>Imaginez un escalier avec des milliers de marches très fines. Chacune réfléchit un tout petit peu, et ensemble elles réfléchissent presque tout.</p>
<p>Les traits sont espacés d’un demi-micromètre. On les grave à la lumière ultraviolette à travers un masque.</p>`,
 est:`<p>Modulation périodique de l’indice dans le cœur. Il réfléchit une bande étroite autour de la longueur d’onde de Bragg et joue le rôle du miroir HR du laser à fibre.</p>
<p class="eq">\\[ \\lambda_{\\mathrm{B}} = 2n_{\\mathrm{eff}}\\Lambda \\]</p>
<p>\\( n_{\\mathrm{eff}} \\) est l’indice effectif du mode et \\( \\Lambda \\) la période du réseau.</p>
<p class="eq">\\[ R_{\\mathrm{max}} = \\tanh^2(\\kappa L) \\qquad \\kappa = \\frac{\\pi\\,\\Delta n\\,\\eta}{\\lambda} \\]</p>
<p>\\( \\kappa \\) est le coefficient de couplage, \\( L \\) la longueur du réseau, \\( \\Delta n \\) l’amplitude de la modulation et \\( \\eta \\) la fraction de puissance dans le cœur.</p>
<ul><li>Réflectivité arrière : &gt; 99 % ; largeur : 0.5–3 nm.</li><li>\\( \\Lambda \\approx 0.36\\,\\mathrm{\\mu m} \\) pour \\( \\lambda_{\\mathrm{B}} = 1064\\,\\mathrm{nm} \\).</li><li>Sensibilité : ≈ 10 pm/K et ≈ 1.2 pm/µε près de 1550 nm.</li></ul>
<p><b>Erreur courante :</b> penser que le réseau réfléchit la pompe. La pompe est loin de \\( \\lambda_{\\mathrm{B}} \\) et passe sans le voir.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['Kashyap, Fiber Bragg Gratings (2e éd., 2009)','']]},

 fbg2:{div:`<p>Le réseau de Bragg de sortie est un autre miroir dans la fibre. Celui-ci ne réfléchit qu’une partie de la lumière et laisse sortir le reste.</p>
<p>Il joue le rôle du coupleur de sortie, mais sans pièces séparées. Tout reste dans le verre et ne se désaligne pas.</p>
<p>Il réfléchit en général entre 5 % et 20 %. La fibre a tant de gain que cela suffit.</p>`,
 est:`<p>Réseau de Bragg à faible réflectivité qui ferme la cavité et extrait la puissance. Sa bande doit tomber à l’intérieur de celle du réseau arrière.</p>
<p class="eq">\\[ \\lambda_{\\mathrm{B}} = 2n_{\\mathrm{eff}}\\Lambda \\qquad R = \\tanh^2(\\kappa L) \\]</p>
<p>On utilise un \\( \\kappa L \\) petit pour obtenir un \\( R \\) faible.</p>
<p class="eq">\\[ \\Delta\\lambda \\approx \\frac{\\lambda_{\\mathrm{B}}^2}{\\pi n_{\\mathrm{eff}} L} \\cdot \\sqrt{(\\kappa L)^2 + \\pi^2} \\]</p>
<p>Largeur de bande entre zéros d’un réseau uniforme. Un réseau plus long donne une bande plus étroite.</p>
<ul><li>\\( R \\) : 5–20 % (forte puissance) ou jusqu’à 50 %.</li><li>Largeur : 0.05–1 nm, plus étroite que le réseau arrière.</li><li>Un désaccord thermique entre les réseaux réduit le recouvrement et la puissance.</li></ul>
<p><b>Erreur courante :</b> croire que les deux réseaux doivent être identiques. Celui de sortie est en général plus étroit afin de fixer le spectre du laser.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 carrete:{div:`<p>La bobine enroule les mètres de fibre dopée dans un petit espace. Ainsi, un laser à fibre tient dans une boîte.</p>
<p>C’est comme enrouler un tuyau d’arrosage : il tient dans un coin, mais si on le plie trop, l’eau ne passe plus.</p>
<p>Les fibres de forte puissance sont enroulées avec des rayons d’environ 5 à 15 cm. Les courber avec soin filtre même la lumière indésirable.</p>`,
 est:`<p>Support qui fixe la courbure de la fibre. La courbure introduit des pertes qui dépendent du mode et sert de filtre modal.</p>
<p class="eq">\\[ \\alpha_{\\mathrm{courb}} \\propto \\exp(-C \\cdot R_{\\mathrm{c}}) \\]</p>
<p>La perte par courbure croît exponentiellement quand le rayon \\( R_{\\mathrm{c}} \\) diminue ; \\( C \\) dépend du mode et du guide. Les modes d’ordre élevé souffrent en premier.</p>
<p class="eq">\\[ q_{\\mathrm{th}} = \\frac{P_{\\mathrm{abs}}\\,(1 - \\lambda_{\\mathrm{p}}/\\lambda_{\\mathrm{l}})}{\\ell} \\]</p>
<p>Chaleur par unité de longueur. La bobine évacue aussi cette chaleur hors de la fibre.</p>
<ul><li>Rayon d’enroulement : 5–15 cm (fibres à grande aire modale).</li><li>Les fibres de 125 µm tolèrent des rayons de quelques cm.</li><li>Chaleur : des dizaines de W/m dans les lasers de kW.</li></ul>
<p><b>Erreur courante :</b> enrouler « le plus serré possible ». Sous le rayon critique, on perd aussi le mode fondamental et la fibre peut casser.</p>`,
 refs:[['RP Photonics: Fibers','https://www.rp-photonics.com/fibers.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 empalme:{div:`<p>L’épissure relie deux fibres en les fondant avec un arc électrique. Le combineur rassemble la lumière de plusieurs diodes de pompage dans une seule fibre.</p>
<p>C’est comme souder deux tuyaux pour que l’eau passe sans fuite. S’ils sont mal alignés, on perd de la lumière et la jonction chauffe.</p>
<p>Une bonne épissure perd moins de 1 % de la lumière. Un combineur peut rassembler 7 ou 19 diodes dans une fibre.</p>`,
 est:`<p>Épissure par fusion entre fibres et combineur de pompe (N+1)×1 : faisceaux de fibres de pompe fusionnées et effilées sur la gaine de la fibre active.</p>
<p class="eq">\\[ \\eta = \\left[\\frac{2w_1w_2}{w_1^2 + w_2^2}\\right]^2 \\]</p>
<p>Couplage entre modes gaussiens de rayons \\( w_{1} \\) et \\( w_{2} \\) parfaitement centrés. La perte en dB vaut \\( -10\\log_{10}\\eta \\).</p>
<p class="eq">\\[ D_{\\mathrm{sortie}} \\cdot \\mathrm{NA}_{\\mathrm{sortie}} \\ge \\sqrt{N} \\cdot D_{\\mathrm{ent}} \\cdot \\mathrm{NA}_{\\mathrm{ent}} \\]</p>
<p>Conservation de la brillance (étendue) : on ne peut pas concentrer \\( N \\) fibres dans une plus petite sans augmenter la NA.</p>
<ul><li>Épissure entre fibres identiques : &lt; 0.05 dB.</li><li>Combineur : transmission de pompe &gt; 95 %.</li><li>Une mauvaise épissure peut chauffer et brûler le revêtement.</li></ul>
<p><b>Erreur courante :</b> ignorer la lumière qui s’échappe dans le revêtement polymère. En forte puissance, il faut l’évacuer avec un extracteur de lumière de gaine.</p>`,
 refs:[['RP Photonics: Fiber splices','https://www.rp-photonics.com/fiber_splices.html'],['RP Photonics: Fiber couplers','https://www.rp-photonics.com/fiber_couplers.html']]},

 chip:{div:`<p>La puce de diode laser est un cristal semi-conducteur de la taille d’un grain de sel. Le courant électrique s’y transforme directement en lumière laser.</p>
<p>C’est un cousin de la LED, mais avec des miroirs à ses extrémités. Cette différence en fait un laser.</p>
<p>On en trouve une dans chaque lecteur de code-barres et chaque pointeur. Elles pompent aussi presque tous les lasers à cristal et à fibre modernes.</p>`,
 est:`<p>Jonction p-n (avec puits quantiques) où électrons et trous se recombinent de façon stimulée. La cavité est formée par les faces de la puce elle-même.</p>
<p class="eq">\\[ \\lambda \\approx \\frac{hc}{E_{\\mathrm{g}}} \\;\\to\\; \\lambda(\\mathrm{\\mu m}) \\approx \\frac{1.24}{E_{\\mathrm{g}}(\\mathrm{eV})} \\]</p>
<p>\\( E_{\\mathrm{g}} \\) est l’énergie de bande interdite effective du matériau actif.</p>
<p class="eq">\\[ P = \\eta_{\\mathrm{d}}\\left(\\frac{h\\nu}{q}\\right)(I - I_{\\mathrm{seuil}}) \\qquad I_{\\mathrm{seuil}}(T) = I_0\\,e^{T/T_0} \\]</p>
<p>\\( \\eta_{\\mathrm{d}} \\) est le rendement différentiel externe, \\( I \\) le courant et \\( T_{0} \\) la température caractéristique.</p>
<ul><li>AlGaInP : 635–690 nm ; GaAs/AlGaAs : 780–870 nm ; InGaAs : 900–1100 nm ; InGaAsP : 1300–1550 nm.</li><li>Longueur de cavité : 0.3–5 mm.</li><li>Pente : ≈ 1 W/A près de 900 nm.</li><li>\\( T_{0} \\) : 50–200 K.</li></ul>
<p><b>Erreur courante :</b> l’alimenter à tension fixe. Il faut contrôler le courant ; un bref pic ou une décharge électrostatique le détruit.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Semiconductor lasers','https://www.rp-photonics.com/semiconductor_lasers.html'],['Coldren, Corzine et Mašanović, Diode Lasers and Photonic Integrated Circuits (2e éd., 2012)','']]},

 caras:{div:`<p>Les facettes de la puce sont ses deux extrémités. Elles font office de miroirs de la diode laser.</p>
<p>On les obtient en cassant le cristal, comme lorsqu’on coupe du verre en le rayant. La surface est lisse à l’échelle atomique.</p>
<p>Une facette non traitée réfléchit déjà environ un tiers de la lumière. Avec des couches spéciales, l’une devient presque un miroir total et l’autre laisse sortir le faisceau.</p>`,
 est:`<p>Facettes obtenues par clivage le long de plans cristallins. Elles forment un court résonateur Fabry-Pérot, souvent avec des traitements HR et AR.</p>
<p class="eq">\\[ R = \\left(\\frac{n - 1}{n + 1}\\right)^2 \\]</p>
<p>Réflexion de Fresnel en incidence normale ; avec \\( n \\approx 3.5 \\), on obtient \\( R \\approx 0.31 \\).</p>
<p class="eq">\\[ \\Delta\\lambda = \\frac{\\lambda^2}{2n_{\\mathrm{g}}L} \\]</p>
<p>Écart entre modes longitudinaux, avec \\( n_{\\mathrm{g}} \\) l’indice de groupe et \\( L \\) la longueur de la puce.</p>
<ul><li>Facette arrière : \\( R \\approx 90\\text{–}98\\,\\% \\) ; facette avant : \\( R \\approx 1\\text{–}10\\,\\% \\) dans les diodes de puissance.</li><li>\\( n_{\\mathrm{g}} \\approx 4 \\) ; avec \\( L = 1\\,\\mathrm{mm} \\) et \\( \\lambda = 980\\,\\mathrm{nm} \\) : \\( \\Delta \\lambda \\approx 0.12\\,\\mathrm{nm} \\).</li><li>Le dommage optique catastrophique (COD) sur la facette limite la puissance.</li></ul>
<p><b>Erreur courante :</b> croire que la puce a besoin de miroirs externes. Les facettes elles-mêmes assurent la rétroaction, car le gain du semi-conducteur est très élevé.</p>`,
 refs:[['RP Photonics: Edge-emitting semiconductor lasers','https://www.rp-photonics.com/edge_emitting_semiconductor_lasers.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 disip:{div:`<p>Le dissipateur éloigne la chaleur de la puce. Une diode laser convertit en lumière environ la moitié de l’énergie ; l’autre moitié est de la chaleur.</p>
<p>C’est comme le radiateur d’une voiture : sans lui, le moteur surchauffe en quelques minutes.</p>
<p>Si la puce chauffe, sa couleur change et sa durée de vie raccourcit. C’est pourquoi on la brase avec une soudure or-étain sur des bases en cuivre ou en céramique.</p>`,
 est:`<p>Embase et dissipateur qui conduisent la chaleur de la zone active. On recherche une faible résistance thermique et un coefficient de dilatation compatible.</p>
<p class="eq">\\[ \\Delta T_{\\mathrm{j}} = R_{\\mathrm{th}} \\cdot P_{\\mathrm{diss}}, \\qquad P_{\\mathrm{diss}} = IV - P_{\\mathrm{opt}} \\]</p>
<p>\\( \\Delta T_{\\mathrm{j}} \\) est l’élévation de température de la jonction, \\( R_{\\mathrm{th}} \\) la résistance thermique (K/W) et \\( P_{\\mathrm{diss}} \\) la puissance dissipée.</p>
<p class="eq">\\[ \\frac{d\\lambda}{dT} \\approx 0.3\\,\\mathrm{nm/K} \\qquad \\text{(GaAs, diodes Fabry-Pérot)} \\]</p>
<p>Le décalage avec la température suit la bande interdite.</p>
<ul><li>\\( R_{\\mathrm{th}} \\) : 1–10 K/W pour un émetteur ; ≈ 0.3–1 K/W pour une barrette.</li><li>Matériaux : Cu, CuW, AlN, diamant CVD ; soudure AuSn.</li><li>Rendement électrique : 50–70 %.</li></ul>
<p><b>Erreur courante :</b> fixer la température du boîtier et supposer fixe celle de la puce. La jonction est plus chaude et sa température change avec le courant.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Diode bars','https://www.rp-photonics.com/diode_bars.html']]},

 colim:{div:`<p>La lentille de collimation redresse la lumière qui sort de la diode. Sans elle, le faisceau s’ouvrirait comme un éventail.</p>
<p>La sortie de la puce est une fente très fine. C’est pourquoi la lumière s’ouvre beaucoup dans une direction et peu dans l’autre, comme l’eau d’un tuyau aplati.</p>
<p>C’est en général une lentille cylindrique de moins d’un millimètre, collée presque sur la puce.</p>`,
 est:`<p>Optique qui collimate le faisceau très astigmate de la diode. La zone active mesure ≈ 1 µm de haut et de 1 à 100 µm de large.</p>
<p class="eq">\\[ \\theta \\approx \\frac{\\lambda}{\\pi w_0} \\qquad \\text{(demi-angle, faisceau gaussien)} \\]</p>
<p>\\( w_{0} \\) est le rayon du col. C’est pourquoi l’axe rapide (vertical) diverge bien plus que l’axe lent.</p>
<p class="eq">\\[ D \\approx 2f\\tan\\theta_{1/2} \\]</p>
<p>\\( D \\) est le diamètre du faisceau collimaté, \\( f \\) la focale et \\( \\theta_{1/2} \\) le demi-angle de divergence.</p>
<ul><li>Axe rapide : 30–40° (FWHM) ; axe lent : 6–12°.</li><li>Collimateur d’axe rapide (FAC) : \\( f \\approx 0.1\\text{–}1\\,\\mathrm{mm} \\), asphérique.</li><li>On utilise aussi un collimateur d’axe lent ou des prismes anamorphoseurs.</li></ul>
<p><b>Erreur courante :</b> attendre un faisceau rond d’une seule lentille sphérique. Le faisceau sort elliptique et astigmate, et chaque axe demande sa propre correction.</p>`,
 refs:[['RP Photonics: Cylindrical lenses','https://www.rp-photonics.com/cylindrical_lenses.html'],['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html']]},

 chorro:{div:`<p>Le jet de colorant est une fine nappe de liquide qui s’écoule à grande vitesse. Le colorant dissous est le milieu actif.</p>
<p>C’est comme un jet d’eau plat de fontaine, mais fait d’un colorant fluorescent qui brille sous la lumière de pompe.</p>
<p>Avec différents colorants, on couvre tout le visible. La rhodamine 6G, la plus utilisée, émet du jaune-orangé.</p>`,
 est:`<p>Nappe liquide libre, sans fenêtres, à l’angle de Brewster. Le flux renouvelle les molécules avant qu’elles ne s’accumulent dans l’état triplet ou ne se dégradent.</p>
<p class="eq">\\[ t_{\\mathrm{transit}} = \\frac{2w}{v} \\]</p>
<p>\\( w \\) est le rayon du foyer de pompe et \\( v \\) la vitesse du jet. Il doit être inférieur au temps de formation des triplets.</p>
<p class="eq">\\[ g = \\sigma_{\\mathrm{e}}N_1 - \\sigma_{\\mathrm{T}}N_{\\mathrm{T}} \\]</p>
<p>\\( \\sigma_{\\mathrm{e}} \\) est la section d’émission, \\( N_{1} \\) la population du singulet excité et \\( \\sigma_{\\mathrm{T}}N_{\\mathrm{T}} \\) l’absorption depuis le triplet.</p>
<ul><li>Épaisseur : 0.1–0.3 mm ; vitesse : ≈ 10 m/s.</li><li>Concentration : 10⁻⁴–10⁻³ mol/L.</li><li>Rhodamine 6G : ≈ 560–640 nm.</li></ul>
<p><b>Erreur courante :</b> croire que le flux ne fait que refroidir. Sa fonction principale en continu est d’évacuer les molécules piégées dans le triplet.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html'],['Schäfer (éd.), Dye Lasers (3e éd., 1990)','']]},

 bombacol:{div:`<p>La pompe de circulation déplace le colorant d’un réservoir jusqu’à la buse du jet, puis le ramène.</p>
<p>C’est comme la pompe d’un aquarium : elle garde le liquide toujours en mouvement et le fait passer par un filtre.</p>
<p>Le réservoir contient d’un demi-litre à plusieurs litres. Ainsi, une même molécule travaille peu de temps avant de se reposer.</p>`,
 est:`<p>Pompe (à engrenages ou centrifuge) qui donne une pression stable à la buse. Le bruit de pression devient du bruit d’amplitude dans le laser.</p>
<p class="eq">\\[ v \\approx \\sqrt{\\frac{2\\Delta p}{\\rho}} \\]</p>
<p>Équation de Bernoulli : \\( \\Delta p \\) est la chute de pression dans la buse et \\( \\rho \\) la masse volumique du solvant.</p>
<p class="eq">\\[ Q = v \\cdot A_{\\mathrm{buse}} \\]</p>
<p>\\( Q \\) est le débit et \\( A_{\\mathrm{buse}} \\) la section de sortie de la buse.</p>
<ul><li>Pression : 1–10 bar.</li><li>Solvant : éthylène glycol (\\( \\rho \\approx 1.1\\,\\mathrm{g/cm^3} \\)), pour sa viscosité.</li><li>Filtre de ≈ 1 µm pour éviter les particules dans le jet.</li></ul>
<p><b>Erreur courante :</b> ignorer les bulles et les pulsations. Une bulle dans le jet diffuse le faisceau et éteint le laser un instant.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html']]},

 brewster:{div:`<p>Les fenêtres de Brewster ferment les extrémités du tube. Elles sont inclinées selon un angle précis.</p>
<p>À cet angle, la lumière qui vibre dans une certaine direction passe sans aucune réflexion. C’est comme si le verre devenait invisible pour elle.</p>
<p>C’est pourquoi beaucoup de lasers à gaz sortent polarisés. C’est le même effet qu’utilisent les lunettes de soleil polarisantes contre les reflets.</p>`,
 est:`<p>Fenêtres inclinées à l’angle de Brewster : la polarisation p ne subit aucune réflexion. La polarisation s perd à chaque surface et se trouve supprimée.</p>
<p class="eq">\\[ \\tan\\theta_{\\mathrm{B}} = n \\]</p>
<p>\\( \\theta_{\\mathrm{B}} \\) se mesure depuis la normale et \\( n \\) est l’indice de la fenêtre (avec de l’air de l’autre côté).</p>
<p class="eq">\\[ R_{\\mathrm{s}} = \\frac{\\sin^2(\\theta_{\\mathrm{i}} - \\theta_{\\mathrm{t}})}{\\sin^2(\\theta_{\\mathrm{i}} + \\theta_{\\mathrm{t}})} \\qquad R_{\\mathrm{p}}(\\theta_{\\mathrm{B}}) = 0 \\]</p>
<p>Formules de Fresnel. \\( \\theta_{\\mathrm{t}} \\) est l’angle réfracté.</p>
<ul><li>Silice fondue \\( (n \\approx 1.45) \\) : \\( \\theta_{\\mathrm{B}} \\approx 55.4^\\circ \\) ; \\( R_{\\mathrm{s}} \\approx 13\\,\\% \\) par surface.</li><li>ZnSe dans le CO₂ \\( (n \\approx 2.4) \\) : \\( \\theta_{\\mathrm{B}} \\approx 67^\\circ \\).</li><li>Perte pour p : limitée par le désaccord angulaire et la saleté.</li></ul>
<p><b>Erreur courante :</b> croire que la fenêtre absorbe la lumière s. Elle ne fait que la réfléchir hors de l’axe ; cette perte empêche la polarisation s d’atteindre le seuil.</p>`,
 refs:[['RP Photonics: Brewster windows','https://www.rp-photonics.com/brewster_windows.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 chaqueta:{div:`<p>La chemise de refroidissement est un tube extérieur dans lequel circule de l’eau. Elle évacue la chaleur que produit le laser.</p>
<p>Elle fonctionne comme le circuit de refroidissement d’une voiture : l’eau passe, emporte la chaleur et ressort plus tiède.</p>
<p>Un laser CO₂ de 100 W a besoin d’eau en circulation en permanence. Sans elle, le tube perd de la puissance en quelques minutes.</p>`,
 est:`<p>Enveloppe avec circulation de liquide de refroidissement (eau déionisée) autour du tube ou du barreau. Elle maintient stable la température du gaz ou du cristal.</p>
<p class="eq">\\[ P_{\\mathrm{th}} = \\dot{m}\\,c_{\\mathrm{p}}\\,\\Delta T \\]</p>
<p>\\( \\dot{m} \\) est le débit massique, \\( c_{\\mathrm{p}} \\) la capacité thermique massique (eau ≈ 4.18 kJ/(kg·K)) et \\( \\Delta T \\) l’écart entre la sortie et l’entrée.</p>
<p class="eq">\\[ \\eta_{\\mathrm{laser}} = \\frac{P_{\\mathrm{sortie}}}{P_{\\text{élec}}} \\;\\to\\; P_{\\mathrm{th}} \\approx (1 - \\eta)\\,P_{\\text{élec}} \\]</p>
<p>Presque toute la puissance électrique qui ne sort pas sous forme de faisceau finit dans l’eau.</p>
<ul><li>CO₂ : rendement 10–20 % ; refroidissement à 15–25 °C.</li><li>Débit : 1–10 L/min.</li><li>Avec 1 L/min et \\( \\Delta T = 5\\,\\mathrm{K} \\), on évacue ≈ 350 W.</li></ul>
<p><b>Erreur courante :</b> utiliser de l’eau du robinet. Les ions conduisent le courant dans les zones à haute tension et forment des dépôts qui bloquent le flux.</p>`,
 refs:[['RP Photonics: CO2 lasers','https://www.rp-photonics.com/co2_lasers.html'],['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html']]},

 caja:{div:`<p>La chambre de décharge du laser à excimère est une boîte métallique remplie de gaz sous pression. À l’intérieur, une décharge électrique très brève traverse le gaz.</p>
<p>Le gaz forme des molécules qui n’existent que tant qu’elles sont excitées. En émettant de la lumière, elles se défont aussitôt.</p>
<p>Ces lasers émettent dans l’ultraviolet. On les utilise pour fabriquer des puces électroniques et pour la chirurgie de la myopie.</p>`,
 est:`<p>Enceinte à décharge transverse à haute pression avec préionisation. Le milieu est un dimère excité de gaz noble et d’halogène (KrF*, ArF*, XeCl*).</p>
<p class="eq">\\[ \\mathrm{Kr}^* + \\mathrm{F_2} \\to \\mathrm{KrF}^* + \\mathrm{F} \\qquad \\mathrm{KrF}^* \\to \\mathrm{Kr} + \\mathrm{F} + h\\nu \\]</p>
<p>L’état inférieur est répulsif et se dissocie en ≈ 1 ps, donc l’inversion est automatique.</p>
<p class="eq">\\[ E_{\\mathrm{photon}}(\\mathrm{eV}) \\approx \\frac{1240}{\\lambda(\\mathrm{nm})} \\]</p>
<p>Le KrF à 248 nm donne des photons de 5.0 eV ; l’ArF à 193 nm, de 6.4 eV.</p>
<ul><li>ArF 193 nm, KrF 248 nm, XeCl 308 nm, XeF 351 nm.</li><li>Pression : 2–4 bar, surtout Ne ou He ; halogène ≈ 0.1 %.</li><li>Impulsions : 10–30 ns ; 10 Hz à 6 kHz ; énergies de mJ à J.</li></ul>
<p><b>Erreur courante :</b> penser qu’un « excimère » est toujours un dimère d’atomes identiques. Ceux utilisés en pratique sont des exciplexes, formés de deux espèces différentes.</p>`,
 refs:[['RP Photonics: Excimer lasers','https://www.rp-photonics.com/excimer_lasers.html'],['Svelto, Principles of Lasers (5e éd., 2010), chap. 10','']]},

 camara:{div:`<p>La chambre de réaction est l’endroit où deux gaz se mélangent et réagissent. La réaction chimique elle-même produit les molécules excitées.</p>
<p>C’est comme un feu de camp qui, au lieu de chaleur, donne une lumière ordonnée. Pas besoin de prise électrique : l’énergie vient des produits chimiques.</p>
<p>Le laser au fluorure d’hydrogène émet dans l’infrarouge près de 2.7 µm. Il a été testé comme arme avec des puissances de mégawatts.</p>`,
 est:`<p>Zone de mélange où une réaction exothermique laisse les produits dans des états vibrationnels élevés. L’exemple typique est le laser HF.</p>
<p class="eq">\\[ \\mathrm{F} + \\mathrm{H_2} \\to \\mathrm{HF}(v) + \\mathrm{H} \\qquad (\\Delta H \\approx -132\\,\\mathrm{kJ/mol}) \\]</p>
<p>\\( v \\) est le niveau vibrationnel. La réaction favorise \\( v = 2 \\) et 3, ce qui donne une inversion entre niveaux vibrationnels.</p>
<p class="eq">\\[ \\nu_{\\mathrm{P}}(J) = \\nu_v - (B' + B'')J + (B' - B'')J^2 \\]</p>
<p>Branche P de la transition vibro-rotationnelle. Il peut y avoir du gain avec une inversion partielle, même sans inversion vibrationnelle totale.</p>
<ul><li>HF : 2.6–3.0 µm ; DF : 3.6–4.2 µm.</li><li>COIL (oxygène-iode) : 1.315 µm.</li><li>Pression dans la cavité : quelques mbar à quelques dizaines de mbar.</li></ul>
<p><b>Erreur courante :</b> supposer que la lumière provient de la combustion. C’est de l’émission stimulée entre niveaux vibrationnels des molécules produites.</p>`,
 refs:[['Svelto, Principles of Lasers (5e éd., 2010), chap. 10','']]},

 toberas:{div:`<p>Les tuyères accélèrent le gaz à des vitesses supersoniques avant qu’il n’arrive dans la zone du laser.</p>
<p>En se détendant si vite, le gaz se refroidit, comme une bombe aérosol paraît froide quand le gaz en sort.</p>
<p>Le gaz froid vide les niveaux d’énergie bas. Il devient ainsi plus facile d’avoir plus de molécules en haut qu’en bas.</p>`,
 est:`<p>Ensemble de tuyères convergentes-divergentes. Elles détendent le gaz pour abaisser sa température et sa pression, et figent la distribution vibrationnelle.</p>
<p class="eq">\\[ \\frac{T}{T_0} = \\left[1 + \\frac{(\\gamma - 1)M^2}{2}\\right]^{-1} \\]</p>
<p>Détente isentropique : \\( T_{0} \\) est la température d’arrêt, \\( M \\) le nombre de Mach et \\( \\gamma \\) le rapport des chaleurs spécifiques.</p>
<p class="eq">\\[ \\frac{A}{A^*} = \\frac{1}{M}\\left[\\frac{2}{\\gamma + 1}\\left(1 + \\frac{(\\gamma - 1)M^2}{2}\\right)\\right]^{\\frac{\\gamma + 1}{2(\\gamma - 1)}} \\]</p>
<p>A* est la section du col. Elle fixe le Mach de sortie.</p>
<ul><li>Mach de sortie : 2–4.</li><li>Température après la détente : ≈ 100–400 K.</li><li>On les utilise aussi dans les lasers CO₂ gazodynamiques.</li></ul>
<p><b>Erreur courante :</b> croire que la tuyère ne fait que transporter le gaz. Le refroidissement par détente est essentiel pour l’inversion et pour affiner la raie.</p>`,
 refs:[['Anderson, Gasdynamic Lasers: An Introduction (1976)','']]},

 escape:{div:`<p>L’échappement évacue les gaz usés de la chambre du laser. Il maintient le flux continu et abaisse la pression.</p>
<p>C’est comme le pot d’échappement d’une voiture : sans lui, les gaz s’accumuleraient et le moteur s’étoufferait.</p>
<p>Dans un laser chimique, les gaz de sortie sont toxiques et corrosifs, comme le fluorure d’hydrogène. Il faut les traiter avant de les rejeter.</p>`,
 est:`<p>Diffuseur et système de vide ou éjecteurs qui récupèrent la pression et évacuent les produits de réaction. Ils évitent la désactivation par collisions et le blocage thermique.</p>
<p class="eq">\\[ \\dot{m} = \\rho\\,v\\,A \\]</p>
<p>Débit massique à évacuer en continu : masse volumique fois vitesse fois section.</p>
<p class="eq">\\[ \\frac{p_{\\mathrm{sortie}}}{p_{\\mathrm{cav}}} \\gt 1 \\qquad \\text{(récupération de pression dans le diffuseur)} \\]</p>
<p>Le diffuseur décélère l’écoulement supersonique et élève sa pression pour pouvoir le rejeter.</p>
<ul><li>Pression dans la cavité : quelques mbar à quelques dizaines de mbar.</li><li>Gaz : HF, He, DF ; ils exigent un lavage chimique.</li><li>Les systèmes de forte puissance consomment des kg de réactifs par seconde.</li></ul>
<p><b>Erreur courante :</b> voir l’échappement comme un élément secondaire. Si la pression monte, le HF froid désactive les molécules excitées et le gain chute.</p>`,
 refs:[['Svelto, Principles of Lasers (5e éd., 2010), chap. 10','']]},

 canon:{div:`<p>L’accélérateur lance des électrons presque à la vitesse de la lumière. Ces électrons sont le « milieu actif » du laser à électrons libres.</p>
<p>C’est comme une très longue piste de lancement : chaque tronçon donne une poussée électrique aux électrons.</p>
<p>Les plus grands lasers à rayons X utilisent des accélérateurs de plus d’un kilomètre. Ils permettent de filmer des molécules en mouvement.</p>`,
 est:`<p>Canon à électrons (photo-injecteur) suivi d’un accélérateur linéaire radiofréquence. Il produit des faisceaux de haute énergie, de faible émittance et de fort courant crête.</p>
<p class="eq">\\[ \\gamma = \\frac{E}{m_{\\mathrm{e}}c^2} = 1 + \\frac{E_{\\mathrm{k}}}{0.511\\,\\mathrm{MeV}} \\]</p>
<p>\\( \\gamma \\) est le facteur de Lorentz, \\( E \\) l’énergie totale et \\( E_{\\mathrm{k}} \\) l’énergie cinétique de l’électron.</p>
<p class="eq">\\[ \\varepsilon_{\\mathrm{n}} \\le \\frac{\\gamma\\lambda}{4\\pi} \\]</p>
<p>Critère approximatif : l’émittance normalisée \\( \\varepsilon_{\\mathrm{n}} \\) doit être comparable ou inférieure à celle du faisceau lumineux pour qu’il y ait un gain efficace.</p>
<ul><li>FEL infrarouges : 10–100 MeV.</li><li>FEL à rayons X durs : 6–17.5 GeV (LCLS, European XFEL).</li><li>Courant crête : 1–5 kA ; \\( \\varepsilon_{\\mathrm{n}} \\approx 0.3\\text{–}1\\,\\mathrm{mm\\cdot mrad} \\).</li></ul>
<p><b>Erreur courante :</b> penser que les électrons passent entre des niveaux atomiques. Ils sont libres ; la longueur d’onde est fixée par leur énergie et par l’onduleur.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang et Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 ondulador:{div:`<p>L’onduleur est une longue rangée d’aimants aux pôles alternés. Il fait zigzaguer les électrons à leur passage.</p>
<p>Chaque fois qu’un électron change de direction, il émet de la lumière. C’est comme un skieur de slalom qui lance des éclats à chaque virage.</p>
<p>Plus les électrons vont vite, plus la longueur d’onde de la lumière est courte. C’est ainsi qu’on arrive aux rayons X.</p>`,
 est:`<p>Réseau périodique d’aimants qui impose un mouvement transverse sinusoïdal. L’interaction avec la lumière regroupe les électrons (microbunching) et produit une émission cohérente.</p>
<p class="eq">\\[ \\lambda = \\frac{\\lambda_{\\mathrm{u}}\\,(1 + K^2/2)}{2\\gamma^2} \\]</p>
<p>\\( \\lambda_{\\mathrm{u}} \\) est la période de l’onduleur, \\( \\gamma \\) le facteur de Lorentz et \\( K \\) le paramètre de l’onduleur.</p>
<p class="eq">\\[ K = \\frac{eB_0\\lambda_{\\mathrm{u}}}{2\\pi m_{\\mathrm{e}}c} \\approx 0.934 \\cdot B_0[\\mathrm{T}] \\cdot \\lambda_{\\mathrm{u}}[\\mathrm{cm}] \\]</p>
<p>\\( B_{0} \\) est le champ magnétique maximal sur l’axe.</p>
<ul><li>\\( \\lambda_{\\mathrm{u}} \\) : 1–10 cm ; \\( K \\approx 1\\text{–}4 \\).</li><li>Longueur : quelques mètres (infrarouge) à plus de 100 m (rayons X).</li><li>Exemple : \\( \\gamma \\approx 2\\times10^{4} \\), \\( \\lambda_{\\mathrm{u}} = 3\\,\\mathrm{cm} \\), \\( K = 3 \\to \\lambda \\approx 0.2\\,\\mathrm{nm} \\).</li></ul>
<p><b>Erreur courante :</b> oublier le facteur \\( 2\\gamma^2 \\). La contraction relativiste et l’effet Doppler réduisent la période de centimètres à nanomètres.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang et Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 dump:{div:`<p>L’absorbeur de faisceau reçoit les électrons une fois qu’ils ont produit la lumière. Il les arrête en toute sécurité.</p>
<p>C’est comme le filet au bout d’un stand de tir : il arrête ce qui ne sert plus avant que cela fasse des dégâts.</p>
<p>Les électrons transportent beaucoup d’énergie. En freinant, ils produisent de la chaleur et du rayonnement, c’est pourquoi l’absorbeur est enterré dans du béton.</p>`,
 est:`<p>Bloc de matériau de faible numéro atomique, refroidi et entouré d’un blindage. Il absorbe l’énergie du faisceau d’électrons et confine le rayonnement secondaire.</p>
<p class="eq">\\[ P = E_{\\mathrm{faisceau}} \\cdot \\bar{I} \\]</p>
<p>Puissance déposée : énergie par électron (en eV, numériquement V) fois le courant moyen \\( \\bar{I} \\).</p>
<p class="eq">\\[ X_0\\text{ : longueur de radiation ; } \\quad I(x) \\propto e^{-x/X_0} \\]</p>
<p>Les électrons de haute énergie perdent de l’énergie par rayonnement de freinage (bremsstrahlung) sur des distances de l’ordre de \\( X_{0} \\), en générant des gerbes.</p>
<ul><li>Matériaux : graphite, aluminium, cuivre ; refroidissement à l’eau.</li><li>\\( X_{0} \\) : ≈ 19 cm dans le graphite, ≈ 1.4 cm dans le cuivre.</li><li>Puissances : W à des centaines de kW.</li></ul>
<p><b>Erreur courante :</b> penser qu’il suffit d’arrêter les électrons. Les gerbes produisent des rayons gamma et des neutrons qui exigent un blindage épais.</p>`,
 refs:[['RP Photonics: Beam dumps','https://www.rp-photonics.com/beam_dumps.html'],['Particle Data Group, Review of Particle Physics: Passage of particles through matter','']]},

 ktp:{div:`<p>Le cristal doubleur convertit la lumière infrarouge en lumière de longueur d’onde moitié. Ainsi, l’infrarouge de 1064 nm devient du vert à 532 nm.</p>
<p>C’est comme si deux photons fusionnaient en un seul d’énergie double. La couleur change sans perdre l’ordre du faisceau.</p>
<p>Les pointeurs verts contiennent un cristal de ce type, souvent du KTP. C’est pourquoi ils peuvent émettre un peu d’infrarouge dangereux s’il leur manque un filtre.</p>`,
 est:`<p>Cristal non linéaire non centrosymétrique. Il génère le second harmonique (SHG) grâce à la susceptibilité du second ordre \\( \\chi^{(2)} \\).</p>
<p class="eq">\\[ \\Delta k = k_{2\\omega} - 2k_{\\omega} = 0 \\;\\Leftrightarrow\\; n(2\\omega) = n(\\omega) \\]</p>
<p>Accord de phase : obtenu par biréfringence, en choisissant l’angle, la polarisation et la température.</p>
<p class="eq">\\[ \\eta_{\\mathrm{SHG}} \\propto d_{\\mathrm{eff}}^2\\,L^2\\,I_{\\omega} \\cdot \\operatorname{sinc}^2(\\Delta k L/2) \\qquad L_{\\mathrm{c}} = \\pi/\\Delta k \\]</p>
<p>Rendement à faible conversion : \\( d_{\\mathrm{eff}} \\) est le coefficient non linéaire effectif, \\( L \\) la longueur, \\( I_{\\omega} \\) l’intensité fondamentale et \\( L_{\\mathrm{c}} \\) la longueur de cohérence.</p>
<ul><li>KTP (KTiOPO₄), type II pour 1064→532 nm : \\( d_{\\mathrm{eff}} \\approx 3\\,\\mathrm{pm/V} \\).</li><li>Longueur : 2–10 mm.</li><li>Autres : LBO, BBO, PPLN (quasi-accord de phase).</li></ul>
<p><b>Erreur courante :</b> croire que la conversion croît sans fin avec \\( L \\). Si \\( \\Delta k \\neq 0 \\), la puissance oscille avec une période \\( 2L_{\\mathrm{c}} \\) ; et avec des impulsions courtes, l’acceptance spectrale limite aussi la conversion.</p>`,
 refs:[['RP Photonics: Frequency doubling','https://www.rp-photonics.com/frequency_doubling.html'],['RP Photonics: Phase matching','https://www.rp-photonics.com/phase_matching.html'],['Boyd, Nonlinear Optics (3e éd., 2008), chap. 2','']]},

 sesam:{div:`<p>Le miroir à absorbant saturable est un miroir qui, au départ, absorbe un peu de lumière. Quand la lumière est très intense, il cesse d’absorber et réfléchit davantage.</p>
<p>C’est comme une porte qui ne s’ouvre qu’avec une forte poussée. Les éclats intenses passent ; la lumière faible reste.</p>
<p>Il permet d’obtenir des impulsions de picosecondes ou de femtosecondes. Elles sont si courtes que la lumière avance de moins d’un millimètre pendant l’une d’elles.</p>`,
 est:`<p>Miroir semi-conducteur (SESAM) : un miroir de Bragg avec des puits quantiques absorbants. Sa perte diminue avec la fluence et favorise les pics intenses (verrouillage de modes passif).</p>
<p class="eq">\\[ \\alpha(I) = \\frac{\\alpha_0}{1 + I/I_{\\mathrm{sat}}} \\]</p>
<p>Absorption saturable pour la lumière continue : \\( \\alpha_{0} \\) est l’absorption non saturée et \\( I_{\\mathrm{sat}} \\) l’intensité de saturation.</p>
<p class="eq">\\[ E_{\\mathrm{p}}^2 \\gt E_{\\mathrm{sat,L}}\\,E_{\\mathrm{sat,A}}\\,\\Delta R \\]</p>
<p>Critère contre le verrouillage de modes avec Q-switch : \\( E_{\\mathrm{p}} \\) est l’énergie de l’impulsion intracavité, \\( E_{\\mathrm{sat,L}} \\) et \\( E_{\\mathrm{sat,A}} \\) les énergies de saturation du milieu et de l’absorbant, et \\( \\Delta R \\) la profondeur de modulation.</p>
<ul><li>Profondeur de modulation \\( \\Delta R \\) : 0.1–10 %.</li><li>Fluence de saturation : 10–100 µJ/cm².</li><li>Temps de récupération : ps à quelques dizaines de ps.</li></ul>
<p><b>Erreur courante :</b> croire que la durée de l’impulsion est égale au temps de récupération. Dans les solides, on obtient des impulsions plus courtes grâce à la dispersion et aux effets de soliton.</p>`,
 refs:[['RP Photonics: Semiconductor saturable absorber mirrors','https://www.rp-photonics.com/semiconductor_saturable_absorber_mirrors.html'],['RP Photonics: Mode locking','https://www.rp-photonics.com/mode_locking.html'],['Keller, Nature 424, 831 (2003)','']]},

 chipmicro:{div:`<p>La microcavité est un laser complet dans un cristal de moins d’un millimètre. Les miroirs sont déposés sur ses deux faces.</p>
<p>Elle est si courte qu’un seul « ton » de lumière y tient. Comme une corde de guitare très courte qui donne une note nette et aiguë.</p>
<p>Ces lasers tiennent au bout d’un doigt. On les utilise dans les pointeurs verts, la mesure de distances et le LIDAR.</p>`,
 est:`<p>Laser à microcavité (microchip) : milieu actif très mince avec des traitements déposés directement, souvent collé à un absorbant saturable ou à un cristal doubleur.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{FSR}} = \\frac{c}{2nL} \\]</p>
<p>Avec un \\( L \\) très petit, l’écart entre modes dépasse la largeur du gain et un seul mode longitudinal oscille.</p>
<p class="eq">\\[ \\tau_{\\mathrm{c}} = \\frac{2nL}{c\\delta} \\]</p>
<p>La durée de vie du photon est très courte. Avec un Q-switch passif, elle donne des impulsions sub-ns.</p>
<ul><li>Nd:YVO₄ : \\( L \\approx 0.2\\text{–}1\\,\\mathrm{mm} \\) ; \\( n \\approx 2.17 \\).</li><li>\\( L = 0.5\\,\\mathrm{mm} \\), \\( n = 2.17 \\) : \\( \\Delta \\nu_{\\mathrm{FSR}} \\approx 140\\,\\mathrm{GHz} \\).</li><li>Nd:YAG + Cr⁴⁺:YAG : impulsions de 0.3–2 ns.</li></ul>
<p><b>Erreur courante :</b> penser que « petit » implique une faible puissance crête. Des impulsions sub-ns de µJ atteignent des kW de puissance crête.</p>`,
 refs:[['RP Photonics: Microchip lasers','https://www.rp-photonics.com/microchip_lasers.html']]},

 objetivo:{div:`<p>L’objectif de microscope est un ensemble de lentilles qui concentre le faisceau en un point minuscule.</p>
<p>C’est la même pièce que celle des microscopes de laboratoire scolaire, mais ici on l’utilise à l’envers : pour focaliser la lumière au lieu de regarder.</p>
<p>Avec lui, on injecte la lumière laser dans une fibre de quelques micromètres ou on découpe de la matière avec une précision de l’ordre du micron.</p>`,
 est:`<p>Système de lentilles corrigé des aberrations, à grande ouverture numérique. Il focalise le faisceau près de la limite de diffraction.</p>
<p class="eq">\\[ \\mathrm{NA} = n\\sin\\theta \\]</p>
<p>\\( n \\) est l’indice du milieu entre la lentille et l’échantillon et \\( \\theta \\) le demi-angle du cône de lumière.</p>
<p class="eq">\\[ d = \\frac{1.22\\,\\lambda}{\\mathrm{NA}} \\qquad w_0 \\approx \\frac{\\lambda}{\\pi\\,\\mathrm{NA}} \\]</p>
<p>\\( d \\) est le diamètre jusqu’au premier zéro du disque d’Airy (pupille pleine). \\( w_{0} \\) est le col d’un faisceau gaussien dans l’approximation paraxiale.</p>
<p class="eq">\\[ M = \\frac{f_{\\mathrm{tube}}}{f_{\\mathrm{obj}}} \\]</p>
<p>Le grossissement nominal dépend de la focale de tube du fabricant (par exemple, 180 ou 200 mm).</p>
<ul><li>10× : \\( \\mathrm{NA} \\approx 0.25 \\) ; 40× : \\( \\mathrm{NA} \\approx 0.65 \\) ; 100× à immersion : \\( \\mathrm{NA} \\approx 1.25\\text{–}1.4 \\).</li><li>Distance de travail : de 0.1 mm à plus de 10 mm.</li><li>Fibre monomode à 633 nm : diamètre de mode ≈ 4 µm.</li></ul>
<p><b>Erreur courante :</b> choisir l’objectif d’après le grossissement. Pour coupler dans une fibre, ce qui compte est d’égaler la taille du foyer et la NA de la fibre.</p>`,
 refs:[['RP Photonics: Microscope objectives','https://www.rp-photonics.com/microscope_objectives.html']]}
};
