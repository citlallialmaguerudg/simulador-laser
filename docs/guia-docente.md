# Guía docente: Taller de láseres

Material para usar el simulador en un curso de láseres o de óptica, en sesiones de 50 a 100 minutos.
Las actividades no dependen de un temario: cada una parte de una pregunta sobre cómo funciona un láser.

## Objetivos de aprendizaje

Al terminar, el estudiante podrá:

1. Nombrar las piezas de un láser y explicar la función de cada una (medio activo, bombeo, espejo total, acoplador de salida).
2. Explicar por qué un láser necesita inversión de población y por qué un medio de tres niveles exige más bombeo que uno de cuatro.
3. Predecir si un láser emitirá a partir del balance entre la ganancia y las pérdidas por vuelta.
4. Usar el criterio de estabilidad 0 < g₁g₂ < 1 para decidir si una cavidad confina el haz.
5. Relacionar el ancho de banda del medio con la duración mínima de los pulsos.

## Antes de la clase

- Abre el enlace del simulador o el `index.html` del ZIP en las computadoras del aula; no necesita internet ni instalación.
- Aplica el pretest (más abajo) sin dar retroalimentación.

## Actividad 1. Desarmar (15 min)

1. Elige *Estado sólido* y pulsa *Desarmar*.
2. Pide que identifiquen cada pieza y escriban su función con sus palabras; después la comparan con la etiqueta.
3. Repite con *Gas*, *Fibra* y *Diodo*. Pregunta: ¿qué pieza cumple el papel de los espejos en la fibra y en el diodo?

## Actividad 2. Predice qué pasará (20 min)

Usa los retos de la sección *Predice qué pasará*. Para cada uno, los equipos:

1. Anotan su predicción y la justifican **antes** de responder en el simulador.
2. Responden y leen la explicación.
3. Comparan con su justificación: ¿acertaron por la razón correcta?

Retos recomendados por orden de dificultad: *Acoplador de 70 %*, *Espejos de He-Ne*, *Acoplador más curvo*,
*Acoplador de 90 %* (en He-Ne), *Media potencia al rubí*, *Bombeo al máximo* (lente térmica), *Diodo caliente*,
*Colorante quieto*.

## Actividad 3. Arma tu láser (25 min)

Consigna: «Con el Nd:YAG, encuentra tres formas distintas de apagarlo y, para cada una, explica qué pérdida venció a la ganancia».
Guía la discusión con la barra *Cada vuelta dentro de la cavidad* y la tabla *Antes / Ahora*.

Preguntas de cierre:

- ¿Por qué el He-Ne no tolera un acoplador de 90 % y el Nd:YVO₄ sí?
- ¿Por qué más bombeo puede apagar un láser de estado sólido?
- Con amarre de modos, ¿por qué el Ti:zafiro da femtosegundos y el Nd:YAG solo picosegundos?

## Actividad 4. Explorar el catálogo (10 min, opcional)

Cada estudiante elige un láser del *Catálogo completo* que no se simule, lo desarma y lo compara con el más parecido que sí se simula.

## Limitaciones que conviene decir en clase

- El modelo es de estado estacionario; los pulsos se calculan con fórmulas analíticas, no con una simulación en el tiempo.
- Las distancias y el grosor del haz no están a escala.
- Varios parámetros son supuestos del modelo; cada láser indica en *Fuentes de este láser* cuáles tienen fuente.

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
