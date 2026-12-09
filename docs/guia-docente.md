# Guía docente: Taller de láseres

Material para profesores de Ingeniería Fotónica que usan el simulador con grupos de 5 a 15 estudiantes.
Propone dos sesiones de 90 minutos, seis actividades con el ciclo predicción, observación y explicación, uso de las fichas a dos niveles, evaluación y las limitaciones del modelo que conviene aclarar.
Las actividades parten de preguntas, no de un temario, y se pueden usar sueltas.

## El simulador en breve

Tiene dos modos, que se cambian arriba a la izquierda.

**Armar desde cero.** El estudiante elige un kit y coloca piezas desde la bandeja. Los kits disponibles son Nd:YAG con bombeo por diodo, He-Ne y diodo de 808 nm. Los kits de rubí, fibra de iterbio, CO₂, colorante y Ti:zafiro están anunciados como próximos; no los incluyas en el plan hasta que aparezcan en el selector.

- Cada ranura marca si su pieza es *necesaria* u *opcional*. Mientras falten piezas, el simulador lista cuáles faltan.
- Algunas ranuras ofrecen variantes, y varias son trampas deliberadas: diodo de 940 nm o cristal de Yb:YAG en el kit de Nd:YAG, espejos para 633 nm o 1064 nm cambiados entre sí, acoplador de 40 % o de 90 %, corriente de 0.2 A o fuente de 14 mA.
- Al completar las piezas necesarias hay un destello y el aviso «¡Lo encendiste!». Ahí se puede cambiar cualquier variante para ver qué ocurre, y el botón *Llevar este láser al taller completo* abre el mismo láser en el otro modo.
- El botón ⓘ de cada ranura, y cualquier pieza tocada en el 3D, abren la ficha de esa pieza.

**Láseres armados.** Es el taller completo.

- Controles de medio, bombeo, cavidad, espejos y pérdidas, además de *Desarmar* con su control *Cuánto desarmar* y la vista desarmada.
- La explicación de por qué el láser deja o no de lasear, con la pieza responsable resaltada y la lista de cambios que lo vuelven a encender.
- La barra *Cada vuelta dentro de la cavidad*, la tabla *Antes / Ahora* y las curvas de salida, estabilidad y niveles de energía.
- Los retos de *Predice qué pasará*.
- El *Catálogo completo* de 126 láseres. Solo algunos se simulan; el resto se desarma, pero su física no se calcula.
- *Fuentes de este láser* con los parámetros citados y los que son supuestos del modelo.

## Objetivos de aprendizaje

Al terminar, el estudiante podrá:

1. Nombrar las piezas de un láser y explicar la función de cada una (medio activo, bombeo, espejo total, acoplador de salida).
2. Explicar por qué un láser necesita inversión de población y por qué un medio de tres niveles exige más bombeo que uno de cuatro.
3. Predecir si un láser emitirá a partir del balance entre la ganancia y las pérdidas por vuelta.
4. Usar el criterio de estabilidad 0 < g₁g₂ < 1 para decidir si una cavidad confina el haz.
5. Relacionar el ancho de banda del medio con la duración mínima de los pulsos.
6. Explicar que el bombeo debe coincidir con una banda de absorción y que los espejos deben reflejar la longitud de onda de emisión.

## Antes de la clase

- Abre el enlace del simulador o el `index.html` del ZIP en las computadoras del aula. No necesita instalación. Las ecuaciones de las fichas usan KaTeX local, así que se ven sin internet.
- Aplica el pretest (al final) sin dar retroalimentación.
- Forma parejas o equipos de tres. Con 5 a 15 estudiantes, una computadora por equipo basta.
- Pide a cada equipo una hoja de predicciones con tres columnas: *predigo*, *observo*, *explico*.

## Secuencia sugerida: dos sesiones de 90 minutos

### Sesión 1. Armar y entender por qué falla (90 min)

| Min | Qué se hace |
|---|---|
| 0-10 | Pretest. Presentación breve: ¿qué necesita un láser? (medio, bombeo, cavidad). Sin ecuaciones. |
| 10-30 | **Armar desde cero, kit Nd:YAG.** Cada equipo arma el láser sin ayuda. Antes de encender, anotan qué variante eligieron en cada ranura y por qué. Quien encienda con una trampa puesta lo descubre en el siguiente paso. |
| 30-60 | **Actividades A y B** (más abajo), ya con el kit Nd:YAG. |
| 60-80 | **Kit He-Ne**, actividad C. |
| 80-90 | Cierre: cada equipo escribe una regla general que haya aprendido («para que lasee, ...»). Se leen en voz alta. |

### Sesión 2. Taller completo y modelo (90 min)

| Min | Qué se hace |
|---|---|
| 0-10 | Repaso con las reglas de la sesión 1. Cada equipo lleva su Nd:YAG al taller con *Llevar este láser al taller completo*. |
| 10-30 | Barra *Cada vuelta dentro de la cavidad*, tabla *Antes / Ahora* y explicación de la falla. Se repite la actividad A y se identifica cada pérdida. |
| 30-50 | **Kit diodo de 808 nm**, actividad D, y después el taller con el control de temperatura. |
| 50-75 | **Actividades E y F** en el taller (lente térmica, estabilidad, pulsos). |
| 75-90 | Postest, encuesta de usabilidad y comentario sobre las limitaciones del modelo. |

Si solo hay una sesión, haz 10 min de pretest, A, C y D, y deja E y F como tarea con las fichas.

## Actividades

Todas siguen el mismo ciclo. Primero el equipo **predice y justifica por escrito**, luego **observa** en el simulador y al final **explica** la diferencia entre lo que esperaba y lo que vio. Quien acierta por una razón equivocada cuenta como quien no acertó. Pide siempre el porqué.

Los valores numéricos citados salen del modelo con sus parámetros de referencia. Compruébalos en tu versión antes de la clase, porque pueden cambiar si se ajustan los datos de `datos/medios.js`.

### A. ¿Por qué falla el diodo de 940 nm con el Nd:YAG?

**Objetivo.** Entender que el bombeo debe coincidir con una banda de absorción del medio.

**Pasos.**
1. Kit *Nd:YAG con bombeo por diodo*. Ponen todas las piezas necesarias con el diodo de 940 nm y el resto correcto (espejo para 1064 nm, cristal de Nd:YAG, acoplador de 95 %), y encienden.
2. Leen el motivo que da el simulador y miran la pieza que resalta.
3. Cambian a la variante de 808 nm y vuelven a encender.
4. Opcional: en el taller, abren *Fuentes de este láser* y buscan la banda de absorción usada.

**Preguntas.**
- Antes de encender: ¿qué esperas? ¿Qué parte del láser crees que falla?
- ¿Los espejos, el cristal y la cavidad están bien? ¿Entonces qué falla?
- ¿A dónde va la luz del diodo de 940 nm?
- ¿Cuál es el color del Nd:YAG y qué relación tiene con su absorción?

**Respuestas esperadas.** No lasea, y el motivo es que el medio no absorbe esa longitud de onda de forma útil: la luz lo atraviesa sin excitar los iones de Nd³⁺. El Nd:YAG tiene una banda de absorción fuerte cerca de 808 nm. Sin absorción no hay inversión, y la cavidad no importa. Con 808 nm el umbral de bombeo del modelo es de unos 0.3 W frente a los 8 W de referencia. El Yb:YAG con 808 nm falla por una razón parecida (no absorbe ese bombeo y la ganancia queda negativa).

**Errores conceptuales comunes.**
- «Más potencia lo arregla». Con una longitud de onda que no se absorbe, ninguna potencia ayuda.
- «El 940 nm es infrarrojo, igual que el 808 nm, así que sirve». Ambos son infrarrojos, pero el medio responde a longitudes de onda concretas.
- Pensar que falla porque el haz de bombeo es débil o está desalineado.

### B. Espejos para otra longitud de onda

**Objetivo.** Entender que los recubrimientos de los espejos son selectivos en longitud de onda.

**Pasos.**
1. Kit Nd:YAG. Ponen el espejo total para 633 nm (el He-Ne) en lugar del de 1064 nm y encienden.
2. Leen la explicación («Los espejos son de otro color») y miran la barra de pérdidas por vuelta.
3. Cambian al espejo correcto y comparan.
4. Repiten en el taller con *Antes / Ahora* y leen cuánto cambió la pérdida por vuelta.

**Preguntas.**
- ¿Cuánta ganancia tiene el cristal y cuánta pérdida agregan los espejos incorrectos?
- ¿Por qué un espejo bueno para el He-Ne no sirve para el Nd:YAG?
- ¿Qué pasa con la luz de 1064 nm en un espejo que solo refleja 633 nm?

**Respuestas esperadas.** No lasea. La ganancia por vuelta es de unos 2.1 nepers y los espejos incorrectos suman una pérdida de unos 6.4 nepers, tres veces mayor. Los espejos dieléctricos están hechos de capas cuyo espesor es de un cuarto de la longitud de onda de diseño; fuera de esa banda se comportan como vidrio. La luz de 1064 nm sale de la cavidad en el primer paso.

**Variante: acoplador de 40 %.** En el kit de Nd:YAG pide predecir qué hace el acoplador de 40 % en lugar del de 95 %. Sí lasea, pero el umbral sube de unos 0.3 W a unos 3.6 W y la salida baja (unos 2.5 W frente a 3.5 W). Un acoplador demasiado abierto desperdicia ganancia; no apaga este láser, lo hace menos eficiente. Contrasta con el He-Ne, donde el mismo exceso sí lo apaga.

**Errores conceptuales comunes.**
- Creer que un espejo refleja igual todas las longitudes de onda.
- Creer que el color del láser lo fija el espejo. Lo fijan los niveles del medio activo; el espejo solo selecciona qué se realimenta.

### C. ¿Por qué el He-Ne necesita espejos de 99 %?

**Objetivo.** Relacionar la ganancia por vuelta con la reflectividad que se puede tolerar.

**Pasos.**
1. Kit *Helio-neón*. Colocan el acoplador de 90 % y encienden con la fuente de 6.5 mA. Anotan el resultado.
2. Cambian al acoplador de 99 % y encienden.
3. Prueban las dos fuentes (6.5 mA y 14 mA) con el acoplador de 99 %.
4. En el taller, contrastan la ganancia del He-Ne con la del Nd:YAG en el *Antes / Ahora*.

**Preguntas.**
- Con 90 %, ¿cuánta luz sale por el acoplador en cada vuelta y cuánta repone el medio?
- ¿Por qué un Nd:YVO₄ tolera un acoplador de 90 % y el He-Ne no?
- ¿Por qué la fuente de 14 mA da menos potencia que la de 6.5 mA?

**Respuestas esperadas.** Con 90 % no lasea. La ganancia por vuelta del He-Ne es de unos 0.09 nepers y un acoplador de 90 % lleva la pérdida a unos 0.12: la pérdida supera la ganancia. Con 99 % la pérdida baja a unos 0.02 y sobra ganancia. Un medio de estado sólido tiene ganancias por vuelta mucho mayores, así que tolera acopladores con transmisión alta. La fuente de 14 mA lasea con menos potencia que la de 6.5 mA: el modelo tiene un óptimo de corriente, y pasado el óptimo los electrones de la descarga vacían el nivel excitado del neón. Más corriente no siempre es más ganancia.

**Errores conceptuales comunes.**
- «Para sacar más luz hay que abrir más el acoplador». Existe una transmisión óptima, y con ganancia pequeña esa transmisión es pequeña.
- «Más corriente, más potencia» en cualquier medio.
- Confundir ganancia por unidad de longitud con ganancia por vuelta: el tubo de He-Ne es largo pero su ganancia es baja.

### D. Enciende el diodo sin recubrimientos

**Objetivo.** Descubrir que la cavidad de un diodo es el propio cristal, y distinguir umbral de potencia de salida.

**Pasos.**
1. Kit *Diodo láser de 808 nm*. Ponen el chip, la fuente de 1.2 A y nada más (la cara trasera y el recubrimiento frontal son opcionales). Antes de encender, predicen si lasea. Encienden.
2. Miran el umbral y la salida. Después ponen el recubrimiento trasero de 95 % y el frontal de 10 %, y comparan.
3. Cambian a la fuente de 0.2 A y encienden.
4. En el taller, suben la temperatura del chip y observan el umbral y la longitud de onda.

**Preguntas.**
- Sin espejos, ¿de dónde viene la realimentación?
- ¿Cambió el umbral con los recubrimientos? ¿Y la potencia de salida? ¿Por qué no cambiaron en la misma proporción?
- ¿Por qué falla la fuente de 0.2 A?
- ¿Qué pasa con la longitud de onda al calentar el chip?

**Respuestas esperadas.** Lasea sin recubrimientos: las caras cortadas del semiconductor reflejan cerca del 32 % por el contraste de índice (n ≈ 3.6), y eso basta porque la ganancia es enorme. El umbral casi no cambia (unos 0.25 A en ambos casos), porque la pérdida total por vuelta es parecida: el recubrimiento trasero de 95 % ahorra una cara, pero el frontal de 10 % pierde más que el 32 %. Lo que mejora es cuánta luz sale por el frente: el modelo da unos 0.5 W sin recubrimientos y unos 0.96 W con ellos, porque casi toda la luz sale por una sola cara. Con 0.2 A queda por debajo del umbral, de unos 0.25 A, y no lasea. Al calentar, el umbral sube (de unos 0.25 A a 25 °C a unos 0.34 A a 60 °C) y la longitud de onda se corre hacia el rojo, unos 0.3 nm por kelvin.

**Errores conceptuales comunes.**
- «Sin espejos no hay láser».
- «Los recubrimientos bajan el umbral». Aquí cambian sobre todo la fracción de luz que sale por la cara útil.
- Confundir corriente de umbral con potencia de salida.
- Pensar que un diodo es un LED potente: el umbral marca el paso de emisión espontánea a estimulada.

### E. Más bombeo apaga el láser (taller)

**Objetivo.** Ver que el calor del bombeo crea una lente térmica y puede volver inestable la cavidad.

**Pasos.**
1. En *Láseres armados*, Nd:YAG de referencia. Antes de hacer nada, cada equipo predice qué pasa si el bombeo sube de 8 W a 20 W. Usan el reto *Bombeo al máximo*.
2. Observan la tabla *Antes / Ahora* (lente térmica, g₁g₂) y la figura de estabilidad.
3. Apagan *Incluir lente térmica* y repiten.
4. Buscan en la lista de cambios qué corrección lo vuelve a encender (bajar el bombeo, acortar la cavidad, cambiar la curvatura del acoplador).

**Preguntas.**
- ¿Hay más ganancia con 20 W? ¿Entonces por qué se apaga?
- ¿Qué distancia focal tiene la lente térmica? ¿Dónde cae el punto en la figura de estabilidad?
- ¿Por qué cambiar el acoplador de 120 mm a 100 mm de curvatura (reto *Acoplador más curvo*) también deja de lasear?

**Respuestas esperadas.** La ganancia sí crece, pero el calor deposita energía en el centro del cristal, el índice cambia con la temperatura y el cristal actúa como una lente de focal corta. Con ella g₁g₂ sale del intervalo (0, 1), la cavidad es inestable y las pérdidas por difracción superan a la ganancia. Sin lente térmica el mismo bombeo sigue laseando, lo que prueba que la causa es el calor. El criterio de estabilidad se satisface solo en una región de longitudes y curvaturas.

**Errores conceptuales comunes.**
- «Más bombeo siempre da más potencia».
- Atribuirlo a que el cristal «se funde».
- Creer que la estabilidad depende solo de la distancia entre espejos y no de la lente interna.

### F. Pulsos: ancho de banda y amarre de modos (taller)

**Objetivo.** Relacionar el ancho de banda del medio con la duración mínima del pulso.

**Pasos.**
1. Medio Ti:zafiro, activan *Amarre de modos* y anotan la duración del pulso.
2. Repiten con Nd:YAG y con He-Ne, y anotan cuántos modos caben (el simulador lo indica).
3. Opcional: activan el duplicador de frecuencia con y sin Q-switch en el Nd:YAG.

**Preguntas.**
- ¿Cuántos modos longitudinales caben en el ancho de banda de cada medio?
- ¿Por qué el He-Ne, con apenas unos cuatro modos, da pulsos mucho más largos?
- ¿Por qué la duplicación mejora tanto con pulsos?

**Respuestas esperadas.** El pulso limitado por transformada cumple Δν·τ ≈ 0.44, así que un medio de banda ancha (Ti:zafiro) da femtosegundos y uno de banda estrecha (Nd:YAG) da picosegundos. En el modelo, el Ti:zafiro tiene decenas de miles de modos y pulsos de unos 4 fs; el Nd:YAG, unos 140 modos y unos 2.8 ps; el He-Ne, unos 4 modos y unos 0.3 ns, en el límite de lo que cuenta como amarre. Con menos de tres modos el simulador avisa que no se forman pulsos. La conversión crece con la potencia pico, por eso mejora tanto con pulsos y con Q-switch.

**Errores conceptuales comunes.**
- Pensar que la duración del pulso depende de la potencia de bombeo.
- Confundir Q-switch (pulsos de nanosegundos con energía almacenada) con amarre de modos (pulsos de picosegundos o menos, a la frecuencia c/2L).
- Creer que cualquier medio sirve para amarrar modos.

### G. Desarmar y catálogo (opcional, 10 a 15 min)

Con *Desarmar* y *Cuánto desarmar*, cada estudiante identifica las piezas de un láser de estado sólido, uno de gas, uno de fibra y un diodo, y escribe la función de cada una antes de leer la etiqueta. Pregunta: ¿qué pieza cumple el papel de los espejos en la fibra y en el diodo? Después elige un láser del *Catálogo completo* que no se simule y lo compara con el más parecido que sí se simula (botón *Simular uno parecido*).

## Uso de las fichas a dos niveles

Cada pieza tiene una ficha con dos pestañas. Se abre tocando la pieza en el 3D y *Ver ficha completa*, o con el botón ⓘ de la bandeja.

**Divulgación.** Texto breve, con analogías y sin ecuaciones. Úsala:
- para introducir una pieza antes de que los estudiantes la coloquen;
- para que el estudiante explique la pieza con sus palabras (un minuto por pareja);
- como lectura previa para quien llega sin base.

**Estudiante.** Ecuaciones en LaTeX (umbral, estabilidad, lente térmica, ecuaciones de tasa, según la pieza), valores típicos, un «Error común» y referencias. Úsala:
- como tarea posterior a una actividad: «Lee la ficha del acoplador y calcula la transmisión óptima para tu caso»;
- para conectar lo que se observó con la ecuación que lo explica (por ejemplo, la ficha de espejo total para δ y para g);
- como fuente para preguntas de examen.

Sugerencia: antes de la actividad, pide la pestaña *Divulgación* de una pieza; después de la actividad, la pestaña *Estudiante* de la pieza que causó la falla. Las referencias de la ficha incluyen enlaces; revisa que los lean quienes tengan acceso a internet, porque el simulador por sí mismo no los necesita.

Algunas fichas aún pueden mostrar «Ficha en preparación». Si te topas con una, usa la etiqueta de la pieza.

## Evaluación

### Productos que se pueden evaluar

1. Hoja de predicciones (predigo, observo, explico) de las actividades.
2. Pretest y postest, con la ganancia normalizada del grupo.
3. Tarea individual con la pestaña *Estudiante* de una pieza: resumen de media página y un cálculo.
4. Mini-reto de cierre: «Con el kit que elijas, deja el láser en un estado que no lasee por una sola causa y explícala; intercambia con otro equipo, que debe encenderlo».

### Rúbrica breve (4 niveles por criterio)

| Criterio | Inicial (1) | En desarrollo (2) | Logrado (3) | Destacado (4) |
|---|---|---|---|---|
| Predicción justificada | Sin predicción o sin razón | Predice sin razón física | Predice con razón física parcial | Predice con balance ganancia-pérdida o con la condición correcta |
| Explicación de la causa | Describe sin explicar | Nombra la pieza | Nombra la pieza y el mecanismo | Además cuantifica con datos del simulador |
| Uso del modelo | Cambia controles al azar | Cambia una cosa a la vez a veces | Cambia una variable por vez y compara con *Antes / Ahora* | Diseña un experimento para comprobar su hipótesis |
| Uso de las fichas | No las consulta | Las lee sin conectarlas | Conecta la ecuación con lo observado | Además detecta el límite del modelo |

Sugerencia de ponderación: 40 % hojas de predicción, 30 % tarea con la ficha, 30 % mini-reto o postest.

### Pretest, postest y usabilidad

Aplica el mismo cuestionario antes y después, sin retroalimentación en el pretest. La encuesta SUS se aplica al final. Ambos instrumentos están más abajo.

## Limitaciones del modelo que conviene aclarar

Léelas con el grupo antes del postest. Detalles en `docs/modelo.md`.

- **Régimen estacionario.** El cálculo es de estado estacionario. No hay dinámica temporal: no se ven el encendido, las oscilaciones de relajación ni el ruido. Los pulsos se calculan con fórmulas analíticas (Degnan para Q-switch, Δν·τ = 0.44 para amarre de modos), no con una simulación en el tiempo.
- **Ecuaciones de tasa simplificadas.** Se usa un sistema de cuatro, tres o casi tres niveles, con saturación homogénea. No incluyen quemado espacial de huecos, saturación espectral, relajación cruzada del Tm ni el cuello de botella del Er:YAG. En fibra no se incluye la emisión espontánea amplificada, y la inversión del iterbio a 976 nm se limita a 50 %.
- **Cavidad.** El modo TEM₀₀ se calcula con matrices ABCD y la lente térmica es una lente delgada en el centro del cristal. No hay modos de orden superior ni efectos de polarización.
- **Diodo.** El modelo no incluye la caída de la pendiente con la temperatura ni la saturación térmica a corriente alta. Es un diodo idealizado, con ganancia modal logarítmica.
- **Q-switch.** Se calcula el límite de repetición lenta, no la frecuencia de repetición.
- **Duplicación de frecuencia.** Usa una potencia de saturación de 1 kW, que es un supuesto del modelo.
- **Valores supuestos.** Varios parámetros no tienen una fuente única y están marcados como «supuesto del modelo»; cada láser indica en *Fuentes de este láser* cuáles están verificados, parcialmente o sin verificar. No uses las cifras como datos de diseño.
- **Escala.** Las distancias y el grosor del haz no están a escala, y el 3D es esquemático.
- **Catálogo.** De los 126 láseres solo algunos se simulan. Los demás se desarman con fines de exploración.
- **Kits.** Hay pocos kits en el modo *Armar desde cero*, y las variantes trampa son una selección didáctica, no un catálogo de errores reales.
- **Alcance.** Es un instrumento para razonar y predecir cualitativamente, con números de orden de magnitud. No sustituye una práctica de laboratorio ni un curso de ecuaciones de tasa.

Una frase útil para el grupo: «El simulador acierta en qué falla y por qué; no en los tres decimales».

---

# Pretest y postest

Diez preguntas de opción múltiple. Úsalas igual antes y después; la clave está al final.

1. ¿Qué pieza deja salir el haz útil de un láser?
   a) El espejo total b) El acoplador de salida c) El medio activo d) La fuente de bombeo
2. Un láser empieza a emitir cuando:
   a) Hay bombeo b) La ganancia por vuelta supera las pérdidas por vuelta c) Los espejos son paralelos d) El medio se calienta
3. La inversión de población significa que:
   a) Hay más átomos en el nivel superior del láser que en el inferior b) Todos los átomos están excitados c) La luz viaja hacia atrás d) El medio absorbe más de lo que emite
4. ¿Por qué el rubí necesita más bombeo que el Nd:YAG?
   a) Porque es rojo b) Porque su nivel inferior es el fundamental (tres niveles) c) Porque es más largo d) Porque usa lámpara
5. Si se ponen espejos que no reflejan la longitud de onda del medio:
   a) Sale más luz b) Cambia el color del láser c) No lasea d) Lasea con menos umbral
6. Una cavidad con g₁g₂ = 1.4 es:
   a) Estable b) Inestable c) Confocal d) Igual que una plano-plana
7. Al subir mucho el bombeo de un Nd:YAG de alta potencia puede dejar de emitir porque:
   a) Se acaba el neodimio b) La lente térmica vuelve inestable la cavidad c) Los espejos se ensucian d) Baja la ganancia
8. ¿Qué limita la duración mínima de un pulso con amarre de modos?
   a) La longitud de la cavidad b) El ancho de banda de ganancia del medio c) La potencia del bombeo d) La reflectividad del acoplador
9. En un diodo láser, al calentar el chip:
   a) Baja la corriente de umbral b) Sube la corriente de umbral c) No cambia nada d) Cambia solo la potencia
10. Un acoplador de salida con menor reflectividad:
    a) Siempre da más potencia b) Baja el umbral c) Sube el umbral d) No afecta el umbral

Clave: 1b, 2b, 3a, 4b, 5c, 6b, 7b, 8b, 9b, 10c.

---

# Encuesta de usabilidad

Adaptación al español de la System Usability Scale (Brooke, 1996). Escala de 1 (totalmente en desacuerdo) a 5 (totalmente de acuerdo).

1. Creo que me gustaría usar este simulador con frecuencia.
2. El simulador me pareció innecesariamente complicado.
3. El simulador fue fácil de usar.
4. Creo que necesitaría ayuda de una persona para poder usarlo.
5. Las distintas funciones del simulador están bien integradas.
6. Encontré demasiadas inconsistencias en el simulador.
7. Creo que la mayoría de las personas aprendería a usarlo muy rápido.
8. El simulador me pareció muy difícil de manejar.
9. Me sentí con confianza al usarlo.
10. Necesité aprender muchas cosas antes de poder usarlo.

Puntaje: a los ítems impares réstales 1; a los pares, réstalos de 5. Suma y multiplica por 2.5 (resultado de 0 a 100).

Preguntas abiertas: ¿Qué te ayudó a entender cómo funciona un láser? ¿Qué te confundió? ¿Qué agregarías?

Antes de usar los datos con fines de investigación, obtén el consentimiento informado de los estudiantes y la aprobación de tu institución.
