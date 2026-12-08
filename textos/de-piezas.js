/* Piece sheets (de): div = outreach, est = student. Equations in LaTeX, rendered offline with lib/katex. */
(window.TEXTOS=window.TEXTOS||{}).de.piezasInfo={
 hr:{div:`<p>Der Endspiegel schließt ein Ende des Lasers ab. Er schickt fast das gesamte Licht zurück ins aktive Medium, damit es weiter anwächst.</p>
<p>Er ist wie die Wand eines Squash-Courts: Der Ball kommt immer wieder zurück und bekommt bei jedem Hin- und Rückweg einen weiteren Schlag.</p>
<p>Es ist kein Badezimmerspiegel. Er besteht aus Dutzenden hauchdünner Schichten aus Glas und Oxiden. Er kann mehr als 99.9 % des Lichts einer einzigen Farbe reflektieren.</p>`,
 est:`<p>Dielektrischer Spiegel mit hoher Reflektivität (HR), der ein Ende des Resonators definiert. Meist ist er ein Stapel aus Viertelwellenschichten mit abwechselnd hohem und niedrigem Brechungsindex.</p>
<p class="eq">\\[ \\delta = -\\ln(R_1R_2) + \\delta_{\\mathrm{int}} \\]</p>
<p>\\( \\delta \\) ist der logarithmische Verlust pro Umlauf; \\( R_{1} \\) und \\( R_{2} \\) sind die Reflektivitäten der Spiegel; \\( \\delta_{\\mathrm{int}} \\) fasst interne Verluste zusammen (Streuung, Absorption).</p>
<p class="eq">\\[ M = \\begin{pmatrix} 1 & 0 \\\\ -\\frac{2}{R_{\\mathrm{c}}} & 1 \\end{pmatrix} \\qquad g = 1 - \\frac{L}{R_{\\mathrm{c}}} \\]</p>
<p>Ein Spiegel mit dem Radius \\( R_{\\mathrm{c}} \\) wirkt wie eine Linse der Brennweite \\( f = R_{\\mathrm{c}}/2 \\). Der Parameter \\( g \\) geht in die Stabilitätsbedingung \\( 0 \\le g_{1}g_{2} \\le 1 \\) ein, mit \\( L \\) als Resonatorlänge.</p>
<ul><li>Reflektivität: 99.5 % bis über 99.9 %.</li><li>Typischer Stapel: 15 bis 40 Schichten (SiO₂/Ta₂O₅ oder SiO₂/TiO₂).</li><li>Krümmungsradien: eben bis einige Meter.</li><li>Beim Endpumpen ist er meist dichroitisch: Er reflektiert den Laser und lässt das Pumplicht durch.</li></ul>
<p><b>Häufiger Fehler:</b> zu glauben, ein „100-%-Spiegel“ sei möglich oder ein Metallspiegel genüge. Ein Silberspiegel (etwa 97 %) bringt rund 30-mal mehr Verlust als ein dielektrischer mit 99.9 %.</p>`,
 refs:[['RP Photonics: Laser mirrors','https://www.rp-photonics.com/laser_mirrors.html'],['RP Photonics: Dielectric mirrors','https://www.rp-photonics.com/dielectric_mirrors.html'],['Siegman, Lasers (1986), Kap. 19','']]},

 oc:{div:`<p>Der Auskoppelspiegel ist der Spiegel, durch den der Strahl austritt. Er reflektiert den größten Teil des Lichts und lässt einen kleinen Anteil entweichen.</p>
<p>Er ist wie das Schleusentor eines Staudamms: Öffnet man wenig, staut sich das Wasser; öffnet man zu weit, füllt sich der Stausee nie.</p>
<p>Bei einem Laserpointer oder einem Kristalllaser lässt er meist zwischen 1 % und 10 % des Lichts durch. Bei einem Excimerlaser kann er bis zu 90 % austreten lassen, weil dessen Verstärkung enorm ist.</p>`,
 est:`<p>Teildurchlässiger Spiegel, der nutzbare Leistung aus dem Resonator auskoppelt. Seine Transmission \\( T = 1 - R \\) legt den nutzbaren Verlust pro Umlauf fest.</p>
<p class="eq">\\[ P_{\\mathrm{aus}} = T \\cdot P_{\\mathrm{int}} \\]</p>
<p>\\( P_{\\mathrm{int}} \\) ist die im Resonator umlaufende Leistung, die auf den Auskoppler trifft.</p>
<p class="eq">\\[ 2g_0\\ell = -\\ln(R_1R_2) + \\delta_{\\mathrm{int}} \\qquad \\text{(Schwelle)} \\]</p>
<p>\\( g_{0} \\) ist die Kleinsignalverstärkung pro Längeneinheit und \\( \\ell \\) die Länge des Mediums. Es gibt eine optimale Transmission: Bei kleinem \\( T \\) wird Leistung in internen Verlusten verschwendet; bei großem \\( T \\) wird die Schwelle nicht erreicht.</p>
<ul><li>He-Ne: \\( T \\approx 1\\,\\% \\).</li><li>Nd:YAG im Dauerstrich: \\( T \\approx 5\\,\\% \\) bis 20 %.</li><li>CO₂: \\( T \\approx 10\\,\\% \\) bis 50 %.</li><li>Excimer: \\( R \\approx 10\\,\\% \\) bis 30 %.</li></ul>
<p><b>Häufiger Fehler:</b> zu denken, mehr Transmission liefere immer mehr Leistung. Die Kurve \\( P_{\\mathrm{aus}}(T) \\) hat ein Maximum, das von der Verstärkung und den internen Verlusten abhängt.</p>`,
 refs:[['RP Photonics: Output couplers','https://www.rp-photonics.com/output_couplers.html'],['Siegman, Lasers (1986), Kap. 12','']]},

 medio:{div:`<p>Das aktive Medium ist das Herz des Lasers. Es kann ein Kristall, ein Gas oder eine Flüssigkeit mit Farbstoff sein. Hier vervielfacht sich das Licht.</p>
<p>Stell dir eine Reihe aufgestellter Dominosteine vor. Das Pumpen stellt sie auf, und ein vorbeifliegendes Photon wirft sie alle in dieselbe Richtung um.</p>
<p>Jedes neue Photon ist eine exakte Kopie des Photons, das es ausgelöst hat: gleiche Farbe, gleiche Richtung, gleicher Takt. Deshalb ist der Strahl so geordnet.</p>
<p>Der bekannteste Kristall ist Nd:YAG, der Infrarot bei 1064 nm aussendet. Er wird in der Chirurgie, beim Schweißen und beim Markieren von Metallen verwendet.</p>`,
 est:`<p>Material mit einem optischen Übergang, in dem das Pumpen eine Besetzungsinversion erzeugt. Die stimulierte Emission verstärkt das hindurchtretende Licht.</p>
<p class="eq">\\[ g = \\sigma(N_2 - N_1) \\approx \\sigma N_2 \\qquad \\text{(Vier-Niveau-System)} \\]</p>
<p>\\( \\sigma \\) ist der Wirkungsquerschnitt der stimulierten Emission (cm²), \\( N_{2} \\) und \\( N_{1} \\) sind die Besetzungsdichten des oberen und des unteren Niveaus (cm⁻³).</p>
<p class="eq">\\[ I_{\\mathrm{sat}} = \\frac{h\\nu}{\\sigma\\tau} \\qquad g = \\frac{g_0}{1 + I/I_{\\mathrm{sat}}} \\]</p>
<p>\\( \\tau \\) ist die Lebensdauer des oberen Niveaus. Die Verstärkung sättigt, wenn sich die Intensität \\( I_{\\mathrm{sat}} \\) nähert.</p>
<ul><li>Nd:YAG: \\( \\sigma \\approx 2.8\\times10^{-19}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 230\\,\\mathrm{\\mu s} \\), \\( \\lambda = 1064\\,\\mathrm{nm} \\).</li><li>Ti:Saphir: \\( \\sigma \\approx 3\\times10^{-19}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 3.2\\,\\mathrm{\\mu s} \\), durchstimmbar 650–1100 nm.</li><li>He-Ne: \\( \\lambda = 632.8\\,\\mathrm{nm} \\), Verstärkung von nur wenigen % pro Durchgang.</li><li>Rhodamin 6G: \\( \\sigma \\approx 2\\times10^{-16}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 4\\,\\mathrm{ns} \\).</li></ul>
<p><b>Häufiger Fehler:</b> zu glauben, es müsse immer mehr als die Hälfte der Atome angeregt sein. In einem Vier-Niveau-System genügt \\( N_{2} \\gt N_{1} \\), und \\( N_{1} \\) ist fast leer.</p>`,
 refs:[['RP Photonics: Laser gain media','https://www.rp-photonics.com/laser_gain_media.html'],['RP Photonics: Effective transition cross sections','https://www.rp-photonics.com/effective_transition_cross_sections.html'],['Svelto, Principles of Lasers (5. Aufl., 2010), Kap. 2','']]},

 soporte:{div:`<p>Die Kupferhalterung trägt den Kristall und führt seine Wärme ab. Kein Laser wandelt die gesamte Energie in Licht um; der Rest wird zu Wärme.</p>
<p>Sie funktioniert wie eine Pfanne, die die Flamme verteilt, nur umgekehrt: Sie leitet die Wärme vom Kristall weg ins Wasser oder in die Luft.</p>
<p>Kupfer leitet Wärme etwa 30-mal besser als ein YAG-Kristall. Dazwischen legt man eine Indiumfolie, damit der Kontakt perfekt ist.</p>`,
 est:`<p>Leitfähige Halterung, die die im aktiven Medium erzeugte Wärme abführt. Sie begrenzt den Temperaturgradienten, der thermische Linse und Spannungen verursacht.</p>
<p class="eq">\\[ \\eta_{\\mathrm{th}} \\approx 1 - \\frac{\\lambda_{\\mathrm{p}}}{\\lambda_{\\mathrm{l}}} \\qquad \\text{(Quantendefekt)} \\]</p>
<p>\\( \\lambda_{\\mathrm{p}} \\) ist die Pumpwellenlänge und \\( \\lambda_{\\mathrm{l}} \\) die Laserwellenlänge. Das ist der Mindestanteil der absorbierten Leistung, der zu Wärme wird.</p>
<p class="eq">\\[ \\Delta T = \\frac{P_{\\mathrm{c}}}{4\\pi K\\ell} \\qquad f_{\\mathrm{t}} \\approx \\frac{\\pi K w^2}{P_{\\mathrm{c}} \\cdot dn/dT} \\]</p>
<p>\\( \\Delta T \\) ist die Differenz zwischen Mitte und Rand eines gleichmäßig erwärmten Stabs; \\( P_{\\mathrm{c}} \\) die Wärmeleistung; \\( K \\) die Wärmeleitfähigkeit; \\( \\ell \\) die Länge; \\( w \\) der Pumpradius; \\( f_{\\mathrm{t}} \\) die näherungsweise thermische Brennweite.</p>
<ul><li>Kupfer: \\( K \\approx 400\\,\\mathrm{W/(m\\cdot K)} \\).</li><li>YAG: \\( K \\approx 10\\text{–}14\\,\\mathrm{W/(m\\cdot K)} \\); \\( dn/dT \\approx 7\\text{–}9\\times10^{-6}\\,\\mathrm{K^{-1}} \\).</li><li>Quantendefekt: Nd:YAG (808→1064 nm) ≈ 24 %; Yb:YAG (940→1030 nm) ≈ 9 %.</li></ul>
<p><b>Häufiger Fehler:</b> zu denken, stärkeres Kühlen beseitige die thermische Linse. Die Linse entsteht durch den inneren Temperaturgradienten, nicht durch die mittlere Temperatur.</p>`,
 refs:[['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html'],['Koechner, Solid-State Laser Engineering (6. Aufl., 2006), Kap. 7','']]},

 tubo:{div:`<p>Die Gasröhre ist ein abgedichtetes Glasrohr, gefüllt mit einem Gasgemisch bei niedrigem Druck. Hier sitzt das aktive Medium der Gaslaser.</p>
<p>Sie ist verwandt mit den Neonröhren der Leuchtreklame: Strom bringt das Gas zum Leuchten. Der Unterschied ist, dass hier zusätzlich Spiegel im Spiel sind.</p>
<p>Ein He-Ne-Laser enthält etwa zehn Teile Helium auf einen Teil Neon. Seine Kapillare hat einen Durchmesser von ein bis zwei Millimetern.</p>`,
 est:`<p>Gehäuse, das das aktive Gas und die Entladung einschließt. Beim He-Ne legt die Kapillare die Apertur fest, die die transversalen Moden begrenzt.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{D}} = \\frac{2\\nu_0}{c}\\sqrt{\\frac{2k_{\\mathrm{B}}T\\ln 2}{m}} \\]</p>
<p>Doppler-Breite (FWHM), mit \\( \\nu_{0} \\) der Mittenfrequenz, \\( T \\) der Gastemperatur und \\( m \\) der Masse des emittierenden Atoms.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{FSR}} = \\frac{c}{2L} \\qquad N_{\\mathrm{F}} = \\frac{a^2}{\\lambda L} \\]</p>
<p>\\( L \\) ist die optische Länge des Resonators, \\( a \\) der Kapillarradius und \\( N_{\\mathrm{F}} \\) die Fresnel-Zahl, die die Beugungsverluste misst.</p>
<ul><li>He-Ne: \\( \\Delta \\nu_{\\mathrm{D}} \\approx 1.5\\,\\mathrm{GHz} \\); Gesamtdruck ≈ 1–5 mbar.</li><li>30-cm-He-Ne-Röhre: \\( \\Delta \\nu_{\\mathrm{FSR}} \\approx 500\\,\\mathrm{MHz} \\).</li><li>Abgeschlossener CO₂-Laser: Druck ≈ 10–100 mbar mit CO₂, N₂ und He.</li></ul>
<p><b>Häufiger Fehler:</b> zu glauben, der Laser funktioniere, wenn die Röhre leuchtet. Die Entladung sendet spontanes Licht in alle Richtungen aus, auch wenn die Spiegel dejustiert sind.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['RP Photonics: Helium–neon lasers','https://www.rp-photonics.com/helium_neon_lasers.html']]},

 elec:{div:`<p>Die Elektroden leiten den elektrischen Strom ins Gas. So entsteht eine Entladung, wie ein kleiner, kontrollierter Blitz.</p>
<p>Die Elektronen der Entladung stoßen mit den Atomen zusammen und heben deren Energie an. Es ist, als würde man eine Schachtel Murmeln schütteln, damit sie hüpfen.</p>
<p>Ein He-Ne braucht tausende Volt zum Zünden, arbeitet danach aber mit nur etwa 5 Milliampere.</p>`,
 est:`<p>Kathode und Anode, die die elektrische Entladung aufrechterhalten. Die Elektronen regen das Gas durch Stoß an: e⁻ + A → e⁻ + A*.</p>
<p class="eq">\\[ V_{\\mathrm{r}} = \\frac{B\\,p\\,d}{\\ln(A\\,p\\,d) - \\ln\\ln(1 + 1/\\gamma)} \\]</p>
<p>Paschen-Gesetz: \\( V_{\\mathrm{r}} \\) ist die Durchbruchspannung, \\( p \\) der Druck, \\( d \\) der Elektrodenabstand, \\( A \\) und \\( B \\) Gaskonstanten und \\( \\gamma \\) der Sekundäremissionskoeffizient der Kathode.</p>
<p class="eq">\\[ V_{\\mathrm{Quelle}} = V_{\\mathrm{Entl}}(I) + I R_{\\mathrm{b}} \\]</p>
<p>Die Entladung hat einen negativen differentiellen Widerstand. Ein in Reihe geschalteter Vorwiderstand \\( R_{\\mathrm{b}} \\) stabilisiert sie.</p>
<ul><li>He-Ne: Zündung 7–10 kV; Betrieb 1–2 kV, 4–7 mA.</li><li>Abgeschlossener 1-m-CO₂-Laser: 10–30 kV, einige zehn mA.</li><li>Großflächige kalte Aluminiumkathode im He-Ne.</li></ul>
<p><b>Häufiger Fehler:</b> die Entladung ohne Vorwiderstand anzuschließen. Der Strom wächst unkontrolliert und zerstört die Röhre oder das Netzteil.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['Svelto, Principles of Lasers (5. Aufl., 2010), Kap. 6','']]},

 bomba:{div:`<p>Die Pumpquelle liefert die Energie, die der Laser in Licht umwandelt. Das kann eine Laserdiode, eine Lampe oder eine elektrische Entladung sein.</p>
<p>Sie ist wie die Pumpe, die Wasser in den Hochbehälter hebt. Ohne sie bleibt der Behälter leer und aus dem Hahn kommt nichts.</p>
<p>Heute pumpt man am häufigsten mit Laserdioden bei 808 nm oder 976 nm. Sie wandeln mehr als die Hälfte des zugeführten Stroms in Licht um.</p>`,
 est:`<p>Quelle, die das aktive Medium anregt und die Besetzungsinversion erzeugt. Ihr Spektrum muss mit einer Absorptionsbande des Mediums übereinstimmen.</p>
<p class="eq">\\[ P_{\\mathrm{aus}} = \\eta_{\\mathrm{s}}\\,(P_{\\mathrm{p}} - P_{\\mathrm{Schw}}) \\]</p>
<p>\\( \\eta_{\\mathrm{s}} \\) ist der differentielle Wirkungsgrad, \\( P_{\\mathrm{p}} \\) die Pumpleistung und \\( P_{\\mathrm{Schw}} \\) die Schwellleistung.</p>
<p class="eq">\\[ \\eta_{\\mathrm{s}} = \\eta_{\\mathrm{abs}} \\cdot \\eta_{\\mathrm{q}} \\cdot \\eta_{\\mathrm{aus}} \\cdot \\eta_{\\text{Üb}}, \\qquad \\eta_{\\mathrm{q}} = \\frac{\\lambda_{\\mathrm{p}}}{\\lambda_{\\mathrm{l}}} \\]</p>
<p>Faktoren: Pumpabsorption, Quanteneffizienz, nutzbarer Anteil des Verlusts \\( (T/\\delta) \\) und Überlapp zwischen Pump- und Lasermode.</p>
<ul><li>Nd: 808 nm; Yb: 915–940 oder 976 nm; Er: 980 oder 1480 nm.</li><li>Elektrischer Wirkungsgrad von Dioden: 50–70 %.</li><li>Die Diodenwellenlänge verschiebt sich um ≈ 0.3 nm/K.</li></ul>
<p><b>Häufiger Fehler:</b> anzunehmen, jedes intensive Licht pumpe. Liegt das Pumplicht außerhalb der Absorptionsbande, durchquert es das Medium wirkungslos.</p>`,
 refs:[['RP Photonics: Diode-pumped lasers','https://www.rp-photonics.com/diode_pumped_lasers.html'],['RP Photonics: Pump absorption','https://www.rp-photonics.com/pump_absorption.html']]},

 lente:{div:`<p>Die Fokussierlinse bündelt das Pumplicht auf einen kleinen Punkt im Kristall. So wird genau der Bereich angeregt, den der Strahl durchläuft.</p>
<p>Es ist, als würde man eine Lupe in die Sonne halten: dasselbe Licht, gebündelt, wirkt viel stärker.</p>
<p>Der Pumpfleck misst meist einige Zehntelmillimeter. Ist er zu groß, wird Energie verschwendet.</p>`,
 est:`<p>Optik, die den Pumpstrahl so umformt, dass er sich im Medium mit der Resonatormode überlappt (Modenanpassung).</p>
<p class="eq">\\[ \\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s'} \\]</p>
<p>Dünne Linse: \\( f \\) ist die Brennweite, \\( s \\) der Gegenstandsabstand und \\( s' \\) der Bildabstand.</p>
<p class="eq">\\[ w_0 \\approx \\frac{M^2\\lambda f}{\\pi w_{\\mathrm{ein}}} \\qquad z_{\\mathrm{R}} = \\frac{\\pi w_0^2}{M^2\\lambda} \\]</p>
<p>\\( w_{0} \\) ist der Radius im Fokus, \\( w_{\\mathrm{ein}} \\) der Radius an der Linse, \\( M^{2} \\) die Strahlqualität des Pumpstrahls und \\( z_{\\mathrm{R}} \\) die Rayleigh-Länge.</p>
<ul><li>Pumpradius: 50–300 µm.</li><li>Fasergekoppelte Dioden: Kern 100–400 µm, \\( \\mathrm{NA} \\approx 0.15\\text{–}0.22 \\).</li><li>Günstig ist \\( w_{\\mathrm{Pumpe}} \\lesssim w_{\\mathrm{Laser}} \\) im Medium.</li></ul>
<p><b>Häufiger Fehler:</b> zu glauben, ein kleinerer Fokus sei immer besser. Bei hohem \\( M^{2} \\) divergiert das Pumplicht schnell, und entlang des Kristalls geht der Überlapp verloren.</p>`,
 refs:[['RP Photonics: Mode matching','https://www.rp-photonics.com/mode_matching.html'],['RP Photonics: Focal length','https://www.rp-photonics.com/focal_length.html']]},

 lamp:{div:`<p>Blitzlampen sind Quarzröhren mit Xenon- oder Kryptongas. Eine starke Entladung lässt sie einen Augenblick lang mit sehr intensivem weißem Licht aufleuchten.</p>
<p>Sie sind Verwandte des Blitzes einer Kamera, aber viel leistungsstärker.</p>
<p>Sie waren die klassische Art, Rubin- und Nd:YAG-Laser zu pumpen. Der erste Laser von 1960 verwendete eine spiralförmige Lampe.</p>`,
 est:`<p>Edelgas-Bogenlampen, die ein breites Spektrum aussenden. Nur ein kleiner Teil fällt in die Absorptionsbanden des Mediums.</p>
<p class="eq">\\[ V = K_0\\sqrt{I} \\]</p>
<p>Spannungs-Strom-Beziehung des Lichtbogens im Hochstrombereich. \\( K_{0} \\) (\\( \\Omega\\cdot\\mathrm{A}^{1/2} \\)) hängt von Länge, Durchmesser und Druck ab.</p>
<p class="eq">\\[ E_{\\mathrm{x}} \\approx 1.2\\times10^{4} \\cdot \\ell \\cdot d \\cdot \\sqrt{t_{\\mathrm{p}}} \\qquad \\text{Lebensdauer} \\propto \\left(\\frac{E}{E_{\\mathrm{x}}}\\right)^{-8.5} \\]</p>
<p>\\( E_{\\mathrm{x}} \\) ist die Explosionsenergie (J), mit \\( \\ell \\) und \\( d \\) in cm und \\( t_{\\mathrm{p}} \\) als Pulsdauer in s. Die Lebensdauer sinkt sehr schnell, wenn man sich \\( E_{\\mathrm{x}} \\) nähert.</p>
<ul><li>Gas: Xe (gepulst) oder Kr (bessere Anpassung an Nd im Dauerstrich).</li><li>Pulse: 0.1–10 ms; Energien von J bis kJ.</li><li>Gesamtwirkungsgrad des Lasers: 1–3 %.</li></ul>
<p><b>Häufiger Fehler:</b> den Wirkungsgrad der Lampe mit dem des Lasers zu vergleichen. Die Lampe wandelt Strom gut in Licht um, aber der größte Teil dieses Lichts wird nicht absorbiert.</p>`,
 refs:[['RP Photonics: Flash lamps','https://www.rp-photonics.com/flash_lamps.html'],['RP Photonics: Lamp-pumped lasers','https://www.rp-photonics.com/lamp_pumped_lasers.html'],['Koechner, Solid-State Laser Engineering (6. Aufl., 2006), Kap. 6','']]},

 refl:{div:`<p>Der Reflektor der Pumpkammer umschließt die Lampe und den Kristall. Er sammelt das gesamte Licht der Lampe auf dem Kristall.</p>
<p>Er funktioniert wie der Metallreflektor einer Taschenlampe: Ohne ihn würde das Licht in alle Richtungen entweichen.</p>
<p>Viele haben die Form eines elliptischen Zylinders mit Goldbeschichtung. Die Lampe sitzt in einem Brennpunkt der Ellipse und der Kristall im anderen.</p>`,
 est:`<p>Kammer, die die Strahlung der Lampe auf den aktiven Stab überträgt. Sie kann spiegelnd (Gold, Silber) oder diffus (Keramik, BaSO₄) sein.</p>
<p class="eq">\\[ \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\qquad c = \\sqrt{a^2 - b^2} \\]</p>
<p>In einer Ellipse erreicht jeder Strahl, der von einem Brennpunkt \\( (\\pm c, 0) \\) ausgeht, nach einer Reflexion den anderen. \\( a \\) und \\( b \\) sind die Halbachsen.</p>
<p class="eq">\\[ \\eta_{\\mathrm{t}} = \\frac{P_{\\mathrm{Stab}}}{P_{\\mathrm{Lampe}}} \\]</p>
<p>Transfereffizienz: Anteil des emittierten Lichts, der den Stab erreicht.</p>
<ul><li>Gold: \\( R \\gt 95\\,\\% \\) im nahen Infrarot.</li><li>Typisches \\( \\eta_{\\mathrm{t}} \\): 40–80 %.</li><li>Diffuse Kammern liefern ein gleichmäßigeres Pumpen.</li></ul>
<p><b>Häufiger Fehler:</b> zu glauben, die Ellipse fokussiere auf einen Punkt. Lampe und Stab haben endliche Größe, daher ist das Bild unscharf, und manche Strahlen kommen nicht an.</p>`,
 refs:[['RP Photonics: Pump chambers','https://www.rp-photonics.com/pump_chambers.html'],['Koechner, Solid-State Laser Engineering (6. Aufl., 2006), Kap. 6','']]},

 qsw:{div:`<p>Der Güteschalter (Q-Switch) ist ein sehr schneller Verschluss im Resonator. Zuerst blockiert er das Licht, während das Medium Energie speichert. Dann öffnet er sich schlagartig.</p>
<p>Es ist wie bei einem Staudamm, der sich füllt und dann vollständig geöffnet wird: Eine riesige Welle kommt in einem Augenblick heraus.</p>
<p>So entstehen Pulse von wenigen Nanosekunden mit Leistungen von Megawatt. Sie werden zum Entfernen von Tätowierungen und zum Markieren von Metallen verwendet.</p>`,
 est:`<p>Verlustmodulator (akustooptisch, elektrooptisch oder sättigbarer Absorber), der den Resonator unter der Schwelle hält, während die Inversion aufgebaut wird.</p>
<p class="eq">\\[ E \\approx (N_{\\mathrm{i}} - N_{\\mathrm{f}})\\,h\\nu\\,V \\]</p>
<p>\\( N_{\\mathrm{i}} \\) und \\( N_{\\mathrm{f}} \\) sind die anfängliche und die endgültige Inversion, \\( h\\nu \\) die Photonenenergie und \\( V \\) das Modenvolumen.</p>
<p class="eq">\\[ N_{\\mathrm{Schw}}\\ln\\frac{N_{\\mathrm{i}}}{N_{\\mathrm{f}}} = N_{\\mathrm{i}} - N_{\\mathrm{f}} \\]</p>
<p>\\( N_{\\mathrm{Schw}} \\) ist die Schwellinversion. Diese Beziehung legt den extrahierten Anteil in Abhängigkeit von \\( r = N_{\\mathrm{i}}/N_{\\mathrm{Schw}} \\) fest.</p>
<p class="eq">\\[ \\tau_{\\mathrm{c}} = \\frac{2L}{c\\delta} \\qquad P_{\\mathrm{Spitze}} \\approx \\frac{E}{\\tau_{\\mathrm{p}}} \\]</p>
<p>\\( \\tau_{\\mathrm{c}} \\) ist die Photonenlebensdauer; die Pulsdauer \\( \\tau_{\\mathrm{p}} \\) beträgt einige \\( \\tau_{\\mathrm{c}} \\).</p>
<ul><li>Pulse: 1–100 ns; Energien von µJ bis J.</li><li>Pockels-Zelle aus KD*P: Viertelwellenspannung ≈ 3–4 kV.</li><li>Passiv: Cr⁴⁺:YAG für 1064 nm.</li></ul>
<p><b>Häufiger Fehler:</b> einen Güteschalter bei Medien mit kurzer Lebensdauer (He-Ne, Farbstoffe) einzusetzen. Deren oberes Niveau zerfällt in ns und speichert keine Energie.</p>`,
 refs:[['RP Photonics: Q-switching','https://www.rp-photonics.com/q_switching.html'],['RP Photonics: Q-switches','https://www.rp-photonics.com/q_switches.html'],['Siegman, Lasers (1986), Kap. 26','']]},

 med:{div:`<p>Der Leistungsmesser sagt, wie viel Energie pro Sekunde der Strahl trägt. Sie wird in Watt oder Milliwatt gemessen.</p>
<p>Viele funktionieren wie ein Thermometer: Der Strahl erwärmt eine schwarze Platte, und das Gerät misst, wie stark sie sich erwärmt.</p>
<p>Ein roter Laserpointer gibt weniger als 5 mW ab. Ein industrieller Schneidlaser kann 10 kW oder mehr erreichen.</p>`,
 est:`<p>Kalibrierter Detektor für die mittlere Leistung. Thermische (Thermosäule) absorbieren den Strahl; Photodioden wandeln Photonen in Strom um.</p>
<p class="eq">\\[ \\mathcal{R} = \\frac{\\eta q\\lambda}{hc} \\qquad (\\mathrm{A/W}) \\]</p>
<p>Empfindlichkeit einer Photodiode: \\( \\eta \\) ist die Quanteneffizienz, \\( q \\) die Elementarladung, \\( \\lambda \\) die Wellenlänge.</p>
<p class="eq">\\[ P_{\\mathrm{mittel}} = E_{\\mathrm{p}}\\,f_{\\mathrm{rep}} \\qquad P_{\\mathrm{Spitze}} \\approx \\frac{E_{\\mathrm{p}}}{\\tau_{\\mathrm{p}}} \\]</p>
<p>\\( E_{\\mathrm{p}} \\) ist die Energie pro Puls, \\( f_{\\mathrm{rep}} \\) die Wiederholrate und \\( \\tau_{\\mathrm{p}} \\) die Dauer.</p>
<ul><li>Si-Photodiode: \\( \\mathcal{R} \\approx 0.5\\,\\mathrm{A/W} \\) bei 800 nm; Bereich nW bis mW.</li><li>Thermosäule: mW bis kW; Ansprechzeit im Sekundenbereich.</li><li>Pyroelektrische Messköpfe für die Energie pro Puls.</li></ul>
<p><b>Häufiger Fehler:</b> mittlere Leistung und Spitzenleistung zu verwechseln. Ein Laser mit 1 W Mittelwert und Pulsen von 10 ns bei 10 kHz hat 10 kW Spitzenleistung, die den Sensor beschädigen kann.</p>`,
 refs:[['RP Photonics: Optical power meters','https://www.rp-photonics.com/optical_power_meters.html'],['RP Photonics: Thermal detectors','https://www.rp-photonics.com/thermal_detectors.html']]},

 perilla:{div:`<p>Die Halterungen tragen die Spiegel und haben feine Schrauben zum Verkippen. Damit wird der Resonator justiert.</p>
<p>Einen Laser zu justieren ist, als müssten sich zwei einander gegenüberstehende Spiegel genau frontal sehen. Ein Fehler von der Dicke eines Haares genügt, um ihn auszuschalten.</p>
<p>Eine Vierteldrehung der Schraube kann den Spiegel nur um einige Tausendstel Grad kippen. Diese Präzision ist notwendig.</p>`,
 est:`<p>Kinematische Halterungen: Drei Auflagepunkte und zwei Feingewindeschrauben steuern die Verkippung um zwei Achsen ohne mechanisches Spiel.</p>
<p class="eq">\\[ \\Delta\\theta = \\frac{p \\cdot n}{d} \\]</p>
<p>\\( p \\) ist die Steigung der Schraube, \\( n \\) die Zahl der Umdrehungen und \\( d \\) der Hebelarm zwischen Drehpunkt und Schraube.</p>
<p class="eq">\\[ \\Delta\\theta_{\\mathrm{Strahl}} = 2\\,\\Delta\\theta_{\\mathrm{Spiegel}} \\]</p>
<p>Ein um einen Winkel verkippter Spiegel lenkt den reflektierten Strahl um das Doppelte ab. Im Resonator verschiebt und dreht die Verkippung die optische Achse.</p>
<ul><li>Typische Steigung: 0.25–0.5 mm (80–100 Gänge pro Zoll bei Feinschrauben).</li><li>Mit \\( p = 0.25\\,\\mathrm{mm} \\) und \\( d = 25\\,\\mathrm{mm} \\): 10 mrad pro Umdrehung.</li><li>Toleranz eines stabilen Resonators: einige zehn bis einige hundert µrad.</li></ul>
<p><b>Häufiger Fehler:</b> Schrauben wahllos zu drehen. Man sollte zuerst mit einem Leitstrahl justieren und dann den Strahl systematisch mit zwei Spiegeln „wandern lassen“.</p>`,
 refs:[['RP Photonics: Laser resonators','https://www.rp-photonics.com/laser_resonators.html'],['Siegman, Lasers (1986), Kap. 19','']]},

 fibra:{div:`<p>Die dotierte Faser ist ein Glasfaden, dünner als ein Haar, mit Ytterbium- oder Erbiumatomen in der Mitte. Hier wird das Licht verstärkt.</p>
<p>Sie ist wie ein sehr langer Lichtschlauch: Das Licht reist Meter um Meter hindurch und gewinnt auf dem ganzen Weg an Kraft.</p>
<p>Ytterbium-Faserlaser schneiden in Fabriken Stahl. Einige übertreffen 10 kW in einer einzigen Mode.</p>`,
 est:`<p>Faser mit seltenerddotiertem Kern. Bei Doppelmantelfasern läuft das Multimode-Pumplicht im inneren Mantel und wird beim Durchqueren des Kerns absorbiert.</p>
<p class="eq">\\[ \\mathrm{NA} = \\sqrt{n_1^2 - n_2^2} \\qquad V = \\frac{2\\pi a}{\\lambda} \\cdot \\mathrm{NA} \\]</p>
<p>\\( n_{1} \\) und \\( n_{2} \\) sind die Brechungsindizes von Kern und Mantel, \\( a \\) der Kernradius. Sie ist einmodig, wenn \\( V \\lt 2.405 \\).</p>
<p class="eq">\\[ \\alpha_{\\mathrm{Mantel}} \\approx \\alpha_{\\mathrm{Kern}} \\cdot \\frac{A_{\\mathrm{Kern}}}{A_{\\mathrm{Mantel}}} \\]</p>
<p>Die Pumpabsorption durch den Mantel skaliert mit dem Flächenverhältnis.</p>
<ul><li>Yb: emittiert 1030–1100 nm; Er: 1530–1610 nm; Tm: ≈ 2 µm.</li><li>Kern: 5–30 µm; innerer Mantel: 125–400 µm.</li><li>Länge: 1–30 m.</li></ul>
<p><b>Häufiger Fehler:</b> die NA des Kerns mit der des inneren Mantels zu verwechseln. Das Pumplicht nutzt die zweite, die viel größer ist (≈ 0.46).</p>`,
 refs:[['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html'],['RP Photonics: Double-clad fibers','https://www.rp-photonics.com/double_clad_fibers.html'],['RP Photonics: Rare-earth-doped fibers','https://www.rp-photonics.com/rare_earth_doped_fibers.html']]},

 fbg1:{div:`<p>Das rückseitige Bragg-Gitter ist ein Spiegel, der in die Faser selbst eingraviert ist. Es reflektiert fast das gesamte Licht einer einzigen Farbe.</p>
<p>Stell dir eine Treppe mit tausenden hauchdünner Stufen vor. Jede reflektiert ein winziges bisschen, und zusammen reflektieren sie fast alles.</p>
<p>Die Linien liegen einen halben Mikrometer auseinander. Sie werden mit ultraviolettem Licht durch eine Maske geschrieben.</p>`,
 est:`<p>Periodische Modulation des Brechungsindex im Kern. Es reflektiert ein schmales Band um die Bragg-Wellenlänge und dient als HR-Spiegel des Faserlasers.</p>
<p class="eq">\\[ \\lambda_{\\mathrm{B}} = 2n_{\\mathrm{eff}}\\Lambda \\]</p>
<p>\\( n_{\\mathrm{eff}} \\) ist der effektive Brechungsindex der Mode und \\( \\Lambda \\) die Gitterperiode.</p>
<p class="eq">\\[ R_{\\mathrm{max}} = \\tanh^2(\\kappa L) \\qquad \\kappa = \\frac{\\pi\\,\\Delta n\\,\\eta}{\\lambda} \\]</p>
<p>\\( \\kappa \\) ist der Kopplungskoeffizient, \\( L \\) die Gitterlänge, \\( \\Delta n \\) die Modulationsamplitude und \\( \\eta \\) der Leistungsanteil im Kern.</p>
<ul><li>Rückseitige Reflektivität: &gt; 99 %; Breite: 0.5–3 nm.</li><li>\\( \\Lambda \\approx 0.36\\,\\mathrm{\\mu m} \\) für \\( \\lambda_{\\mathrm{B}} = 1064\\,\\mathrm{nm} \\).</li><li>Empfindlichkeit: ≈ 10 pm/K und ≈ 1.2 pm/µε nahe 1550 nm.</li></ul>
<p><b>Häufiger Fehler:</b> zu denken, das Gitter reflektiere das Pumplicht. Das Pumplicht liegt weit von \\( \\lambda_{\\mathrm{B}} \\) entfernt und passiert, ohne es zu „sehen“.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['Kashyap, Fiber Bragg Gratings (2. Aufl., 2009)','']]},

 fbg2:{div:`<p>Das Bragg-Gitter am Ausgang ist ein weiterer Spiegel in der Faser. Dieser reflektiert nur einen Teil des Lichts und lässt den Rest austreten.</p>
<p>Es übernimmt die Rolle des Auskoppelspiegels, aber ohne lose Teile. Alles bleibt im Glas und verstellt sich nicht.</p>
<p>Es reflektiert meist zwischen 5 % und 20 %. Die Faser hat so viel Verstärkung, dass das genügt.</p>`,
 est:`<p>Bragg-Gitter mit niedriger Reflektivität, das den Resonator abschließt und die Leistung auskoppelt. Sein Band muss innerhalb des Bandes des rückseitigen Gitters liegen.</p>
<p class="eq">\\[ \\lambda_{\\mathrm{B}} = 2n_{\\mathrm{eff}}\\Lambda \\qquad R = \\tanh^2(\\kappa L) \\]</p>
<p>Man verwendet ein kleines \\( \\kappa L \\), um ein niedriges \\( R \\) zu erhalten.</p>
<p class="eq">\\[ \\Delta\\lambda \\approx \\frac{\\lambda_{\\mathrm{B}}^2}{\\pi n_{\\mathrm{eff}} L} \\cdot \\sqrt{(\\kappa L)^2 + \\pi^2} \\]</p>
<p>Bandbreite zwischen den Nullstellen eines gleichförmigen Gitters. Ein längeres Gitter ergibt ein schmaleres Band.</p>
<ul><li>\\( R \\): 5–20 % (hohe Leistung) oder bis zu 50 %.</li><li>Breite: 0.05–1 nm, schmaler als das rückseitige Gitter.</li><li>Ein thermischer Versatz zwischen den Gittern verringert den Überlapp und die Leistung.</li></ul>
<p><b>Häufiger Fehler:</b> zu glauben, beide Gitter müssten identisch sein. Das Ausgangsgitter ist meist schmaler, um das Laserspektrum festzulegen.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 carrete:{div:`<p>Die Spule wickelt die Meter dotierter Faser auf kleinem Raum auf. So passt ein Faserlaser in eine Box.</p>
<p>Es ist wie das Aufrollen eines Gartenschlauchs: Er passt in eine Ecke, aber wenn man ihn zu stark knickt, fließt kein Wasser mehr.</p>
<p>Hochleistungsfasern werden mit Radien von etwa 5 bis 15 cm gewickelt. Sorgfältiges Biegen filtert sogar unerwünschtes Licht heraus.</p>`,
 est:`<p>Träger, der die Krümmung der Faser festlegt. Die Krümmung führt zu modenabhängigen Verlusten und dient als Modenfilter.</p>
<p class="eq">\\[ \\alpha_{\\text{Krümm}} \\propto \\exp(-C \\cdot R_{\\mathrm{c}}) \\]</p>
<p>Der Biegeverlust wächst exponentiell, wenn der Radius \\( R_{\\mathrm{c}} \\) sinkt; \\( C \\) hängt von der Mode und vom Wellenleiter ab. Moden höherer Ordnung leiden zuerst.</p>
<p class="eq">\\[ q_{\\mathrm{th}} = \\frac{P_{\\mathrm{abs}}\\,(1 - \\lambda_{\\mathrm{p}}/\\lambda_{\\mathrm{l}})}{\\ell} \\]</p>
<p>Wärme pro Längeneinheit. Die Spule leitet diese Wärme auch aus der Faser ab.</p>
<ul><li>Wickelradius: 5–15 cm (Fasern mit großer Modenfläche).</li><li>Fasern mit 125 µm vertragen Radien von wenigen cm.</li><li>Wärme: einige zehn W/m bei Lasern im kW-Bereich.</li></ul>
<p><b>Häufiger Fehler:</b> „so eng wie möglich“ zu wickeln. Unterhalb des kritischen Radius geht auch die Grundmode verloren, und die Faser kann brechen.</p>`,
 refs:[['RP Photonics: Fibers','https://www.rp-photonics.com/fibers.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 empalme:{div:`<p>Der Spleiß verbindet zwei Fasern, indem er sie mit einem Lichtbogen verschmilzt. Der Combiner führt das Licht mehrerer Pumpdioden in einer einzigen Faser zusammen.</p>
<p>Es ist, als würde man zwei Rohre verschweißen, damit das Wasser ohne Lecks fließt. Sind sie schlecht ausgerichtet, geht Licht verloren und die Verbindung erwärmt sich.</p>
<p>Ein guter Spleiß verliert weniger als 1 % des Lichts. Ein Combiner kann 7 oder 19 Dioden in einer Faser zusammenführen.</p>`,
 est:`<p>Fusionsspleiß zwischen Fasern und Pump-Combiner (N+1)×1: Bündel von Pumpfasern, verschmolzen und auf den Mantel der aktiven Faser verjüngt.</p>
<p class="eq">\\[ \\eta = \\left[\\frac{2w_1w_2}{w_1^2 + w_2^2}\\right]^2 \\]</p>
<p>Kopplung zwischen perfekt zentrierten Gauß-Moden mit den Radien \\( w_{1} \\) und \\( w_{2} \\). Der Verlust in dB beträgt \\( -10\\log_{10}\\eta \\).</p>
<p class="eq">\\[ D_{\\mathrm{aus}} \\cdot \\mathrm{NA}_{\\mathrm{aus}} \\ge \\sqrt{N} \\cdot D_{\\mathrm{ein}} \\cdot \\mathrm{NA}_{\\mathrm{ein}} \\]</p>
<p>Erhaltung der Strahldichte (Etendue): \\( N \\) Fasern lassen sich nicht in eine kleinere bündeln, ohne die NA zu erhöhen.</p>
<ul><li>Spleiß zwischen gleichen Fasern: &lt; 0.05 dB.</li><li>Combiner: Pumptransmission &gt; 95 %.</li><li>Ein schlechter Spleiß kann sich erhitzen und die Beschichtung verbrennen.</li></ul>
<p><b>Häufiger Fehler:</b> das Licht zu ignorieren, das in die Polymerbeschichtung entweicht. Bei hoher Leistung muss es mit einem Mantellicht-Entferner abgeführt werden.</p>`,
 refs:[['RP Photonics: Fiber splices','https://www.rp-photonics.com/fiber_splices.html'],['RP Photonics: Fiber couplers','https://www.rp-photonics.com/fiber_couplers.html']]},

 chip:{div:`<p>Der Laserdiodenchip ist ein Halbleiterkristall von der Größe eines Salzkorns. Hier wird elektrischer Strom direkt in Laserlicht umgewandelt.</p>
<p>Er ist mit der LED verwandt, hat aber Spiegel an den Enden. Dieser Unterschied macht ihn zum Laser.</p>
<p>Einer steckt in jedem Barcodeleser und in jedem Laserpointer. Sie pumpen auch fast alle modernen Kristall- und Faserlaser.</p>`,
 est:`<p>p-n-Übergang (mit Quantentöpfen), in dem Elektronen und Löcher stimuliert rekombinieren. Der Resonator wird von den Facetten des Chips selbst gebildet.</p>
<p class="eq">\\[ \\lambda \\approx \\frac{hc}{E_{\\mathrm{g}}} \\;\\to\\; \\lambda(\\mathrm{\\mu m}) \\approx \\frac{1.24}{E_{\\mathrm{g}}(\\mathrm{eV})} \\]</p>
<p>\\( E_{\\mathrm{g}} \\) ist die effektive Bandlückenenergie des aktiven Materials.</p>
<p class="eq">\\[ P = \\eta_{\\mathrm{d}}\\left(\\frac{h\\nu}{q}\\right)(I - I_{\\mathrm{Schw}}) \\qquad I_{\\mathrm{Schw}}(T) = I_0\\,e^{T/T_0} \\]</p>
<p>\\( \\eta_{\\mathrm{d}} \\) ist der externe differentielle Wirkungsgrad, \\( I \\) der Strom und \\( T_{0} \\) die charakteristische Temperatur.</p>
<ul><li>AlGaInP: 635–690 nm; GaAs/AlGaAs: 780–870 nm; InGaAs: 900–1100 nm; InGaAsP: 1300–1550 nm.</li><li>Resonatorlänge: 0.3–5 mm.</li><li>Steigung: ≈ 1 W/A nahe 900 nm.</li><li>\\( T_{0} \\): 50–200 K.</li></ul>
<p><b>Häufiger Fehler:</b> ihn mit fester Spannung zu speisen. Der Strom muss geregelt werden; eine kurze Spitze oder eine elektrostatische Entladung zerstört ihn.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Semiconductor lasers','https://www.rp-photonics.com/semiconductor_lasers.html'],['Coldren, Corzine und Mašanović, Diode Lasers and Photonic Integrated Circuits (2. Aufl., 2012)','']]},

 caras:{div:`<p>Die Facetten des Chips sind seine beiden Enden. Sie wirken als Spiegel der Laserdiode.</p>
<p>Man erhält sie, indem man den Kristall spaltet, ähnlich wie man Glas durch Anritzen schneidet. Die Oberfläche ist auf atomarer Ebene glatt.</p>
<p>Eine unbeschichtete Facette reflektiert bereits etwa ein Drittel des Lichts. Mit speziellen Schichten wird die eine fast zum Vollspiegel, und die andere lässt den Strahl austreten.</p>`,
 est:`<p>Durch Spalten entlang von Kristallebenen gewonnene Facetten. Sie bilden einen kurzen Fabry-Pérot-Resonator, oft mit HR- und AR-Beschichtungen.</p>
<p class="eq">\\[ R = \\left(\\frac{n - 1}{n + 1}\\right)^2 \\]</p>
<p>Fresnel-Reflexion bei senkrechtem Einfall; mit \\( n \\approx 3.5 \\) ergibt sich \\( R \\approx 0.31 \\).</p>
<p class="eq">\\[ \\Delta\\lambda = \\frac{\\lambda^2}{2n_{\\mathrm{g}}L} \\]</p>
<p>Abstand der longitudinalen Moden, mit \\( n_{\\mathrm{g}} \\) dem Gruppenindex und \\( L \\) der Chiplänge.</p>
<ul><li>Rückfacette: \\( R \\approx 90\\text{–}98\\,\\% \\); Frontfacette: \\( R \\approx 1\\text{–}10\\,\\% \\) bei Leistungsdioden.</li><li>\\( n_{\\mathrm{g}} \\approx 4 \\); mit \\( L = 1\\,\\mathrm{mm} \\) und \\( \\lambda = 980\\,\\mathrm{nm} \\): \\( \\Delta \\lambda \\approx 0.12\\,\\mathrm{nm} \\).</li><li>Katastrophale optische Beschädigung (COD) an der Facette begrenzt die Leistung.</li></ul>
<p><b>Häufiger Fehler:</b> zu glauben, der Chip brauche externe Spiegel. Die Facetten selbst liefern die Rückkopplung, weil die Verstärkung des Halbleiters sehr hoch ist.</p>`,
 refs:[['RP Photonics: Edge-emitting semiconductor lasers','https://www.rp-photonics.com/edge_emitting_semiconductor_lasers.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 disip:{div:`<p>Der Kühlkörper führt die Wärme vom Chip weg. Eine Laserdiode wandelt etwa die Hälfte der Energie in Licht um; die andere Hälfte ist Wärme.</p>
<p>Er ist wie der Kühler eines Autos: Ohne ihn überhitzt der Motor in wenigen Minuten.</p>
<p>Erwärmt sich der Chip, ändert sich seine Farbe und seine Lebensdauer sinkt. Deshalb wird er mit Gold-Zinn-Lot auf Kupfer- oder Keramikträger gelötet.</p>`,
 est:`<p>Submount und Kühlkörper, die die Wärme aus der aktiven Zone ableiten. Gesucht sind ein niedriger Wärmewiderstand und ein verträglicher Ausdehnungskoeffizient.</p>
<p class="eq">\\[ \\Delta T_{\\mathrm{j}} = R_{\\mathrm{th}} \\cdot P_{\\mathrm{V}}, \\qquad P_{\\mathrm{V}} = IV - P_{\\mathrm{opt}} \\]</p>
<p>\\( \\Delta T_{\\mathrm{j}} \\) ist die Temperaturerhöhung des Übergangs, \\( R_{\\mathrm{th}} \\) der Wärmewiderstand (K/W) und \\( P_{\\mathrm{V}} \\) die abgeführte Verlustleistung.</p>
<p class="eq">\\[ \\frac{d\\lambda}{dT} \\approx 0.3\\,\\mathrm{nm/K} \\qquad \\text{(GaAs, Fabry-Pérot-Dioden)} \\]</p>
<p>Die Verschiebung mit der Temperatur folgt der Bandlücke.</p>
<ul><li>\\( R_{\\mathrm{th}} \\): 1–10 K/W für einen Einzelemitter; ≈ 0.3–1 K/W für einen Barren.</li><li>Materialien: Cu, CuW, AlN, CVD-Diamant; AuSn-Lot.</li><li>Elektrischer Wirkungsgrad: 50–70 %.</li></ul>
<p><b>Häufiger Fehler:</b> die Gehäusetemperatur festzulegen und die Chiptemperatur als fest anzunehmen. Der Übergang ist heißer, und seine Temperatur ändert sich mit dem Strom.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Diode bars','https://www.rp-photonics.com/diode_bars.html']]},

 colim:{div:`<p>Die Kollimationslinse richtet das aus der Diode austretende Licht aus. Ohne sie würde sich der Strahl wie ein Fächer öffnen.</p>
<p>Der Ausgang des Chips ist ein hauchdünner Spalt. Deshalb öffnet sich das Licht in einer Richtung stark und in der anderen wenig, wie das Wasser aus einem flachgedrückten Schlauch.</p>
<p>Meist ist es eine Zylinderlinse von weniger als einem Millimeter, die fast direkt auf den Chip geklebt wird.</p>`,
 est:`<p>Optik, die den stark astigmatischen Strahl der Diode kollimiert. Die aktive Zone ist ≈ 1 µm hoch und 1 bis 100 µm breit.</p>
<p class="eq">\\[ \\theta \\approx \\frac{\\lambda}{\\pi w_0} \\qquad \\text{(Halbwinkel, Gauß-Strahl)} \\]</p>
<p>\\( w_{0} \\) ist der Taillenradius. Deshalb divergiert die schnelle Achse (vertikal) viel stärker als die langsame Achse.</p>
<p class="eq">\\[ D \\approx 2f\\tan\\theta_{1/2} \\]</p>
<p>\\( D \\) ist der Durchmesser des kollimierten Strahls, \\( f \\) die Brennweite und \\( \\theta_{1/2} \\) der Divergenzhalbwinkel.</p>
<ul><li>Schnelle Achse: 30–40° (FWHM); langsame Achse: 6–12°.</li><li>Kollimator der schnellen Achse (FAC): \\( f \\approx 0.1\\text{–}1\\,\\mathrm{mm} \\), asphärisch.</li><li>Zusätzlich verwendet man einen Kollimator der langsamen Achse oder anamorphotische Prismen.</li></ul>
<p><b>Häufiger Fehler:</b> von einer einzigen sphärischen Linse einen runden Strahl zu erwarten. Der Strahl tritt elliptisch und astigmatisch aus, und jede Achse braucht ihre eigene Korrektur.</p>`,
 refs:[['RP Photonics: Cylindrical lenses','https://www.rp-photonics.com/cylindrical_lenses.html'],['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html']]},

 chorro:{div:`<p>Der Farbstoffstrahl ist ein dünner Flüssigkeitsfilm, der mit hoher Geschwindigkeit fließt. Der gelöste Farbstoff ist das aktive Medium.</p>
<p>Er ist wie ein flacher Wasserstrahl eines Springbrunnens, aber aus einem fluoreszierenden Farbstoff, der im Pumplicht leuchtet.</p>
<p>Mit verschiedenen Farbstoffen deckt man das gesamte sichtbare Spektrum ab. Rhodamin 6G, der am häufigsten verwendete, strahlt gelb-orange.</p>`,
 est:`<p>Freier Flüssigkeitsfilm ohne Fenster im Brewster-Winkel. Die Strömung erneuert die Moleküle, bevor sie sich im Triplettzustand ansammeln oder zerfallen.</p>
<p class="eq">\\[ t_{\\mathrm{Transit}} = \\frac{2w}{v} \\]</p>
<p>\\( w \\) ist der Radius des Pumpfokus und \\( v \\) die Strahlgeschwindigkeit. Sie muss kleiner sein als die Zeit zur Triplettbildung.</p>
<p class="eq">\\[ g = \\sigma_{\\mathrm{e}}N_1 - \\sigma_{\\mathrm{T}}N_{\\mathrm{T}} \\]</p>
<p>\\( \\sigma_{\\mathrm{e}} \\) ist der Emissionsquerschnitt, \\( N_{1} \\) die Besetzung des angeregten Singuletts und \\( \\sigma_{\\mathrm{T}}N_{\\mathrm{T}} \\) die Absorption aus dem Triplett.</p>
<ul><li>Dicke: 0.1–0.3 mm; Geschwindigkeit: ≈ 10 m/s.</li><li>Konzentration: 10⁻⁴–10⁻³ mol/L.</li><li>Rhodamin 6G: ≈ 560–640 nm.</li></ul>
<p><b>Häufiger Fehler:</b> zu glauben, die Strömung kühle nur. Ihre Hauptaufgabe im Dauerstrichbetrieb ist es, im Triplett gefangene Moleküle abzutransportieren.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html'],['Schäfer (Hrsg.), Dye Lasers (3. Aufl., 1990)','']]},

 bombacol:{div:`<p>Die Umwälzpumpe bewegt den Farbstoff aus einem Vorratsbehälter zur Düse des Strahls und wieder zurück.</p>
<p>Sie ist wie die Pumpe eines Aquariums: Sie hält die Flüssigkeit ständig in Bewegung und leitet sie durch einen Filter.</p>
<p>Der Behälter fasst einen halben bis mehrere Liter. So wird dasselbe Molekül nur kurz benutzt, bevor es sich ausruht.</p>`,
 est:`<p>Pumpe (Zahnrad- oder Kreiselpumpe), die der Düse einen stabilen Druck liefert. Druckrauschen wird zu Amplitudenrauschen im Laser.</p>
<p class="eq">\\[ v \\approx \\sqrt{\\frac{2\\Delta p}{\\rho}} \\]</p>
<p>Bernoulli-Gleichung: \\( \\Delta p \\) ist der Druckabfall an der Düse und \\( \\rho \\) die Dichte des Lösungsmittels.</p>
<p class="eq">\\[ Q = v \\cdot A_{\\text{Düse}} \\]</p>
<p>\\( Q \\) ist der Volumenstrom und \\( A_{\\text{Düse}} \\) die Austrittsfläche der Düse.</p>
<ul><li>Druck: 1–10 bar.</li><li>Lösungsmittel: Ethylenglykol (\\( \\rho \\approx 1.1\\,\\mathrm{g/cm^3} \\)), wegen seiner Viskosität.</li><li>Filter von ≈ 1 µm, um Partikel im Strahl zu vermeiden.</li></ul>
<p><b>Häufiger Fehler:</b> Blasen und Pulsationen zu ignorieren. Eine Blase im Strahl streut den Laserstrahl und schaltet den Laser kurzzeitig aus.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html']]},

 brewster:{div:`<p>Die Brewster-Fenster schließen die Enden der Röhre ab. Sie sind in einem genauen Winkel geneigt.</p>
<p>Bei diesem Winkel geht Licht, das in einer bestimmten Richtung schwingt, ohne jede Reflexion hindurch. Es ist, als würde das Glas für dieses Licht unsichtbar.</p>
<p>Deshalb ist das Licht vieler Gaslaser polarisiert. Es ist derselbe Effekt, den polarisierende Sonnenbrillen gegen Blendung nutzen.</p>`,
 est:`<p>Fenster, die im Brewster-Winkel geneigt sind: Die p-Polarisation erfährt keine Reflexion. Die s-Polarisation verliert an jeder Fläche und wird unterdrückt.</p>
<p class="eq">\\[ \\tan\\theta_{\\mathrm{B}} = n \\]</p>
<p>\\( \\theta_{\\mathrm{B}} \\) wird von der Flächennormalen aus gemessen, und \\( n \\) ist der Brechungsindex des Fensters (mit Luft auf der anderen Seite).</p>
<p class="eq">\\[ R_{\\mathrm{s}} = \\frac{\\sin^2(\\theta_{\\mathrm{i}} - \\theta_{\\mathrm{t}})}{\\sin^2(\\theta_{\\mathrm{i}} + \\theta_{\\mathrm{t}})} \\qquad R_{\\mathrm{p}}(\\theta_{\\mathrm{B}}) = 0 \\]</p>
<p>Fresnel-Formeln. \\( \\theta_{\\mathrm{t}} \\) ist der Brechungswinkel.</p>
<ul><li>Quarzglas \\( (n \\approx 1.45) \\): \\( \\theta_{\\mathrm{B}} \\approx 55.4^\\circ \\); \\( R_{\\mathrm{s}} \\approx 13\\,\\% \\) pro Fläche.</li><li>ZnSe im CO₂-Laser \\( (n \\approx 2.4) \\): \\( \\theta_{\\mathrm{B}} \\approx 67^\\circ \\).</li><li>Verlust für p: begrenzt durch Winkelabweichung und Verschmutzung.</li></ul>
<p><b>Häufiger Fehler:</b> zu glauben, das Fenster absorbiere das s-Licht. Es reflektiert es nur aus der Achse heraus; dieser Verlust verhindert, dass die s-Polarisation die Schwelle erreicht.</p>`,
 refs:[['RP Photonics: Brewster windows','https://www.rp-photonics.com/brewster_windows.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 chaqueta:{div:`<p>Der Kühlmantel ist ein äußeres Rohr, durch das Wasser zirkuliert. Er führt die vom Laser erzeugte Wärme ab.</p>
<p>Er funktioniert wie das Kühlsystem eines Autos: Das Wasser fließt vorbei, nimmt die Wärme mit und kommt wärmer wieder heraus.</p>
<p>Ein 100-W-CO₂-Laser braucht ständig zirkulierendes Wasser. Ohne es verliert die Röhre innerhalb von Minuten an Leistung.</p>`,
 est:`<p>Hülle mit Kühlmittelzirkulation (deionisiertes Wasser) um die Röhre oder den Stab. Sie hält die Temperatur des Gases oder des Kristalls stabil.</p>
<p class="eq">\\[ P_{\\mathrm{th}} = \\dot{m}\\,c_{\\mathrm{p}}\\,\\Delta T \\]</p>
<p>\\( \\dot{m} \\) ist der Massenstrom, \\( c_{\\mathrm{p}} \\) die spezifische Wärmekapazität (Wasser ≈ 4.18 kJ/(kg·K)) und \\( \\Delta T \\) die Differenz zwischen Austritt und Eintritt.</p>
<p class="eq">\\[ \\eta_{\\mathrm{Laser}} = \\frac{P_{\\mathrm{aus}}}{P_{\\mathrm{el}}} \\;\\to\\; P_{\\mathrm{th}} \\approx (1 - \\eta)\\,P_{\\mathrm{el}} \\]</p>
<p>Fast die gesamte elektrische Leistung, die nicht als Strahl austritt, landet im Wasser.</p>
<ul><li>CO₂: Wirkungsgrad 10–20 %; Kühlung auf 15–25 °C.</li><li>Durchfluss: 1–10 L/min.</li><li>Bei 1 L/min und \\( \\Delta T = 5\\,\\mathrm{K} \\) werden ≈ 350 W abgeführt.</li></ul>
<p><b>Häufiger Fehler:</b> Leitungswasser zu verwenden. Die Ionen leiten in Hochspannungsbereichen Strom und bilden Ablagerungen, die den Fluss blockieren.</p>`,
 refs:[['RP Photonics: CO2 lasers','https://www.rp-photonics.com/co2_lasers.html'],['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html']]},

 caja:{div:`<p>Die Entladungskammer des Excimerlasers ist eine Metallbox, gefüllt mit Gas unter Druck. Darin durchquert eine sehr kurze elektrische Entladung das Gas.</p>
<p>Das Gas bildet Moleküle, die nur existieren, solange sie angeregt sind. Beim Aussenden von Licht zerfallen sie sofort.</p>
<p>Diese Laser senden ultraviolettes Licht aus. Sie werden zur Herstellung von Computerchips und für die Kurzsichtigkeitschirurgie verwendet.</p>`,
 est:`<p>Gehäuse mit transversaler Hochdruckentladung und Vorionisierung. Das Medium ist ein angeregtes Dimer aus Edelgas und Halogen (KrF*, ArF*, XeCl*).</p>
<p class="eq">\\[ \\mathrm{Kr}^* + \\mathrm{F_2} \\to \\mathrm{KrF}^* + \\mathrm{F} \\qquad \\mathrm{KrF}^* \\to \\mathrm{Kr} + \\mathrm{F} + h\\nu \\]</p>
<p>Der untere Zustand ist abstoßend und dissoziiert in ≈ 1 ps, daher ist die Inversion automatisch.</p>
<p class="eq">\\[ E_{\\mathrm{Photon}}(\\mathrm{eV}) \\approx \\frac{1240}{\\lambda(\\mathrm{nm})} \\]</p>
<p>KrF bei 248 nm liefert Photonen von 5.0 eV; ArF bei 193 nm solche von 6.4 eV.</p>
<ul><li>ArF 193 nm, KrF 248 nm, XeCl 308 nm, XeF 351 nm.</li><li>Druck: 2–4 bar, überwiegend Ne oder He; Halogen ≈ 0.1 %.</li><li>Pulse: 10–30 ns; 10 Hz bis 6 kHz; Energien von mJ bis J.</li></ul>
<p><b>Häufiger Fehler:</b> zu denken, ein „Excimer“ sei immer ein Dimer aus gleichen Atomen. Die praktisch genutzten sind Exciplexe aus zwei verschiedenen Spezies.</p>`,
 refs:[['RP Photonics: Excimer lasers','https://www.rp-photonics.com/excimer_lasers.html'],['Svelto, Principles of Lasers (5. Aufl., 2010), Kap. 10','']]},

 camara:{div:`<p>Die Reaktionskammer ist der Ort, an dem sich zwei Gase mischen und reagieren. Die chemische Reaktion selbst erzeugt die angeregten Moleküle.</p>
<p>Sie ist wie ein Lagerfeuer, das statt Wärme geordnetes Licht liefert. Es braucht keine Steckdose: Die Energie stammt aus den Chemikalien.</p>
<p>Der Fluorwasserstofflaser sendet Infrarot nahe 2.7 µm aus. Er wurde als Waffe mit Leistungen von Megawatt getestet.</p>`,
 est:`<p>Mischzone, in der eine exotherme Reaktion die Produkte in hohen Schwingungszuständen zurücklässt. Das typische Beispiel ist der HF-Laser.</p>
<p class="eq">\\[ \\mathrm{F} + \\mathrm{H_2} \\to \\mathrm{HF}(v) + \\mathrm{H} \\qquad (\\Delta H \\approx -132\\,\\mathrm{kJ/mol}) \\]</p>
<p>\\( v \\) ist das Schwingungsniveau. Die Reaktion bevorzugt \\( v = 2 \\) und 3, was zu einer Inversion zwischen Schwingungsniveaus führt.</p>
<p class="eq">\\[ \\nu_{\\mathrm{P}}(J) = \\nu_v - (B' + B'')J + (B' - B'')J^2 \\]</p>
<p>P-Zweig des Schwingungs-Rotations-Übergangs. Verstärkung kann bei partieller Inversion auftreten, auch ohne vollständige Schwingungsinversion.</p>
<ul><li>HF: 2.6–3.0 µm; DF: 3.6–4.2 µm.</li><li>COIL (Sauerstoff-Iod): 1.315 µm.</li><li>Druck im Resonator: wenige mbar bis einige zehn mbar.</li></ul>
<p><b>Häufiger Fehler:</b> anzunehmen, das Licht stamme aus der Verbrennung. Es ist stimulierte Emission zwischen Schwingungsniveaus der Produktmoleküle.</p>`,
 refs:[['Svelto, Principles of Lasers (5. Aufl., 2010), Kap. 10','']]},

 toberas:{div:`<p>Die Düsen beschleunigen das Gas auf Überschallgeschwindigkeit, bevor es die Laserzone erreicht.</p>
<p>Wenn es sich so schnell ausdehnt, kühlt das Gas ab, so wie sich eine Spraydose kalt anfühlt, wenn das Gas herausströmt.</p>
<p>Das kalte Gas leert die niedrigen Energieniveaus. So lassen sich leichter mehr Moleküle oben als unten finden.</p>`,
 est:`<p>Satz von konvergent-divergenten Düsen. Sie expandieren das Gas, um Temperatur und Druck zu senken, und frieren die Schwingungsverteilung ein.</p>
<p class="eq">\\[ \\frac{T}{T_0} = \\left[1 + \\frac{(\\gamma - 1)M^2}{2}\\right]^{-1} \\]</p>
<p>Isentrope Expansion: \\( T_{0} \\) ist die Ruhetemperatur, \\( M \\) die Mach-Zahl und \\( \\gamma \\) das Verhältnis der spezifischen Wärmekapazitäten.</p>
<p class="eq">\\[ \\frac{A}{A^*} = \\frac{1}{M}\\left[\\frac{2}{\\gamma + 1}\\left(1 + \\frac{(\\gamma - 1)M^2}{2}\\right)\\right]^{\\frac{\\gamma + 1}{2(\\gamma - 1)}} \\]</p>
<p>A* ist die Fläche der Düsenenge. Sie legt die Mach-Zahl am Austritt fest.</p>
<ul><li>Austritts-Mach-Zahl: 2–4.</li><li>Temperatur nach der Expansion: ≈ 100–400 K.</li><li>Sie werden auch in gasdynamischen CO₂-Lasern verwendet.</li></ul>
<p><b>Häufiger Fehler:</b> zu glauben, die Düse transportiere nur Gas. Die Kühlung durch Expansion ist entscheidend für die Inversion und für die Verschmälerung der Linie.</p>`,
 refs:[['Anderson, Gasdynamic Lasers: An Introduction (1976)','']]},

 escape:{div:`<p>Der Abgasauslass führt die verbrauchten Gase aus der Laserkammer ab. Er hält den Strom aufrecht und senkt den Druck.</p>
<p>Er ist wie das Auspuffrohr eines Autos: Ohne ihn würden sich die Gase ansammeln, und der Motor würde ersticken.</p>
<p>Bei einem chemischen Laser sind die Abgase giftig und ätzend, wie Fluorwasserstoff. Sie müssen behandelt werden, bevor man sie freisetzt.</p>`,
 est:`<p>Diffusor und Vakuumsystem oder Ejektoren, die Druck zurückgewinnen und die Reaktionsprodukte abführen. Sie verhindern die Deaktivierung durch Stöße und die thermische Blockade.</p>
<p class="eq">\\[ \\dot{m} = \\rho\\,v\\,A \\]</p>
<p>Massenstrom, der kontinuierlich abgeführt werden muss: Dichte mal Geschwindigkeit mal Fläche.</p>
<p class="eq">\\[ \\frac{p_{\\mathrm{aus}}}{p_{\\mathrm{cav}}} \\gt 1 \\qquad \\text{(Druckrückgewinnung im Diffusor)} \\]</p>
<p>Der Diffusor bremst die Überschallströmung ab und erhöht ihren Druck, damit sie ausgestoßen werden kann.</p>
<ul><li>Druck im Resonator: wenige mbar bis einige zehn mbar.</li><li>Gase: HF, He, DF; sie erfordern chemische Wäsche.</li><li>Hochleistungssysteme verbrauchen kg an Reagenzien pro Sekunde.</li></ul>
<p><b>Häufiger Fehler:</b> den Abgasauslass als Nebensache zu betrachten. Steigt der Druck, deaktiviert kaltes HF die angeregten Moleküle, und die Verstärkung sinkt.</p>`,
 refs:[['Svelto, Principles of Lasers (5. Aufl., 2010), Kap. 10','']]},

 canon:{div:`<p>Der Beschleuniger schießt Elektronen fast mit Lichtgeschwindigkeit ab. Diese Elektronen sind das „aktive Medium“ des Freie-Elektronen-Lasers.</p>
<p>Er ist wie eine sehr lange Startbahn: Jeder Abschnitt gibt den Elektronen einen elektrischen Schub.</p>
<p>Die größten Röntgenlaser nutzen Beschleuniger von mehr als einem Kilometer Länge. Mit ihnen werden sich bewegende Moleküle gefilmt.</p>`,
 est:`<p>Elektronenkanone (Photoinjektor) gefolgt von einem Hochfrequenz-Linearbeschleuniger. Er erzeugt Strahlen mit hoher Energie, geringer Emittanz und hohem Spitzenstrom.</p>
<p class="eq">\\[ \\gamma = \\frac{E}{m_{\\mathrm{e}}c^2} = 1 + \\frac{E_{\\mathrm{k}}}{0.511\\,\\mathrm{MeV}} \\]</p>
<p>\\( \\gamma \\) ist der Lorentz-Faktor, \\( E \\) die Gesamtenergie und \\( E_{\\mathrm{k}} \\) die kinetische Energie des Elektrons.</p>
<p class="eq">\\[ \\varepsilon_{\\mathrm{n}} \\le \\frac{\\gamma\\lambda}{4\\pi} \\]</p>
<p>Näherungskriterium: Die normierte Emittanz \\( \\varepsilon_{\\mathrm{n}} \\) muss vergleichbar mit der des Lichtstrahls oder kleiner sein, damit es zu effizienter Verstärkung kommt.</p>
<ul><li>Infrarot-FEL: 10–100 MeV.</li><li>Harte-Röntgen-FEL: 6–17.5 GeV (LCLS, European XFEL).</li><li>Spitzenstrom: 1–5 kA; \\( \\varepsilon_{\\mathrm{n}} \\approx 0.3\\text{–}1\\,\\mathrm{mm\\cdot mrad} \\).</li></ul>
<p><b>Häufiger Fehler:</b> zu denken, die Elektronen wechselten zwischen Atomniveaus. Sie sind frei; die Wellenlänge wird durch ihre Energie und den Undulator festgelegt.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang und Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 ondulador:{div:`<p>Der Undulator ist eine lange Reihe von Magneten mit abwechselnden Polen. Er lässt die Elektronen im Vorbeifliegen im Zickzack schwingen.</p>
<p>Jedes Mal, wenn ein Elektron die Richtung ändert, sendet es Licht aus. Es ist wie bei einem Slalomläufer, der in jeder Kurve Blitze von sich gibt.</p>
<p>Je schneller die Elektronen sind, desto kürzer ist die Wellenlänge des Lichts. So gelangt man bis zu Röntgenstrahlen.</p>`,
 est:`<p>Periodische Magnetanordnung, die eine sinusförmige Transversalbewegung erzwingt. Die Wechselwirkung mit dem Licht bündelt die Elektronen (Microbunching) und erzeugt kohärente Emission.</p>
<p class="eq">\\[ \\lambda = \\frac{\\lambda_{\\mathrm{u}}\\,(1 + K^2/2)}{2\\gamma^2} \\]</p>
<p>\\( \\lambda_{\\mathrm{u}} \\) ist die Undulatorperiode, \\( \\gamma \\) der Lorentz-Faktor und \\( K \\) der Undulatorparameter.</p>
<p class="eq">\\[ K = \\frac{eB_0\\lambda_{\\mathrm{u}}}{2\\pi m_{\\mathrm{e}}c} \\approx 0.934 \\cdot B_0[\\mathrm{T}] \\cdot \\lambda_{\\mathrm{u}}[\\mathrm{cm}] \\]</p>
<p>\\( B_{0} \\) ist das maximale Magnetfeld auf der Achse.</p>
<ul><li>\\( \\lambda_{\\mathrm{u}} \\): 1–10 cm; \\( K \\approx 1\\text{–}4 \\).</li><li>Länge: einige Meter (Infrarot) bis mehr als 100 m (Röntgen).</li><li>Beispiel: \\( \\gamma \\approx 2\\times10^{4} \\), \\( \\lambda_{\\mathrm{u}} = 3\\,\\mathrm{cm} \\), \\( K = 3 \\to \\lambda \\approx 0.2\\,\\mathrm{nm} \\).</li></ul>
<p><b>Häufiger Fehler:</b> den Faktor \\( 2\\gamma^2 \\) zu vergessen. Relativistische Kontraktion und Doppler-Effekt verkürzen die Periode von Zentimetern auf Nanometer.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang und Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 dump:{div:`<p>Der Strahlfänger nimmt die Elektronen auf, nachdem sie das Licht erzeugt haben. Er bremst sie sicher ab.</p>
<p>Er ist wie das Netz am Ende eines Schießstands: Es fängt auf, was nicht mehr gebraucht wird, bevor es Schaden anrichtet.</p>
<p>Die Elektronen tragen viel Energie. Beim Abbremsen erzeugen sie Wärme und Strahlung, deshalb ist der Strahlfänger in Beton eingegraben.</p>`,
 est:`<p>Block aus Material mit niedriger Ordnungszahl, gekühlt und von Abschirmung umgeben. Er absorbiert die Energie des Elektronenstrahls und schließt die Sekundärstrahlung ein.</p>
<p class="eq">\\[ P = E_{\\mathrm{Strahl}} \\cdot \\bar{I} \\]</p>
<p>Deponierte Leistung: Energie pro Elektron (in eV, numerisch V) mal mittlerer Strom \\( \\bar{I} \\).</p>
<p class="eq">\\[ X_0\\text{: Strahlungslänge; } \\quad I(x) \\propto e^{-x/X_0} \\]</p>
<p>Hochenergetische Elektronen verlieren über Strecken in der Größenordnung von \\( X_{0} \\) Energie durch Bremsstrahlung und erzeugen Schauer.</p>
<ul><li>Materialien: Graphit, Aluminium, Kupfer; Wasserkühlung.</li><li>\\( X_{0} \\): ≈ 19 cm in Graphit, ≈ 1.4 cm in Kupfer.</li><li>Leistungen: W bis hunderte kW.</li></ul>
<p><b>Häufiger Fehler:</b> zu denken, es genüge, die Elektronen zu stoppen. Die Schauer erzeugen Gammastrahlung und Neutronen, die eine dicke Abschirmung erfordern.</p>`,
 refs:[['RP Photonics: Beam dumps','https://www.rp-photonics.com/beam_dumps.html'],['Particle Data Group, Review of Particle Physics: Passage of particles through matter','']]},

 ktp:{div:`<p>Der Verdopplerkristall wandelt Infrarotlicht in Licht mit halber Wellenlänge um. So wird das Infrarot bei 1064 nm zu grünem Licht bei 532 nm.</p>
<p>Es ist, als würden zwei Photonen zu einem mit doppelter Energie verschmelzen. Die Farbe ändert sich, ohne dass die Ordnung des Strahls verloren geht.</p>
<p>Grüne Laserpointer enthalten einen solchen Kristall, oft aus KTP. Deshalb können sie gefährliches Infrarot abgeben, wenn der Filter fehlt.</p>`,
 est:`<p>Nichtlinearer, nicht zentrosymmetrischer Kristall. Er erzeugt die zweite Harmonische (SHG) über die Suszeptibilität zweiter Ordnung \\( \\chi^{(2)} \\).</p>
<p class="eq">\\[ \\Delta k = k_{2\\omega} - 2k_{\\omega} = 0 \\;\\Leftrightarrow\\; n(2\\omega) = n(\\omega) \\]</p>
<p>Phasenanpassung: erreicht über Doppelbrechung durch Wahl von Winkel, Polarisation und Temperatur.</p>
<p class="eq">\\[ \\eta_{\\mathrm{SHG}} \\propto d_{\\mathrm{eff}}^2\\,L^2\\,I_{\\omega} \\cdot \\operatorname{sinc}^2(\\Delta k L/2) \\qquad L_{\\mathrm{c}} = \\pi/\\Delta k \\]</p>
<p>Wirkungsgrad bei geringer Konversion: \\( d_{\\mathrm{eff}} \\) ist der effektive nichtlineare Koeffizient, \\( L \\) die Länge, \\( I_{\\omega} \\) die Intensität der Grundwelle und \\( L_{\\mathrm{c}} \\) die Kohärenzlänge.</p>
<ul><li>KTP (KTiOPO₄), Typ II für 1064→532 nm: \\( d_{\\mathrm{eff}} \\approx 3\\,\\mathrm{pm/V} \\).</li><li>Länge: 2–10 mm.</li><li>Weitere: LBO, BBO, PPLN (Quasi-Phasenanpassung).</li></ul>
<p><b>Häufiger Fehler:</b> zu glauben, die Konversion wachse mit \\( L \\) unbegrenzt. Ist \\( \\Delta k \\neq 0 \\), oszilliert die Leistung mit der Periode \\( 2L_{\\mathrm{c}} \\); bei kurzen Pulsen begrenzt zudem die spektrale Akzeptanz.</p>`,
 refs:[['RP Photonics: Frequency doubling','https://www.rp-photonics.com/frequency_doubling.html'],['RP Photonics: Phase matching','https://www.rp-photonics.com/phase_matching.html'],['Boyd, Nonlinear Optics (3. Aufl., 2008), Kap. 2','']]},

 sesam:{div:`<p>Der sättigbare Absorberspiegel ist ein Spiegel, der anfangs etwas Licht absorbiert. Ist das Licht sehr intensiv, hört er auf zu absorbieren und reflektiert mehr.</p>
<p>Er ist wie eine Tür, die sich nur mit einem kräftigen Stoß öffnet. Intensive Lichtblitze kommen durch; schwaches Licht bleibt zurück.</p>
<p>Damit entstehen Pulse von Pikosekunden oder Femtosekunden. Sie sind so kurz, dass das Licht während eines Pulses weniger als einen Millimeter vorankommt.</p>`,
 est:`<p>Halbleiterspiegel (SESAM): ein Bragg-Spiegel mit absorbierenden Quantentöpfen. Sein Verlust sinkt mit der Fluenz und begünstigt intensive Spitzen (passive Modenkopplung).</p>
<p class="eq">\\[ \\alpha(I) = \\frac{\\alpha_0}{1 + I/I_{\\mathrm{sat}}} \\]</p>
<p>Sättigbare Absorption für Dauerstrichlicht: \\( \\alpha_{0} \\) ist die ungesättigte Absorption und \\( I_{\\mathrm{sat}} \\) die Sättigungsintensität.</p>
<p class="eq">\\[ E_{\\mathrm{p}}^2 \\gt E_{\\mathrm{sat,L}}\\,E_{\\mathrm{sat,A}}\\,\\Delta R \\]</p>
<p>Kriterium gegen gütegeschaltete Modenkopplung: \\( E_{\\mathrm{p}} \\) ist die Pulsenergie im Resonator, \\( E_{\\mathrm{sat,L}} \\) und \\( E_{\\mathrm{sat,A}} \\) sind die Sättigungsenergien von Medium und Absorber und \\( \\Delta R \\) die Modulationstiefe.</p>
<ul><li>Modulationstiefe \\( \\Delta R \\): 0.1–10 %.</li><li>Sättigungsfluenz: 10–100 µJ/cm².</li><li>Erholzeit: ps bis einige zehn ps.</li></ul>
<p><b>Häufiger Fehler:</b> zu glauben, die Pulsdauer sei gleich der Erholzeit. In Festkörperlasern erhält man dank Dispersion und Soliton-Effekten kürzere Pulse.</p>`,
 refs:[['RP Photonics: Semiconductor saturable absorber mirrors','https://www.rp-photonics.com/semiconductor_saturable_absorber_mirrors.html'],['RP Photonics: Mode locking','https://www.rp-photonics.com/mode_locking.html'],['Keller, Nature 424, 831 (2003)','']]},

 chipmicro:{div:`<p>Der Mikroresonator ist ein vollständiger Laser in einem Kristall von weniger als einem Millimeter. Die Spiegel sind auf seine beiden Seiten aufgedampft.</p>
<p>Er ist so kurz, dass nur ein einziger „Ton“ des Lichts hineinpasst. Wie eine sehr kurze Gitarrensaite, die einen sauberen, hohen Ton gibt.</p>
<p>Diese Laser passen auf eine Fingerspitze. Sie werden in grünen Laserpointern, bei der Entfernungsmessung und im LIDAR verwendet.</p>`,
 est:`<p>Mikrochip-Laser: sehr dünnes aktives Medium mit direkt aufgebrachten Beschichtungen, oft mit einem sättigbaren Absorber oder einem Verdopplerkristall verbunden.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{FSR}} = \\frac{c}{2nL} \\]</p>
<p>Bei sehr kleinem \\( L \\) übersteigt der Modenabstand die Verstärkungsbandbreite, und es schwingt nur eine einzige longitudinale Mode.</p>
<p class="eq">\\[ \\tau_{\\mathrm{c}} = \\frac{2nL}{c\\delta} \\]</p>
<p>Die Photonenlebensdauer ist sehr kurz. Mit passiver Güteschaltung ergibt das Pulse unter einer Nanosekunde.</p>
<ul><li>Nd:YVO₄: \\( L \\approx 0.2\\text{–}1\\,\\mathrm{mm} \\); \\( n \\approx 2.17 \\).</li><li>\\( L = 0.5\\,\\mathrm{mm} \\), \\( n = 2.17 \\): \\( \\Delta \\nu_{\\mathrm{FSR}} \\approx 140\\,\\mathrm{GHz} \\).</li><li>Nd:YAG + Cr⁴⁺:YAG: Pulse von 0.3–2 ns.</li></ul>
<p><b>Häufiger Fehler:</b> zu denken, „klein“ bedeute geringe Spitzenleistung. Sub-ns-Pulse von µJ erreichen kW an Spitzenleistung.</p>`,
 refs:[['RP Photonics: Microchip lasers','https://www.rp-photonics.com/microchip_lasers.html']]},

 objetivo:{div:`<p>Das Mikroskopobjektiv ist ein Linsensatz, der den Strahl auf einen winzigen Punkt bündelt.</p>
<p>Es ist dasselbe Teil, das Mikroskope im Schullabor verwenden, nur wird es hier umgekehrt eingesetzt: um Licht zu fokussieren, statt um zu schauen.</p>
<p>Damit wird Laserlicht in eine Faser von wenigen Mikrometern eingekoppelt oder Material mit Mikrometergenauigkeit geschnitten.</p>`,
 est:`<p>Aberrationskorrigiertes Linsensystem mit hoher numerischer Apertur. Es fokussiert den Strahl nahe am Beugungslimit.</p>
<p class="eq">\\[ \\mathrm{NA} = n\\sin\\theta \\]</p>
<p>\\( n \\) ist der Brechungsindex des Mediums zwischen Linse und Probe und \\( \\theta \\) der Halbwinkel des Lichtkegels.</p>
<p class="eq">\\[ d = \\frac{1.22\\,\\lambda}{\\mathrm{NA}} \\qquad w_0 \\approx \\frac{\\lambda}{\\pi\\,\\mathrm{NA}} \\]</p>
<p>\\( d \\) ist der Durchmesser bis zur ersten Nullstelle der Airy-Scheibe (gefüllte Pupille). \\( w_{0} \\) ist die Taille eines Gauß-Strahls in paraxialer Näherung.</p>
<p class="eq">\\[ M = \\frac{f_{\\mathrm{Tubus}}}{f_{\\mathrm{obj}}} \\]</p>
<p>Die nominelle Vergrößerung hängt von der Tubusbrennweite des Herstellers ab (zum Beispiel 180 oder 200 mm).</p>
<ul><li>10×: \\( \\mathrm{NA} \\approx 0.25 \\); 40×: \\( \\mathrm{NA} \\approx 0.65 \\); 100× Immersion: \\( \\mathrm{NA} \\approx 1.25\\text{–}1.4 \\).</li><li>Arbeitsabstand: von 0.1 mm bis über 10 mm.</li><li>Einmodenfaser bei 633 nm: Modendurchmesser ≈ 4 µm.</li></ul>
<p><b>Häufiger Fehler:</b> das Objektiv nach der Vergrößerung auszuwählen. Für die Einkopplung in eine Faser kommt es darauf an, Fokusgröße und NA der Faser anzupassen.</p>`,
 refs:[['RP Photonics: Microscope objectives','https://www.rp-photonics.com/microscope_objectives.html']]}
};
