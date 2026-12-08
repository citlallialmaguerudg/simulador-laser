/* Texte auf Deutsch. Zum Übersetzen: diese Datei als textos/xx.js kopieren, 'de' durch den Sprachcode ersetzen,
   nur die Texte (nicht die Schlüssel) übersetzen und die Datei in die Liste in index.html eintragen. */
(window.TEXTOS=window.TEXTOS||{}).de={
lang:'de',nombre:'Deutsch',num:'de-DE',
ui:{titulo:'Laserwerkstatt',elegir:'Laser wählen',idioma:'Sprache',escena:'Laser in 3D',cerrar:'Schließen',desarmar:'Zerlegen',armar:'Zusammenbauen',cuanto:'Wie weit zerlegen',
 deshacer:'Rückgängig',restablecer:'Zurücksetzen',gMedio:'Aktives Medium',gBomba:'Pumpen',gCav:'Resonator',gEsp:'Spiegel und Verluste',gPiezas:'Eingebaute Teile',
 vuelta:'Jeder Umlauf im Resonator',predice:'Sage voraus, was passiert',fCurva:'Ausgangsleistung in Abhängigkeit vom Pumpen',fEst:'Stabilität: Der Punkt muss im grünen Bereich liegen',fNiv:'Was die Atome tun',
 nota:'Stationäres Modell mit Parametern, die unter „Quellen dieses Lasers“ zitiert sind. Einige Werte sind Modellannahmen und entsprechend gekennzeichnet. Abstände und Strahldicke sind nicht maßstabsgetreu.',
 lasea:'Der Laser läuft',noLasea:'Der Laser läuft nicht',pico:'Spitze',en:'bei',ir:'Infrarot (wird rot dargestellt)',
 quePasara:'Was wird passieren?',si:'Ja, er läuft weiter',no:'Nein, er geht aus',salir:'Beenden',acerto:'Richtig geraten.',fallo:'Das war nicht so.',siguio:'Er hat weiter gelasert.',apago:'Er ist ausgegangen.',
 volvio:'Der Laser läuft wieder!',supera:'Die Verstärkung übersteigt die Verluste',
 qsw:(r,p)=>`Anfangsinversion ${r}-fach über der Schwelle; Spitze von ${p}.`,amplifica:x=>`In jedem Umlauf kann das Medium das ${x}-Fache dessen verstärken, was nötig ist, um die Verluste auszugleichen.`,
 inicio:'Bewege einen Regler oder entferne ein Teil. Hier siehst du, was sich geändert hat und, falls der Laser ausgeht, warum und wie du ihn wieder einschaltest.',cambio:'Änderung',
 todo:'All das muss korrigiert werden:',cualquiera:'Jede dieser Änderungen schaltet ihn ein:',esto:'Das schaltet ihn ein:',corregirTodo:'Alles korrigieren',
 antes:'Vorher',ahora:'Jetzt',inalcanzable:'Nicht erreichbar',dSalida:'Ausgang',dLam:'Wellenlänge',dUmbral:'Schwelle',dGan:'Verstärkung pro Umlauf',dPerd:'Verlust pro Umlauf',dRadio:'Strahlradius im Medium',dEst:'Stabilität g₁g₂',dModos:'Modenabstand',dTerm:'Thermische Linse',sinLente:'Keine',
 gana:'Gewinn',pierde:'Verlust',pUtil:'Tritt am Auskoppelspiegel aus',pHr:'Endspiegel',pInt:'Verschmutzung',pDif:'Verlässt den Resonator',pQsw:'Güteschalter',
 maximo:'Maximum',nunca:'Der Laser schwingt bei keinem Pumpniveau an',umbral:'Schwelle',excitado:'Angeregt',bajo:'Unteres Laserniveau',fundamental:'Grundwelle',pulsos:'Pulse von',dPulso:'Pulsdauer',dShg:'Zweite Harmonische',mlNo:x=>`Mit Modenkopplung passen nur ${x} Moden in die Bandbreite des Mediums: Das reicht nicht für Pulse. Man braucht ein breitbandiges Medium, etwa Ti:Saphir.`,mlSi:(x,t,f)=>`Etwa ${x} Moden addieren sich phasenrichtig und bilden Pulse von ${t}, die sich ${f} Millionen Mal pro Sekunde wiederholen. Die Dauer entspricht der theoretischen Grenze, die die Bandbreite des Mediums zulässt.`,shgTxt:(e,l)=>`Der Kristall wandelt ${e} % des Lichts in ${l} nm um. Die Umwandlung wächst mit der Spitzenleistung, deshalb funktioniert sie mit Pulsen viel besser.`,bc:'Leitungsband',bv:'Valenzband',bandas:'Halbleiter: Bänder, keine Niveaus',tres:'Drei Niveaus',casiTres:'Quasi-Drei-Niveaus',cuatro:'Vier Niveaus',
 guia:'Lehrerhandbuch',fuentes:'Quellen dieses Lasers',catalogo:'Vollständiger Katalog',buscar:'Laser suchen',soloExplorar:'Nur zum Erkunden: Dieser Laser lässt sich zerlegen, seine Physik wird aber nicht simuliert.',simular:'Einen ähnlichen simulieren',simularEste:'Diesen Laser simulieren',fEmision:'Emission',fBombeo:'Pumpen',fDistingue:'Was ihn auszeichnet',volver:'Zurück zur Werkstatt',fams:{solido:'Festkörper',fibra:'Faser',diodo:'Halbleiter',tubo:'Gas',vapor:'Metalldampf',liquido:'Flüssigkeiten, organische und biologische Medien',quimico:'Chemische Laser',fel:'Freie Elektronen und Röntgenstrahlen',emergente:'Neuartige Laser',pariente:'Verwandte des Lasers'},verif:{si:'Verifiziert',parcial:'Teilweise verifiziert',no:'Nicht verifiziert'},supuesto:'Modellannahme'},
medios:{ndyag:'Nd:YAG',ndyvo:'Nd:YVO₄',ndvid:'Nd:Glas',rubi:'Rubin',ybyag:'Yb:YAG',tizaf:'Ti:Saphir',ndylf:'Nd:YLF',prylf:'Pr:YLF',alexandrita:'Alexandrit',crlisaf:'Cr:LiSAF',eryag:'Er:YAG',tmyag:'Tm:YAG',hoyag:'Ho:YAG',crznse:'Cr:ZnSe',hene:'He-Ne',argon:'Argon-Ionen',kripton:'Krypton-Ionen',hecd:'He-Cd',co2:'CO₂',ybfibra:'Ytterbium-Faser',erfibra:'Erbium-Faser',rodamina:'Rhodamin 6G',dgan:'InGaN-Diode (445 nm)',dalgainp:'AlGaInP-Diode (650 nm)',dalgaas:'AlGaAs-Diode (808 nm)',dingaas:'InGaAs-Diode (976 nm)',dingaasp:'InGaAsP-Diode (1550 nm)'},
familias:{solido:'Festkörper',tubo:'Gas',fibra:'Faser',colorante:'Farbstoff',diodo:'Diode'},
bombeos:{d808:'808-nm-Diode',d940:'940-nm-Diode',d976:'976-nm-Diode',d980:'980-nm-Diode',d444:'Blaue 444-nm-Diode',d670:'Rote 670-nm-Diode',d785:'785-nm-Diode',t1908:'Thulium-Laser mit 1908 nm',v532:'Grüner 532-nm-Laser',lamp:'Blitzlampe',desc:'Elektrische Entladung',corr:'Direkter elektrischer Strom'},
espejos:{e441:'Für 420–460 nm (blau)',e515:'Für 500–530 nm (grün)',e590:'Für 550–650 nm',e633:'Für 633 nm (rot)',e647:'Für 630–660 nm',e694:'Für 694 nm (Rubin)',e790:'Für 700–900 nm',e1064:'Für 1000–1100 nm',e1550:'Für 1500–1600 nm',e2000:'Für 1,9–2,15 µm',e2400:'Für 2,1–2,8 µm',e2900:'Für 2,8–3,1 µm',e10600:'Für 9–11 µm (ZnSe)'},
ctl:{modo:'Betriebsart',shg:'Frequenz verdoppeln (KTP-Kristall)',ml:'Modenkopplung',T:'Chiptemperatur',Rb:'Rückseitige Facette',flujo:'Farbstoff umwälzen',Pdiodo:'Strom',ldiodo:'Chiplänge',spotdiodo:'Streifenbreite',Rocdiodo:'Reflektivität der Vorderfacette',perddiodo:'Interne Verluste',lfibra:'Faserlänge',Rocfibra:'Reflektivität des Ausgangsgitters',lchorro:'Dicke des Farbstoffstrahls',ltubo:'Röhrenlänge',medio:'Aktives Medium',bomba:'Pumpart',P:'Pumpleistung',Pgas:'Entladungsstrom',Plamp:'Spitzenleistung der Lampe',L:'Spiegelabstand',l:'Länge des Mediums',R1:'Krümmung des Endspiegels',R2:'Krümmung des Auskoppelspiegels',esp:'Beschichtung der Spiegel',Roc:'Reflektivität des Auskoppelspiegels',tilt:'Verkippung des Auskoppelspiegels',perd:'Verschmutzung und interne Verluste',spot:'Radius des Pumpflecks',qsw:'Güteschalter einsetzen',termica:'Thermische Linse berücksichtigen',hayMedio:'Aktives Medium',hayBomba:'Pumpquelle',hayHR:'Endspiegel',hayOC:'Auskoppelspiegel'},
plano:'Plan',
piezas:{
 hr:['Endspiegel','Reflektiert fast das gesamte Licht und schickt es zurück ins Medium. Beim Endpumpen lässt er das Pumplicht durch.'],
 oc:['Auskoppelspiegel','Teildurchlässiger Spiegel: Er schickt fast das ganze Licht zurück und lässt einen Teil austreten, den nutzbaren Strahl. Du kannst ihn ziehen, um den Resonator zu verändern.'],
 medio:['Aktives Medium','Hier findet die stimulierte Emission statt. Seine Atome bestimmen die Wellenlänge.'],
 soporte:['Kühlhalterung','Kupfer, das den Kristall hält und ihm Wärme entzieht.'],
 tubo:['Gasröhre','Enthält Helium und Neon bei niedrigem Druck.'],
 elec:['Elektroden','Legen die Hochspannung an, die die Entladung aufrechterhält.'],
 bomba:['Pumpquelle','Liefert die Energie, die die Atome in das angeregte Niveau hebt.'],
 lente:['Fokussierlinse','Bündelt das Pumplicht auf einen kleinen Punkt im Kristall.'],
 lamp:['Blitzlampen','Beleuchten den Stab von der Seite mit intensivem weißem Licht.'],
 refl:['Reflektor','Lenkt das Licht der Lampen auf den Stab.'],
 qsw:['Güteschalter (Q-Switch)','Sperrt den Resonator, während sich Energie ansammelt, und öffnet ihn schlagartig: Es entsteht ein kurzer Puls.'],
 med:['Leistungsmesser','Misst den austretenden Strahl.'],
 perilla:['Justierschrauben','Verkippen den Spiegel um Milliradiant.'],
 fibra:['Dotierte Faser','Der nur wenige Mikrometer dünne Kern enthält die aktiven Ionen. Das Licht wird geführt, daher müssen keine Spiegel justiert werden.'],
 fbg1:['Rückseitiges Faser-Bragg-Gitter','In den Kern eingeschriebene Streifen, die in einem schmalen Band fast 100 % reflektieren. Es dient als Endspiegel.'],
 fbg2:['Faser-Bragg-Gitter am Ausgang','Reflektiert nur einen Teil; der Rest tritt als nutzbarer Strahl aus.'],
 carrete:['Spule','Wickelt mehrere Meter Faser auf kleinem Raum auf.'],
 empalme:['Spleiß und Combiner','Verbindet die Pumpdiode mit dem Mantel der Faser.'],
 chip:['Halbleiterchip','Der p-n-Übergang, an dem Elektronen und Löcher rekombinieren und Licht aussenden. Er ist etwa einen Millimeter lang.'],
 caras:['Facetten des Chips','Die gespaltenen Enden des Kristalls wirken als Spiegel; sie können beschichtet sein.'],
 disip:['Kühlkörper','Kupfer, das dem Chip Wärme entzieht; die Temperatur verändert Schwelle und Farbe.'],
 colim:['Kollimationslinse','Der Strahl tritt stark divergent aus der kleinen Chipfacette aus; die Linse macht ihn parallel.'],
 chorro:['Farbstoffstrahl','Ein dünner Film aus gelöstem Rhodamin, der ununterbrochen zwischen den Spiegeln fließt.'],
 bombacol:['Umwälzpumpe','Bewegt den Farbstoff, um die Moleküle zu erneuern.'],
 brewster:['Brewster-Fenster','Schräg gestellte Fenster, die eine Polarisation verlustfrei durchlassen.'],
 chaqueta:['Wasserkühlung','Führt die Wärme der Entladung ab.'],
 caja:['Entladungskammer','Kammer mit dem Gas unter Druck; die Entladung verläuft quer zum Strahl und dauert Nanosekunden.'],
 camara:['Reaktionskammer','Hier mischen sich die Gase und reagieren; die chemische Reaktion hinterlässt angeregte Moleküle.'],
 toberas:['Düsen','Spritzen die Gase mit hoher Geschwindigkeit durch den Strahlbereich.'],
 escape:['Abgas','Führt die verbrauchten Gase ab; das aktive Medium wird ständig erneuert.'],
 canon:['Elektronenbeschleuniger','Erzeugt einen Elektronenstrahl mit nahezu Lichtgeschwindigkeit.'],
 ondulador:['Undulator','Magnete mit abwechselnden Polen, die die Elektronen im Zickzack ablenken; beim Abbiegen senden sie Licht aus, das verstärkt wird.'],
 dump:['Strahlfänger','Stoppt die Elektronen nach dem Undulator.'],
 ktp:['Verdopplerkristall (KTP)','Nichtlinearer Kristall, der zwei Photonen in eines mit doppelter Energie umwandelt.'],
 sesam:['Sättigbarer Absorberspiegel','Absorbiert schwaches Licht und reflektiert starkes: Er begünstigt Pulse und bringt die Moden in Phase.'],
 chipmicro:['Mikroresonator','Mikrometergroße Struktur, die das Licht einschließt: Scheibe, Ring, photonischer Kristall oder die Probe selbst.'],
 objetivo:['Mikroskopobjektiv','Fokussiert das Pumplicht und sammelt die Emission einer winzigen Struktur.']},
modos:{cw:'Dauerstrich',qsw:'Güteschaltung (ns-Pulse)',ml:'Modenkopplung (ultrakurze Pulse)'},
fix:{ml:'Zurück zum Dauerstrichbetrieb',shg:'Verdoppler entfernen',T:'Chip kühlen',Rb:'Rückseitige Facette beschichten',flujo:'Farbstoff umwälzen',hayMedio:'Aktives Medium einsetzen',hayBomba:'Pumpquelle anschließen',hayHR:'Endspiegel einsetzen',hayOC:'Auskoppelspiegel einsetzen',bomba:'Eine Pumpart verwenden, die das Medium absorbiert',esp:'Beschichtung der Spiegel ändern',tilt:'Auskoppelspiegel justieren',R2:'Krümmung des Auskoppelspiegels ändern',R1:'Krümmung des Endspiegels ändern',L:'Spiegelabstand korrigieren',P:'Pumpleistung anpassen',Roc:'Reflektivität des Auskoppelspiegels korrigieren',perd:'Oberflächen reinigen',qsw:'Güteschalter entfernen',termica:'Thermische Linse zurücksetzen',l:'Länge des Mediums korrigieren',spot:'Pumpfleck korrigieren'},
/* Warum der Laser nicht läuft. Gibt {t:Titel, p:Erklärung, Teil} zurück */
causa(s,c,n){const M=this.medios[s.medio],P=Fisica.MEDIOS[s.medio];
 if(!s.hayMedio)return{t:'Es ist kein aktives Medium vorhanden',p:'Ohne Atome, die angeregt werden können, gibt es keine stimulierte Emission. Spiegel allein erzeugen kein Licht.',z:'medio'};
 if(!s.hayBomba)return{t:'Es wird nicht gepumpt',p:'Die Atome befinden sich im unteren Niveau. Ohne Energie, die sie anhebt, gibt es keine Besetzungsinversion.',z:'bomba'};
 if(!s.hayHR||!s.hayOC)return{t:'Der Resonator ist offen',p:'Ein Spiegel fehlt. Das Licht durchquert das Medium und verschwindet, statt zur Verstärkung zurückzukehren.',z:!s.hayHR?'hr':'oc'};
 if(c.diodo&&s.bomba!=='corr')return{t:'Eine Diode wird mit Strom gepumpt',p:'In einer Laserdiode werden Elektronen und Löcher durch elektrischen Strom über den p-n-Übergang injiziert. Wähle direkten elektrischen Strom.',z:'bomba'};
 if(c.diodo&&c.umbral!==null&&s.P<c.umbral)return{t:s.T>45?'Der Chip ist für diesen Strom zu heiß':'Der Strom erreicht die Schwelle nicht',p:`Bei ${n(s.T)} °C beträgt der Schwellenstrom ${n(c.Ith*1000)} mA, und du legst ${n(s.P*1000)} mA an.${s.T>45?' Beim Erwärmen entweichen die Ladungsträger aus den Quantentöpfen, und die Verstärkung sinkt.':''}`,z:s.T>45?'disip':'bomba'};
 if(c.diodo&&c.umbral===null)return{t:'Nicht einmal der maximale Strom erreicht die Schwelle',p:`Die Schwelle läge bei ${n(c.Ith*1000)} mA. ${s.T>45?'Der Chip ist sehr heiß: Kühle ihn.':'Es gibt zu viele Verluste: Beschichte die Facetten oder verringere die internen Verluste.'}`,z:'chip'};
 if(c.triplete)return{t:'Der Farbstoff ist im Triplettzustand gefangen',p:'Ohne Umwälzung bleiben die Moleküle, die in den Triplettzustand übergehen, dort für Mikrosekunden und absorbieren genau das Laserlicht. Deshalb verwenden Dauerstrich-Farbstofflaser einen Strahl, der die Flüssigkeit erneuert.',z:'chorro'};
 if(!c.absorbe)return{t:'Das Medium absorbiert dieses Pumplicht nicht',p:s.bomba==='desc'||s.bomba==='corr'?`${M} leitet den Strom nicht auf diese Weise: Es muss optisch gepumpt werden.`:P.gas?`${M} ist ein Gas: Es wird durch eine elektrische Entladung gepumpt, die seine Atome durch Stöße anregt, nicht mit Licht.`:`Die Energie dieser Photonen stimmt nicht mit einer für diesen Laser nützlichen Absorptionsbande von ${M} überein. Das Licht durchquert das Medium, ohne es anzuregen.`,z:'bomba'};
 if(!c.ok)return{t:'Die Spiegel haben die falsche Farbe',p:`${M} emittiert bei ${c.lam} nm, und diese Spiegel reflektieren diese Wellenlänge nicht. Sie verhalten sich wie gewöhnliches Glas, und das Licht entweicht.`,z:'oc'};
 if(!c.estable&&c.pd.dif>.3*c.delta&&c.termico&&isFinite(c.fT)&&s.termica!==false&&Fisica.calc({...s,termica:false}).estable)return{t:'Die Wärme hat den Kristall in eine Linse verwandelt',p:`Das Pumpen erwärmt die Mitte des Kristalls stärker als den Rand, und der Brechungsindex ändert sich mit der Temperatur. Der Kristall wirkt wie eine Linse mit ${n(c.fT)} mm Brennweite, und damit ist der Resonator nicht mehr stabil (g₁g₂ = ${n(c.G)}). Verringere die Pumpleistung, verkürze den Resonator oder verwende einen Spiegel mit anderer Krümmung.`,z:'medio'};
 if(!c.estable&&c.pd.dif>.3*c.delta)return{t:'Der Resonator ist instabil',p:`Das Produkt g₁g₂ beträgt ${n(c.G)} und muss zwischen 0 und 1 liegen. In jedem Umlauf weitet sich der Strahl weiter auf, bis er den Resonator verlässt. Mit sehr viel Verstärkung kann ein Laser diesen Verlust überwinden; dieser hat sie nicht.`,z:'oc'};
 if(c.tras<.6)return{t:'Der Spiegel ist dejustiert',p:`Die Strahlachse hat sich um ${n(c.dx)} µm verschoben und läuft kaum noch durch den gepumpten Bereich: Es wird nur ${n(c.tras*100)} % der Verstärkung genutzt.`,z:'oc'};
 if(c.gan<0)return{t:'Das Medium absorbiert sein eigenes Licht',p:`Nur ${n(c.f2*100)} % der Atome sind angeregt. In diesem Medium ist das untere Laserniveau besetzt, daher wird das Laserlicht stärker absorbiert als verstärkt.${s.medio==='rubi'?' Weil Rubin ein Drei-Niveau-System ist, muss mehr als die Hälfte der Atome angeregt werden.':''}`,z:'medio'};
 const d=[['util','Der Auskoppelspiegel lässt zu viel Licht austreten',`Bei ${n(s.Roc)} % Reflektivität tritt in jedem Umlauf mehr Licht aus, als das Medium nachliefert.`,'oc'],['int','Es gibt zu viele interne Verluste','Staub, Kratzer oder eine schlechte Politur streuen in jedem Umlauf das Licht.','medio'],['dif','Der Strahl passt nicht mehr in den Resonator','Der Strahl ist so breit, dass die Ränder abgeschnitten werden.','oc'],['qsw','Der Güteschalter fügt zu viel Verlust hinzu','Die Zelle entzieht in jedem Umlauf etwas Licht, und dieser Laser hat sehr wenig Verstärkung.','qsw']].sort((a,b)=>c.pd[b[0]]-c.pd[a[0]])[0];
 if(P.gas&&c.umbral!==null&&s.P>c.umbral)return{t:'Der Strom ist zu hoch',p:'Jenseits des Optimums entleeren die Elektronen der Entladung auch das angeregte Niveau des Neons. Mehr Strom ergibt weniger Verstärkung.',z:'elec'};
 if(c.umbral!==null&&s.P<c.umbral)return{t:'Die Pumpleistung erreicht die Schwelle nicht',p:`Das Medium verstärkt, aber weniger, als pro Umlauf verloren geht. Um das auszugleichen, sind ${this.pot(c.umbral,s,n)} nötig.`,z:'bomba'};
 return{t:d[1],p:d[2]+' Nicht einmal die maximale Pumpleistung reicht aus, um das auszugleichen.',z:d[3]};},
pot(P,s,n){const m=Fisica.MEDIOS[s.medio];return s.bomba==='corr'?(P<1?n(P*1000)+' mA':n(P)+' A'):s.bomba==='desc'?n(P)+' '+(m.unidadI||'mA'):s.bomba==='lamp'?n(P/1000)+' kW':n(P)+' W';},
/* Was jede Änderung physikalisch bewirkt hat */
efecto(k,a,b,ca,cb,n){const sube=b[k]>a[k];switch(k){
 case'medio':return`Andere Atome, andere Niveaus: Jetzt wird bei ${cb.lam} nm emittiert. Ebenso ändern sich die Verstärkung, die Zeit, die das Atom angeregt bleibt, und welches Pumplicht absorbiert wird.`;
 case'bomba':return cb.absorbe?`Diese Quelle passt zur Absorption des Mediums.`:'Die neue Quelle passt nicht zu dem, was das Medium absorbieren kann.';
 case'P':if(cb.termico&&isFinite(cb.fT)&&ca.estable&&!cb.estable)return'Mehr Pumpleistung erwärmt den Kristall stärker: Seine thermische Linse wurde so stark, dass der Resonator instabil geworden ist.';return cb.gan>=ca.gan?'Mehr Atome erreichen das angeregte Niveau, und die Verstärkung steigt.'+(cb.lasea?' Oberhalb der Schwelle tritt die zusätzliche Energie als Strahl aus.':''):sube?'Jenseits des Optimums entleert mehr Strom das angeregte Niveau, und die Verstärkung sinkt.':'Weniger angeregte Atome: Die Verstärkung sinkt.';
 case'L':return`Die Geometrie hat sich geändert: g₁g₂ ging von ${n(ca.G)} auf ${n(cb.G)}, und die longitudinalen Moden haben jetzt ${n(cb.dnu/1e6)} MHz Abstand. ${cb.estable?'Der Resonator ist stabil.':'Der Resonator liegt außerhalb des stabilen Bereichs.'}`;
 case'l':return sube?'Es ist mehr Medium vorhanden: Es absorbiert mehr Pumplicht und verstärkt auf einer längeren Strecke. Wenn das Medium sein Licht wieder absorbiert, wächst auch dieser Verlust.':'Es ist weniger Medium vorhanden: Es absorbiert weniger Pumplicht und verstärkt auf einer kürzeren Strecke.';
 case'R1':case'R2':return`Die Krümmung fokussiert anders: g₁g₂ ging von ${n(ca.G)} auf ${n(cb.G)}, und der Strahlradius im Medium beträgt jetzt ${n(cb.w)} µm.`;
 case'esp':return cb.ok?'Diese Spiegel reflektieren das Licht des Mediums.':'Diese Spiegel reflektieren die Wellenlänge des Mediums nicht.';
 case'Roc':return sube?'Mehr Licht kehrt ins Medium zurück: Die Schwelle sinkt, aber pro Umlauf tritt ein kleinerer Anteil aus.':'Pro Umlauf tritt mehr Licht aus: '+(cb.lasea?'Der Strahl kann stärker werden, aber die Schwelle steigt.':'Die Schwelle steigt und wird nicht mehr erreicht.');
 case'tilt':return sube?'Durch die Verkippung verschiebt der Spiegel die Strahlachse und führt sie aus dem gepumpten Bereich heraus.':'Die Strahlachse kehrt in den gepumpten Bereich zurück.';
 case'perd':return sube?'Pro Umlauf geht mehr Licht verloren: Die Schwelle steigt und die Leistung sinkt.':'Pro Umlauf geht weniger Licht verloren.';
 case'spot':return sube?'Die Pumpleistung verteilt sich auf eine größere Fläche: Pro Watt gibt es weniger Verstärkung.':'Die Pumpleistung konzentriert sich: Pro Watt gibt es mehr Verstärkung.';
 case'termica':return b.termica?`Die Wärme des Pumpens wirkt wieder als Linse mit ${n(cb.fT)} mm Brennweite.`:'Die Erwärmung des Kristalls wird ignoriert: Der Resonator verhält sich, als wäre er kalt.';
 case'T':return b.T>a.T?`Beim Erwärmen entweichen mehr Ladungsträger und rekombinieren, ohne Licht zu erzeugen: Der Schwellenstrom stieg auf ${n(cb.Ith*1000)} mA. Die Wellenlänge verschob sich auf ${cb.lam} nm.`:`Beim Abkühlen sinkt der Schwellenstrom (${n(cb.Ith*1000)} mA), und die Wellenlänge verschiebt sich auf ${cb.lam} nm.`;
 case'Rb':return b.Rb>a.Rb?'Die rückseitige Facette reflektiert jetzt fast alles: Fast das gesamte Licht tritt vorne aus, und die Schwelle sinkt.':'Die rückseitige Facette ist jetzt eine einfache Spaltfläche des Kristalls (32 %): Hinten geht Licht verloren, und die Schwelle steigt.';
 case'flujo':return b.flujo?'Der Strahl erneuert die Moleküle, bevor sie sich im Triplettzustand ansammeln.':'Ohne Umwälzung sammeln sich die Moleküle im Triplettzustand an, der das Laserlicht absorbiert und Mikrosekunden dauert.';
 case'ml':return b.ml?'Ein sättigbarer Absorber lässt nur die intensivsten Spitzen durch, und die Resonatormoden kommen in Phase.':'Der Laser arbeitet wieder im Dauerstrichbetrieb.';
 case'shg':return b.shg?(cb.shg?`Der nichtlineare Kristall erzeugt Licht mit doppelter Frequenz, bei ${cb.shg.lam} nm.`:'Der Kristall ist eingesetzt, aber ohne Emission gibt es nichts zu verdoppeln.'):'Ohne Kristall tritt nur die Grundwellenlänge aus.';
 case'qsw':return b.qsw?(cb.q?'Der Laser speichert Energie und gibt sie in Pulsen ab. Die mittlere Leistung ist ähnlich oder geringer, aber die Spitzenleistung ist enorm.':'Die Zelle fügt einen Verlust hinzu. Hier erzeugt sie keinen Riesenpuls.'):'Der Laser strahlt wieder aus, ohne Energie zurückzuhalten.';
 default:return b[k]?'Das Teil ist wieder an seinem Platz.':'Du hast ein wesentliches Teil entfernt.';}},
retos:[
 {t:'Stärker gekrümmter Auskoppelspiegel',q:'Der Nd:YAG-Resonator ist 120 mm lang. Wenn du den Auskoppelspiegel durch einen mit 100 mm Krümmungsradius ersetzt, lasert er dann weiter?',m:'ndyag',c:{R2:100},k:'R2'},
 {t:'Pumpen auf Maximum',q:'Du erhöhst die Pumpleistung des Nd:YAG von 8 auf 20 W. Kommt mehr Licht heraus?',m:'ndyag',c:{P:20},k:'P'},
 {t:'Spiegel eines He-Ne',q:'Du setzt dem Nd:YAG die Spiegel eines He-Ne ein. Lasert er?',m:'ndyag',c:{esp:'e633'},k:'esp'},
 {t:'Mehr Strom für den He-Ne',q:'Du erhöhst den Strom des He-Ne von 6,5 auf 13 mA. Lasert er weiter?',m:'hene',c:{P:13},k:'P'},
 {t:'Auskoppelspiegel mit 90 %',q:'Ein Auskoppelspiegel mit 90 % funktioniert gut bei Nd:YVO₄. Funktioniert er auch beim He-Ne?',m:'hene',c:{Roc:90},k:'Roc'},
 {t:'Halbe Leistung für den Rubin',q:'Du senkst die Lampe des Rubins auf die Hälfte, 10 kW. Lasert er weiter?',m:'rubi',c:{P:10000},k:'P'},
 {t:'Heiße Diode',q:'Die 1550-nm-Diode arbeitet bei 40 mA und 25 °C. Wenn sich der Chip auf 140 °C erwärmt, lasert er dann weiter?',m:'dingaasp',c:{T:140},k:'T'},
 {t:'Ruhender Farbstoff',q:'Du schaltest die Pumpe aus, die das Rhodamin umwälzt. Lasert er weiter?',m:'rodamina',c:{flujo:false},k:'flujo'},
 {t:'Abgeschnittene Faser',q:'Bei der Ytterbium-Faser ersetzt du das Ausgangsgitter mit 25 % durch einen geraden Schnitt, der 4 % reflektiert. Lasert sie weiter?',m:'ybfibra',c:{Roc:4},k:'Roc'},
 {t:'Auskoppelspiegel mit 70 %',q:'Beim Nd:YAG senkst du die Reflektivität des Auskoppelspiegels von 95 auf 70 %. Lasert er weiter?',m:'ndyag',c:{Roc:70},k:'Roc'}]
};
