/* Textes en français. Pour traduire : copiez ce fichier en textos/xx.js, changez 'fr' par le code de la langue,
   traduisez uniquement les textes (pas les clés) et ajoutez le fichier à la liste de index.html. */
(window.TEXTOS=window.TEXTOS||{}).fr={
lang:'fr',nombre:'Français',num:'fr-FR',
ui:{titulo:'Atelier des lasers',elegir:'Choisir un laser',idioma:'Langue',escena:'Laser en 3D',cerrar:'Fermer',desarmar:'Démonter',armar:'Monter',cuanto:'Degré de démontage',
 deshacer:'Annuler',restablecer:'Réinitialiser',gMedio:'Milieu actif',gBomba:'Pompage',gCav:'Cavité',gEsp:'Miroirs et pertes',gPiezas:'Pièces en place',
 vuelta:'Chaque aller-retour dans la cavité',predice:'Prédis ce qui va se passer',fCurva:'Sortie selon le pompage',fEst:'Stabilité : le point doit tomber dans la zone verte',fNiv:'Ce que font les atomes',
 nota:'Modèle en régime stationnaire avec des paramètres cités dans « Sources de ce laser ». Certaines valeurs sont des hypothèses du modèle et sont signalées. Les distances et l’épaisseur du faisceau ne sont pas à l’échelle.',
 lasea:'Le laser émet',noLasea:'Pas d’effet laser',pico:'crête',en:'à',ir:'infrarouge (dessiné en rouge)',
 quePasara:'Que va-t-il se passer ?',si:'Oui, il continuera',no:'Non, il s’éteindra',salir:'Quitter',acerto:'Bonne réponse.',fallo:'Ce n’était pas ça.',siguio:'Il a continué à émettre.',apago:'Il s’est éteint.',
 volvio:'L’effet laser est revenu !',supera:'Le gain dépasse les pertes',
 qsw:(r,p)=>`Inversion initiale ${r} fois au-dessus du seuil ; pic de ${p}.`,amplifica:x=>`À chaque aller-retour, le milieu peut amplifier ${x} fois ce qu’il faut pour compenser les pertes.`,
 inicio:'Déplace un réglage ou retire une pièce. Tu verras ici ce qui a changé et, si le laser s’éteint, pourquoi et comment le rallumer.',cambio:'Changement',
 todo:'Il faut tout corriger :',cualquiera:'N’importe lequel de ces changements le rallume :',esto:'Ceci le rallume :',corregirTodo:'Tout corriger',
 antes:'Avant',ahora:'Maintenant',inalcanzable:'Inatteignable',dSalida:'Sortie',dLam:'Longueur d’onde',dUmbral:'Seuil',dGan:'Gain par aller-retour',dPerd:'Perte par aller-retour',dRadio:'Rayon du faisceau dans le milieu',dEst:'Stabilité g₁g₂',dModos:'Écart entre modes',dTerm:'Lentille thermique',sinLente:'Aucune',
 gana:'Gagne',pierde:'Perd',pUtil:'Sort par le coupleur',pHr:'Miroir de fond',pInt:'Saleté',pDif:'Sort de la cavité',pQsw:'Q-switch',
 maximo:'Maximum',nunca:'Pas d’effet laser, quel que soit le pompage',umbral:'seuil',excitado:'Excité',bajo:'Niveau bas du laser',fundamental:'Fondamental',pulsos:'impulsions de',dPulso:'Durée de l’impulsion',dShg:'Second harmonique',mlNo:x=>`Avec le verrouillage de modes, seuls ${x} modes tiennent dans la bande passante du milieu : ce n’est pas assez pour former des impulsions. Il faut un milieu à large bande, comme le Ti:saphir.`,mlSi:(x,t,f)=>`Environ ${x} modes s’additionnent en phase et forment des impulsions de ${t} qui se répètent ${f} millions de fois par seconde. La durée est la limite théorique permise par la bande passante du milieu.`,shgTxt:(e,l)=>`Le cristal convertit ${e} % de la lumière en ${l} nm. La conversion augmente avec la puissance crête, c’est pourquoi elle fonctionne bien mieux avec des impulsions.`,bc:'Bande de conduction',bv:'Bande de valence',bandas:'Semi-conducteur : des bandes, pas des niveaux',tres:'Trois niveaux',casiTres:'Quasi-trois niveaux',cuatro:'Quatre niveaux',
 guia:'Guide pédagogique',fuentes:'Sources de ce laser',catalogo:'Catalogue complet',buscar:'Rechercher un laser',soloExplorar:'Pour explorer uniquement : ce laser se démonte, mais sa physique n’est pas simulée.',simular:'Simuler un laser semblable',simularEste:'Simuler ce laser',fEmision:'Émission',fBombeo:'Pompage',fDistingue:'Ce qui le distingue',volver:'Retour à l’atelier',fams:{solido:'État solide',fibra:'Fibre',diodo:'Semi-conducteurs',tubo:'Gaz',vapor:'Vapeur métallique',liquido:'Liquides, organiques et biologiques',quimico:'Chimiques',fel:'Électrons libres et rayons X',emergente:'Émergents',pariente:'Cousins du laser'},verif:{si:'Vérifié',parcial:'Partiellement vérifié',no:'Non vérifié'},supuesto:'hypothèse du modèle'},
medios:{ndyag:'Nd:YAG',ndyvo:'Nd:YVO₄',ndvid:'Nd:verre',rubi:'Rubis',ybyag:'Yb:YAG',tizaf:'Ti:saphir',ndylf:'Nd:YLF',prylf:'Pr:YLF',alexandrita:'Alexandrite',crlisaf:'Cr:LiSAF',eryag:'Er:YAG',tmyag:'Tm:YAG',hoyag:'Ho:YAG',crznse:'Cr:ZnSe',hene:'He-Ne',argon:'Ion argon',kripton:'Ion krypton',hecd:'He-Cd',co2:'CO₂',ybfibra:'Fibre d’ytterbium',erfibra:'Fibre d’erbium',rodamina:'Rhodamine 6G',dgan:'Diode InGaN (445 nm)',dalgainp:'Diode AlGaInP (650 nm)',dalgaas:'Diode AlGaAs (808 nm)',dingaas:'Diode InGaAs (976 nm)',dingaasp:'Diode InGaAsP (1550 nm)'},
familias:{solido:'État solide',tubo:'Gaz',fibra:'Fibre',colorante:'Colorant',diodo:'Diode'},
bombeos:{d808:'Diode de 808 nm',d940:'Diode de 940 nm',d976:'Diode de 976 nm',d980:'Diode de 980 nm',d444:'Diode bleue de 444 nm',d670:'Diode rouge de 670 nm',d785:'Diode de 785 nm',t1908:'Laser au thulium de 1908 nm',v532:'Laser vert de 532 nm',lamp:'Lampe flash',desc:'Décharge électrique',corr:'Courant électrique direct'},
espejos:{e441:'Pour 420–460 nm (bleu)',e515:'Pour 500–530 nm (vert)',e590:'Pour 550–650 nm',e633:'Pour 633 nm (rouge)',e647:'Pour 630–660 nm',e694:'Pour 694 nm (rubis)',e790:'Pour 700–900 nm',e1064:'Pour 1000–1100 nm',e1550:'Pour 1500–1600 nm',e2000:'Pour 1,9–2,15 µm',e2400:'Pour 2,1–2,8 µm',e2900:'Pour 2,8–3,1 µm',e10600:'Pour 9–11 µm (ZnSe)'},
ctl:{modo:'Mode de fonctionnement',shg:'Doubler la fréquence (cristal KTP)',ml:'Verrouillage de modes',T:'Température de la puce',Rb:'Facette arrière',flujo:'Faire circuler le colorant',Pdiodo:'Courant',ldiodo:'Longueur de la puce',spotdiodo:'Largeur du ruban',Rocdiodo:'Réflectivité de la facette avant',perddiodo:'Pertes internes',lfibra:'Longueur de la fibre',Rocfibra:'Réflectivité du réseau de sortie',lchorro:'Épaisseur du jet',ltubo:'Longueur du tube',medio:'Milieu actif',bomba:'Type de pompage',P:'Puissance de pompage',Pgas:'Courant de décharge',Plamp:'Puissance crête de la lampe',L:'Distance entre les miroirs',l:'Longueur du milieu',R1:'Courbure du miroir de fond',R2:'Courbure du coupleur',esp:'Revêtement des miroirs',Roc:'Réflectivité du coupleur',tilt:'Inclinaison du coupleur',perd:'Saleté et pertes internes',spot:'Rayon du point de pompage',qsw:'Mettre un Q-switch',termica:'Inclure la lentille thermique',hayMedio:'Milieu actif',hayBomba:'Pompage',hayHR:'Miroir de fond',hayOC:'Coupleur'},
plano:'Plan',
piezas:{
 hr:['Miroir de fond','Réfléchit presque toute la lumière et la renvoie vers le milieu. Avec un pompage par l’extrémité, il laisse passer la lumière de pompe.'],
 oc:['Coupleur de sortie','Miroir partiel : il renvoie presque toute la lumière et en laisse sortir une partie, qui est le faisceau utile. Tu peux le faire glisser pour modifier la cavité.'],
 medio:['Milieu actif','C’est ici que se produit l’émission stimulée. Ses atomes déterminent la longueur d’onde.'],
 soporte:['Support dissipateur','Cuivre qui maintient le cristal et en évacue la chaleur.'],
 tubo:['Tube à gaz','Contient de l’hélium et du néon à basse pression.'],
 elec:['Électrodes','Appliquent la haute tension qui entretient la décharge.'],
 bomba:['Source de pompage','Fournit l’énergie qui fait monter les atomes au niveau excité.'],
 lente:['Lentille de focalisation','Concentre la pompe en un point minuscule à l’intérieur du cristal.'],
 lamp:['Lampes flash','Éclairent le barreau par les côtés avec une lumière blanche intense.'],
 refl:['Réflecteur','Dirige la lumière des lampes vers le barreau.'],
 qsw:['Q-switch','Bloque la cavité pendant que l’énergie s’accumule, puis l’ouvre d’un coup : une impulsion courte en sort.'],
 med:['Puissancemètre','Mesure le faisceau en sortie.'],
 perilla:['Vis d’alignement','Inclinent le miroir de quelques milliradians.'],
 fibra:['Fibre dopée','Le cœur, de quelques micromètres, contient les ions actifs. La lumière est guidée, il n’y a donc pas de miroirs à aligner.'],
 fbg1:['Réseau de Bragg arrière','Traits gravés dans le cœur qui réfléchissent près de 100 % dans une bande étroite. Il joue le rôle de miroir de fond.'],
 fbg2:['Réseau de Bragg de sortie','Ne réfléchit qu’une partie de la lumière ; le reste sort sous forme de faisceau utile.'],
 carrete:['Bobine','Enroule plusieurs mètres de fibre dans un faible encombrement.'],
 empalme:['Épissure et combineur','Relie la diode de pompage à la gaine de la fibre.'],
 chip:['Puce semi-conductrice','La jonction p-n où électrons et trous se recombinent et émettent de la lumière. Elle mesure environ un millimètre.'],
 caras:['Facettes de la puce','Les extrémités clivées du cristal jouent le rôle de miroirs ; elles peuvent recevoir des revêtements.'],
 disip:['Dissipateur','Cuivre qui évacue la chaleur de la puce ; la température modifie le seuil et la couleur.'],
 colim:['Lentille de collimation','Le faisceau sort très ouvert de la petite facette de la puce ; la lentille le rend parallèle.'],
 chorro:['Jet de colorant','Une fine nappe de rhodamine dissoute qui s’écoule en continu entre les miroirs.'],
 bombacol:['Pompe de circulation','Fait circuler le colorant pour renouveler les molécules.'],
 brewster:['Fenêtres de Brewster','Fenêtres inclinées qui laissent passer sans perte une polarisation.'],
 chaqueta:['Refroidissement à eau','Évacue la chaleur de la décharge.'],
 caja:['Chambre de décharge','Boîtier contenant le gaz sous pression ; la décharge est transversale au faisceau et dure quelques nanosecondes.'],
 camara:['Chambre de réaction','Les gaz s’y mélangent et réagissent ; la réaction chimique laisse des molécules excitées.'],
 toberas:['Tuyères','Injectent les gaz à grande vitesse à travers la zone du faisceau.'],
 escape:['Échappement','Évacue les gaz usés ; le milieu actif se renouvelle en permanence.'],
 canon:['Accélérateur d’électrons','Produit un faisceau d’électrons à une vitesse proche de celle de la lumière.'],
 ondulador:['Onduleur','Aimants à pôles alternés qui font zigzaguer les électrons ; en se courbant, ils émettent une lumière qui est amplifiée.'],
 dump:['Absorbeur de faisceau','Arrête les électrons après l’onduleur.'],
 ktp:['Cristal doubleur (KTP)','Cristal non linéaire qui convertit deux photons en un seul, d’énergie double.'],
 sesam:['Miroir à absorbant saturable','Absorbe la lumière faible et réfléchit la lumière intense : il favorise les impulsions et met les modes en phase.'],
 chipmicro:['Microcavité','Structure de quelques micromètres qui confine la lumière : disque, anneau, cristal photonique ou l’échantillon lui-même.'],
 objetivo:['Objectif de microscope','Focalise la pompe et recueille l’émission d’une structure minuscule.']},
modos:{cw:'Continu',qsw:'Q-switch (impulsions de ns)',ml:'Verrouillage de modes (impulsions ultracourtes)'},
fix:{ml:'Revenir au fonctionnement continu',shg:'Retirer le doubleur',T:'Refroidir la puce',Rb:'Traiter la facette arrière',flujo:'Faire circuler le colorant',hayMedio:'Placer le milieu actif',hayBomba:'Connecter le pompage',hayHR:'Placer le miroir de fond',hayOC:'Placer le coupleur',bomba:'Utiliser un pompage que le milieu absorbe',esp:'Changer le revêtement des miroirs',tilt:'Aligner le coupleur',R2:'Changer la courbure du coupleur',R1:'Changer la courbure du miroir de fond',L:'Corriger la distance entre les miroirs',P:'Ajuster le pompage',Roc:'Corriger la réflectivité du coupleur',perd:'Nettoyer les surfaces',qsw:'Retirer le Q-switch',termica:'Rétablir la lentille thermique',l:'Corriger la longueur du milieu',spot:'Corriger le point de pompage'},
/* Pourquoi il n’y a pas d’effet laser. Renvoie {t:titre, p:explication, pièce} */
causa(s,c,n){const M=this.medios[s.medio],P=Fisica.MEDIOS[s.medio];
 if(!s.hayMedio)return{t:'Il n’y a pas de milieu actif',p:'Sans atomes à exciter, il n’y a pas d’émission stimulée. Les miroirs seuls ne produisent pas de lumière.',z:'medio'};
 if(!s.hayBomba)return{t:'Il n’y a pas de pompage',p:'Les atomes sont dans leur niveau bas. Sans énergie pour les faire monter, il n’y a pas d’inversion de population.',z:'bomba'};
 if(!s.hayHR||!s.hayOC)return{t:'La cavité est ouverte',p:'Il manque un miroir. La lumière traverse le milieu et s’en va, au lieu de revenir pour être amplifiée.',z:!s.hayHR?'hr':'oc'};
 if(c.diodo&&s.bomba!=='corr')return{t:'Une diode se pompe avec du courant',p:'Dans une diode laser, les électrons et les trous sont injectés par un courant électrique à travers la jonction p-n. Choisis le courant électrique direct.',z:'bomba'};
 if(c.diodo&&c.umbral!==null&&s.P<c.umbral)return{t:s.T>45?'La puce est trop chaude pour ce courant':'Le courant n’atteint pas le seuil',p:`À ${n(s.T)} °C, le courant de seuil est de ${n(c.Ith*1000)} mA et tu appliques ${n(s.P*1000)} mA.${s.T>45?' En chauffant, les porteurs s’échappent des puits quantiques et le gain diminue.':''}`,z:s.T>45?'disip':'bomba'};
 if(c.diodo&&c.umbral===null)return{t:'Même le courant maximal n’atteint pas le seuil',p:`Le seuil serait de ${n(c.Ith*1000)} mA. ${s.T>45?'La puce est très chaude : refroidis-la.':'Il y a trop de pertes : traite les facettes ou réduis les pertes internes.'}`,z:'chip'};
 if(c.triplete)return{t:'Le colorant est piégé dans l’état triplet',p:'Sans circulation, les molécules qui passent à l’état triplet y restent des microsecondes et absorbent justement la lumière du laser. C’est pourquoi les lasers à colorant continus utilisent un jet qui renouvelle le liquide.',z:'chorro'};
 if(!c.absorbe)return{t:'Le milieu n’absorbe pas ce pompage',p:s.bomba==='desc'||s.bomba==='corr'?`Le ${M} ne conduit pas l’électricité de cette façon : il a besoin d’un pompage par la lumière.`:P.gas?`Le ${M} est un gaz : il se pompe par une décharge électrique qui excite ses atomes par collisions, pas avec de la lumière.`:`L’énergie de ces photons ne correspond pas à une bande d’absorption du ${M} utile pour ce laser. La lumière le traverse sans l’exciter.`,z:'bomba'};
 if(!c.ok)return{t:'Les miroirs ne sont pas de la bonne couleur',p:`Le ${M} émet à ${c.lam} nm et ces miroirs ne réfléchissent pas cette longueur d’onde. Ils se comportent comme du verre ordinaire et la lumière s’échappe.`,z:'oc'};
 if(!c.estable&&c.pd.dif>.3*c.delta&&c.termico&&isFinite(c.fT)&&s.termica!==false&&Fisica.calc({...s,termica:false}).estable)return{t:'La chaleur a transformé le cristal en lentille',p:`Le pompage chauffe le centre du cristal plus que le bord, et l’indice de réfraction varie avec la température. Le cristal se comporte comme une lentille de ${n(c.fT)} mm de distance focale, et avec elle la cavité cesse d’être stable (g₁g₂ = ${n(c.G)}). Réduis le pompage, raccourcis la cavité ou utilise un miroir de courbure différente.`,z:'medio'};
 if(!c.estable&&c.pd.dif>.3*c.delta)return{t:'La cavité est instable',p:`Le produit g₁g₂ vaut ${n(c.G)} et doit rester entre 0 et 1. À chaque aller-retour, le rayon s’écarte davantage, jusqu’à sortir de la cavité. Avec beaucoup de gain, un laser peut vaincre cette perte ; celui-ci n’en a pas assez.`,z:'oc'};
 if(c.tras<.6)return{t:'Le miroir est désaligné',p:`L’axe du faisceau s’est décalé de ${n(c.dx)} µm et ne passe presque plus par la zone pompée : il n’exploite que ${n(c.tras*100)} % du gain.`,z:'oc'};
 if(c.gan<0)return{t:'Le milieu absorbe sa propre lumière',p:`Seulement ${n(c.f2*100)} % des atomes sont excités. Dans ce milieu, le niveau bas du laser est peuplé, donc la lumière laser est plus absorbée qu’amplifiée.${s.medio==='rubi'?' Comme c’est un laser à trois niveaux, le rubis exige d’exciter plus de la moitié des atomes.':''}`,z:'medio'};
 const d=[['util','Le coupleur laisse échapper trop de lumière',`Avec ${n(s.Roc)} % de réflectivité, il sort à chaque aller-retour plus de lumière que le milieu n’en restitue.`,'oc'],['int','Il y a trop de pertes internes','La poussière, les rayures ou un mauvais polissage diffusent la lumière à chaque aller-retour.','medio'],['dif','Le faisceau ne tient plus dans la cavité','Le faisceau est si large que les bords le tronquent.','oc'],['qsw','Le Q-switch ajoute trop de pertes','La cellule retire un peu de lumière à chaque aller-retour, et ce laser a très peu de gain.','qsw']].sort((a,b)=>c.pd[b[0]]-c.pd[a[0]])[0];
 if(P.gas&&c.umbral!==null&&s.P>c.umbral)return{t:'Le courant est trop élevé',p:'Au-delà de l’optimum, les électrons de la décharge vident aussi le niveau excité du néon. Plus de courant donne moins de gain.',z:'elec'};
 if(c.umbral!==null&&s.P<c.umbral)return{t:'Le pompage n’atteint pas le seuil',p:`Le milieu amplifie, mais moins que ce qui est perdu à chaque aller-retour. Pour égaler les pertes, il faut ${this.pot(c.umbral,s,n)}.`,z:'bomba'};
 return{t:d[1],p:d[2]+' Même le pompage maximal ne parvient pas à le compenser.',z:d[3]};},
pot(P,s,n){const m=Fisica.MEDIOS[s.medio];return s.bomba==='corr'?(P<1?n(P*1000)+' mA':n(P)+' A'):s.bomba==='desc'?n(P)+' '+(m.unidadI||'mA'):s.bomba==='lamp'?n(P/1000)+' kW':n(P)+' W';},
/* Ce qu’a fait physiquement chaque changement */
efecto(k,a,b,ca,cb,n){const sube=b[k]>a[k];switch(k){
 case'medio':return`Autres atomes, autres niveaux : l’émission se fait maintenant à ${cb.lam} nm. Le gain, la durée pendant laquelle l’atome reste excité et le pompage absorbé changent aussi.`;
 case'bomba':return cb.absorbe?`Cette source correspond bien à l’absorption du milieu.`:'La nouvelle source ne correspond pas à ce que le milieu peut absorber.';
 case'P':if(cb.termico&&isFinite(cb.fT)&&ca.estable&&!cb.estable)return'Plus de pompage chauffe davantage le cristal : sa lentille thermique est devenue si forte que la cavité est devenue instable.';return cb.gan>=ca.gan?'Plus d’atomes atteignent le niveau excité et le gain augmente.'+(cb.lasea?' Au-dessus du seuil, l’énergie supplémentaire sort sous forme de faisceau.':''):sube?'Au-delà de l’optimum, plus de courant vide le niveau excité et le gain diminue.':'Moins d’atomes excités : le gain diminue.';
 case'L':return`La géométrie a changé : g₁g₂ est passé de ${n(ca.G)} à ${n(cb.G)}, et les modes longitudinaux sont maintenant espacés de ${n(cb.dnu/1e6)} MHz. ${cb.estable?'La cavité est stable.':'La cavité est sortie de la zone stable.'}`;
 case'l':return sube?'Il y a plus de milieu : il absorbe plus de pompe et amplifie sur une plus grande longueur. Si le milieu réabsorbe sa lumière, cette perte augmente aussi.':'Il y a moins de milieu : il absorbe moins de pompe et amplifie sur une plus courte longueur.';
 case'R1':case'R2':return`La courbure focalise autrement : g₁g₂ est passé de ${n(ca.G)} à ${n(cb.G)} et le rayon du faisceau dans le milieu est maintenant de ${n(cb.w)} µm.`;
 case'esp':return cb.ok?'Ces miroirs réfléchissent bien la lumière du milieu.':'Ces miroirs ne réfléchissent pas la longueur d’onde du milieu.';
 case'Roc':return sube?'Plus de lumière revient dans le milieu : le seuil baisse, mais une fraction plus faible sort à chaque aller-retour.':'Il sort plus de lumière à chaque aller-retour : '+(cb.lasea?'le faisceau peut grandir, mais le seuil monte.':'le seuil monte et n’est plus atteint.');
 case'tilt':return sube?'En s’inclinant, le miroir décale l’axe du faisceau et l’écarte de la zone pompée.':'L’axe du faisceau revient vers la zone pompée.';
 case'perd':return sube?'Plus de lumière est perdue à chaque aller-retour : le seuil monte et la puissance baisse.':'Moins de lumière est perdue à chaque aller-retour.';
 case'spot':return sube?'Le pompage se répartit sur une plus grande surface : il y a moins de gain par watt.':'Le pompage se concentre : il y a plus de gain par watt.';
 case'termica':return b.termica?`La chaleur du pompage agit de nouveau comme une lentille de ${n(cb.fT)} mm.`:'L’échauffement du cristal est ignoré : la cavité se comporte comme si elle était froide.';
 case'T':return b.T>a.T?`En chauffant, plus de porteurs s’échappent et se recombinent sans donner de lumière : le courant de seuil est monté à ${n(cb.Ith*1000)} mA. La longueur d’onde s’est décalée à ${cb.lam} nm.`:`En se refroidissant, le courant de seuil baisse (${n(cb.Ith*1000)} mA) et la longueur d’onde se décale à ${cb.lam} nm.`;
 case'Rb':return b.Rb>a.Rb?'La facette arrière réfléchit maintenant presque tout : presque toute la lumière sort par l’avant et le seuil baisse.':'La facette arrière est devenue une simple coupe du cristal (32 %) : de la lumière est perdue à l’arrière et le seuil monte.';
 case'flujo':return b.flujo?'Le jet renouvelle les molécules avant qu’elles ne s’accumulent dans leur état triplet.':'Sans flux, les molécules s’accumulent dans l’état triplet, qui absorbe la lumière laser et dure des microsecondes.';
 case'ml':return b.ml?'Un absorbant saturable ne laisse passer que les pics les plus intenses, et les modes de la cavité se mettent en phase.':'Le laser fonctionne de nouveau en continu.';
 case'shg':return b.shg?(cb.shg?`Le cristal non linéaire génère de la lumière à fréquence double, à ${cb.shg.lam} nm.`:'Le cristal est en place, mais sans émission il n’y a rien à doubler.'):'Sans cristal, seule la longueur d’onde fondamentale sort.';
 case'qsw':return b.qsw?(cb.q?'Le laser stocke de l’énergie et la libère en impulsions. L’énergie moyenne est similaire ou plus faible, mais la puissance crête est énorme.':'La cellule ajoute une perte. Ici, elle ne produit pas d’impulsion géante.'):'Le laser émet de nouveau sans retenir d’énergie.';
 default:return b[k]?'La pièce est revenue à sa place.':'Tu as retiré une pièce essentielle.';}},
retos:[
 {t:'Coupleur plus courbe',q:'La cavité du Nd:YAG mesure 120 mm. Si tu remplaces le coupleur par un autre de 100 mm de courbure, le laser émettra-t-il encore ?',m:'ndyag',c:{R2:100},k:'R2'},
 {t:'Pompage au maximum',q:'Tu fais passer le pompage du Nd:YAG de 8 à 20 W. Sortira-t-il plus de lumière ?',m:'ndyag',c:{P:20},k:'P'},
 {t:'Miroirs d’He-Ne',q:'Tu mets sur le Nd:YAG les miroirs d’un He-Ne. Y aura-t-il effet laser ?',m:'ndyag',c:{esp:'e633'},k:'esp'},
 {t:'Plus de courant dans l’He-Ne',q:'Tu fais passer le courant de l’He-Ne de 6,5 à 13 mA. Le laser émettra-t-il encore ?',m:'hene',c:{P:13},k:'P'},
 {t:'Coupleur à 90 %',q:'Un coupleur à 90 % convient bien au Nd:YVO₄. Fonctionnera-t-il dans l’He-Ne ?',m:'hene',c:{Roc:90},k:'Roc'},
 {t:'Demi-puissance pour le rubis',q:'Tu baisses la lampe du rubis de moitié, à 10 kW. Le laser émettra-t-il encore ?',m:'rubi',c:{P:10000},k:'P'},
 {t:'Diode chaude',q:'La diode de 1550 nm fonctionne à 40 mA et 25 °C. Si la puce chauffe jusqu’à 140 °C, émettra-t-elle encore ?',m:'dingaasp',c:{T:140},k:'T'},
 {t:'Colorant immobile',q:'Tu arrêtes la pompe qui fait circuler la rhodamine. Le laser émettra-t-il encore ?',m:'rodamina',c:{flujo:false},k:'flujo'},
 {t:'Fibre clivée',q:'Dans la fibre d’ytterbium, tu remplaces le réseau de sortie à 25 % par un clivage droit qui réfléchit 4 %. Le laser émettra-t-il encore ?',m:'ybfibra',c:{Roc:4},k:'Roc'},
 {t:'Coupleur à 70 %',q:'Dans le Nd:YAG, tu abaisses la réflectivité du coupleur de 95 à 70 %. Le laser émettra-t-il encore ?',m:'ndyag',c:{Roc:70},k:'Roc'}]
};
