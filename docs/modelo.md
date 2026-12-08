# Modelo físico

Todo el cálculo está en `src/fisica.js`, sin dependencias, y se prueba con `node pruebas/prueba_fisica.js`.
Los parámetros de cada medio y sus fuentes están en `datos/medios.js`.

## Condición de emisión

El láser emite cuando la ganancia de pequeña señal por vuelta supera las pérdidas por vuelta (ambas en nepers):

```
2 g₀ ℓ > δ = ln(1/R_oc) + ln(1/R_hr) + pérdidas internas + difracción + elementos (Q-switch, absorbedor, tripletes)
```

## Medios de estado sólido, fibra y colorante

Ecuaciones de tasa en estado estacionario para un sistema de cuatro, tres o casi tres niveles:

```
x = P_abs τ / (hν_p N A ℓ),   n₂/N = x / (1 + x),   g = [σ_e n₂ − σ_a (N − n₂)]
```

`A` es el área efectiva de bombeo y modo: π(w² + w_p²)/2 en bombeo longitudinal y el área del núcleo en fibra.
Sobre el umbral, la potencia de salida se obtiene sujetando la inversión al valor de umbral y convirtiendo el exceso de
bombeo absorbido con el cociente cuántico, la fracción que sale por el acoplador y el traslape entre bombeo y modo.

## Cavidad

El modo TEM₀₀ se calcula con matrices ABCD de ida y vuelta. La lente térmica del cristal se modela como una lente delgada
en el centro del medio:

```
f_t = π K w_p² / (P_calor · dn/dT),   P_calor = P_abs (1 − λ_p/λ_l)
```

La estabilidad usa los parámetros g equivalentes con la lente interna; la cavidad es estable si 0 < g₁g₂ < 1.
Las pérdidas por difracción salen del recorte del haz gaussiano en la apertura; en cavidades inestables, del factor de
amplificación geométrica.

## Gas

Ganancia de pequeña señal con un óptimo de corriente, g₀(I) = g_max (I/I_opt) e^(1 − I/I_opt), y saturación homogénea.

## Diodo

Ganancia modal logarítmica y transparencia dependiente de la temperatura:

```
Γg = Γg₀ ln(J/J_tr),   J_tr(T) = J_tr(25 °C) e^((T − 25)/T₀),   λ(T) = λ₀ + 0.3 nm/K · (T − 25)
I_th = J_tr e^(δ / (2 L Γg₀)) · área,   P = η_i (hν/q) (α_m/(α_i + α_m)) F (I − I_th)
F = (1 − R_f) / [(1 − R_f) + √(R_f/R_b)(1 − R_b)]   (fracción que sale por la cara frontal)
```

## Pulsos

- **Q-switch:** modelo de Degnan con la inversión inicial r veces la de umbral.
- **Amarre de modos:** pulsos limitados por transformada, Δν·τ = 0.44, con Δν el ancho de banda de ganancia del medio y
  frecuencia de repetición c/2L_ópt, con L_ópt = L + ℓ(n − 1). La separación de modos del diodo usa el índice de grupo. Si caben menos de tres modos no se forman pulsos.
- **Duplicación de frecuencia:** eficiencia P_pico/(P_pico + P_sat), con P_sat = 1 kW como supuesto del modelo.

## Qué no incluye

En el diodo: la caída de la pendiente con la temperatura (T₁) y la saturación térmica a corriente alta. En el Q-switch: la frecuencia de repetición (se calcula el límite de repetición lenta). En la fibra de iterbio bombeada a 976 nm, la inversión se limita a 50 % porque las secciones de absorción y emisión son casi iguales; la ganancia mostrada sigue sin incluir la emisión espontánea amplificada.

Dinámica temporal, ruido, emisión espontánea amplificada en fibras, efectos de polarización, saturación espectral,
quemado espacial de huecos, el cuello de botella del Er:YAG y la relajación cruzada del Tm.
