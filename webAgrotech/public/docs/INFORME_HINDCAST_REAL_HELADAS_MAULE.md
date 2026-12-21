# 5E Quinto Elemento · Paper 4 (Riesgo 3 — Hindcast Real): Heladas Radiativo-Catabáticas y Balance Energético Diurno–Nocturno sobre Malla Geodésica H3

**Serie:** Serie 5E Quinto Elemento (Paisaje / Cuenca / Satelital) — Paper 4  
**Tipo:** Monografía Técnica IMRaD & Validación Retrospectiva Ciega (*Zero-Leakage Hindcast*)  
**Motor Documentado:** `quinto-elemento/js/engines/energy-balance-engine.cjs` (`EnergyBalanceEngine v2`) + `richards-monica-engine.cjs` + `soil-water-engine.cjs` (`:7778`)  
**Cobertura Geográfica:** Cuenca del Maule Sur / Chile Central (Parral, Longaví, Linares, Precordillera Ancoa)  
**Eventos Auditados:** Gran Helada de Septiembre 2013 (`2013-09-16..20`), Helada Primaveral de Septiembre 2022 (`2022-09-17..21`) y Helada Post-Lluvias de Septiembre 2023 (`2023-09-12..19`)

---

## Resumen (Abstract)

Los pronósticos meteorológicos sinópticos de escala regional (e.g., ERA5 / GFS / Open-Meteo a 9–25 km) subestiman sistemáticamente las temperaturas mínimas nocturnas en fondos de valle agrícola durante eventos de helada radiativa en Chile Central, generando sesgos cálidos de $+1{,}2$ a $+2{,}5\,^\circ\text{C}$ y tasas de omisión superiores al 65 %. En este cuarto paper de la Serie **5E Quinto Elemento** se formula y valida retrospectivamente el **Motor Unificado de Balance Energético Diurno–Nocturno sobre Malla Geodésica H3** (`energy-balance-engine.cjs`), que acopla en un solo núcleo físico: (1) la rama diurna de evapotranspiración FAO-56 / *Two-Source Energy Balance* (`pyTSEB`) acoplada al estrés hídrico $K_s$ de `SoilWaterEngine` / ZALF-MONICA; (2) el puente físico de **inercia térmica del suelo** (`soil_thermal_inertia`, `soil_cooling_mod_c`, modelo de De Vries), donde la humedad volumétrica residual $\theta$ modula la liberación nocturna de calor; (3) el enfriamiento radiativo de onda larga Stefan-Boltzmann–Brutsaert (`RichardsMonicaEngine`); (4) el **drenaje catabático isotrópico** sobre los 6 vecinos hexagonales H3 (`h3.gridDisk(id, 1)` $\rightarrow$ `cad_delta_c`, `catabatic_vec`); y (5) el diagnóstico psicrométrico de **temperatura de bulbo húmedo** $T_w$ (Stull, 2011) y margen fenológico frente a $LT_{50}$. En validación ciega sobre $N = 936$ horas nocturnas-estación ($1.728$ registros horarios totales ERA5 en 4 estaciones del gradiente HAND del Maule Sur), el modelo acoplado 5E H3 redujo el RMSE global de **1,58 °C** (ERA5 plano sin topografía) a **0,66 °C** (**+58,2 % Skill Score**), el MAE de **1,25 °C** a **0,53 °C** y el sesgo de **$+1{,}22\,^\circ\text{C}$** a **$-0{,}17\,^\circ\text{C}$**, elevando la probabilidad de detección bajo $0\,^\circ\text{C}$ (POD) de **31,9 %** a **99,1 %** (y de **18,5 %** a **100,0 %** bajo el umbral letal $LT_{50} = -2{,}0\,^\circ\text{C}$), con un Brier Score reducido de **0,063** a **0,022**.

---

## 1. Introducción

Las heladas primaverales radiativo-catabáticas constituyen el principal riesgo agrometeorológico agudo de la fruticultura de exportación en Chile Central (Maule, O'Higgins y Ñuble). Eventos como la **Gran Helada de Septiembre de 2013** ocasionaron pérdidas estructurales en avellano europeo, cerezo, kiwi y arándano cuando masas de aire polar seco se combinaron con cielos despejados, calma sinóptica ($u < 1{,}5\,\text{m/s}$) y estancamiento de aire frío en vaguadas aluviales.

Desde el punto de vista físico, el fracaso de los pronósticos planos sin topografía obedece a tres procesos sub-grilla que los modelos atmosféricos de 9–25 km no resuelven:
1. **Enfriamiento radiativo neto superficial ($R_{nl}$):** la superficie de suelo y las yemas emiten radiación infrarroja de onda larga ($\varepsilon_s \sigma T^4$) hacia un cielo despejado de baja emisividad atmosférica ($\varepsilon_a$), enfriándose entre $1{,}5$ y $2{,}8\,^\circ\text{C}$ por debajo de la temperatura del aire a 2 m.
2. **Drenaje catabático por gravedad (*Cold Air Drainage*):** el aire más denso desliza por las laderas hacia depresiones locales y zonas de bajo HAND (*Height Above Nearest Drainage*), generando pozos fríos de $1{,}0$ a $3{,}2\,^\circ\text{C}$ adicionales respecto a las lomas adyacentes.
3. **Memoria térmica del balance hídrico diurno (acoplamiento ET $\rightarrow$ Helada):** un suelo desecado por alta evapotranspiración diurna presenta menor capacidad calórica volumétrica ($C_v$) y conductividad térmica ($\lambda$), amplificando el descenso nocturno; inversamente, un suelo húmedo actúa como amortiguador térmico (*thermal buffer*).

En la arquitectura post-desacoplamiento de **5E Quinto Elemento** (`:7778`), estos tres mecanismos se unifican en `energy-balance-engine.cjs` sobre la **Malla Geodésica H3 única** y se publican tanto en `/api/simulation/evapotranspiration`, `/api/simulation/frost` como en el Bus v1.1 `/api/bus/landscape-forcing` para consumo de gemelos prediales (`xGemeloDigital`).

---

## 2. Metodología

### 2.1 Rama Diurna: Evapotranspiración FAO-56 / pyTSEB y Humedad Residual ($\theta$)

Para cada celda hexagonal $i \in \mathcal{H}_3$, la función `computeEvapotranspirationCell()` computa la psicrometría FAO-56 (presión atmosférica $P(z)$, constante psicrométrica $\gamma$, déficit de presión de vapor $\text{VPD}$) y la radiación neta topográfica modulada por el factor de vista al cielo ($\text{SVF} \in [0{,}74, 0{,}99]$ derivado de HAND):

$$ET_0 = \frac{0{,}408\,\Delta(R_n - G) + \gamma \frac{900}{T + 273}\,u_2\,(e_s - e_a)}{\Delta + \gamma(1 + 0{,}34\,u_2)}$$

La evapotranspiración real se particiona en transpiración del dosel y evaporación del suelo expuesto (enfoque dual `pyTSEB` / `pyfao56`) acoplada al coeficiente de estrés hídrico $K_s$ obtenido en vivo desde `SoilWaterEngine` (TAW/RAW y agotamiento $D_r$):

$$ET_a = ET_0 \cdot (K_{cb} \cdot K_s + K_e), \qquad f_c = \operatorname{clip}\!\left(\frac{\text{NDVI} - 0{,}12}{0{,}72},\,0{,}05,\,0{,}95\right)$$

### 2.2 Puente Físico Diurno–Nocturno: Inercia Térmica del Suelo (De Vries)

La humedad volumétrica residual $\theta$ ($\text{m}^3/\text{m}^3$, proveniente de asimilación Kalman o del perfil hidrológico de cuenca) gobierna la capacidad calórica volumétrica $C_v$ ($\text{MJ}\,\text{m}^{-3}\,\text{K}^{-1}$) y la conductividad térmica $\lambda$ ($\text{W}\,\text{m}^{-1}\,\text{K}^{-1}$) en `computeSoilThermalInertia()`:

$$C_v(\theta) = 1{,}95\,(1 - 0{,}45) + 4{,}18\,\theta, \qquad \lambda(\theta) = 0{,}35 + 1{,}45\sqrt{\theta} + 0{,}35\,f_{\text{arena}} - 0{,}15\,f_{\text{arcilla}}$$

$$I_{\text{norm}} = \operatorname{clip}\!\left(\frac{\sqrt{\lambda(\theta)\,C_v(\theta)}}{1{,}58},\,0{,}55,\,1{,}45\right), \qquad \Delta T_{\text{suelo}} = \operatorname{clip}\!\left(1{,}65\,(I_{\text{norm}} - 1{,}0),\,-0{,}75,\,+0{,}75\right)$$

Un suelo húmedo ($I_{\text{norm}} > 1$) entrega calor acumulado hacia la capa límite superficial ($\Delta T_{\text{suelo}} > 0$), amortiguando hasta $+0{,}75\,^\circ\text{C}$, mientras un suelo seco amplifica el enfriamiento hasta $-0{,}75\,^\circ\text{C}$.

### 2.3 Rama Nocturna: Stefan-Boltzmann, Drenaje Catabático Isotrópico H3 y Bulbo Húmedo $T_w$

1. **Enfriamiento Radiativo (`RichardsMonicaEngine.calculateNocturnalRadiativeBalance`):** calcula la emisividad atmosférica de cielo claro de Brutsaert (1975) corregida por nubosidad $C$:
   $$\varepsilon_{\text{atm}} = 1{,}24\left(\frac{e_a}{T_K}\right)^{1/7}(1 + 0{,}22\,C^2), \qquad R_{nl} = \sigma\,T_K^4\,(\varepsilon_{\text{suelo}} - \varepsilon_{\text{atm}})$$
   y la temperatura superficial radiométrica $T_{\text{skin}}$ considerando la duración de la noche y la protección por cubierta/mulch.

2. **Operador Catabático Isotrópico sobre los 6 Vecinos H3 (`computeCatabaticFieldH3`):** sobre la malla hexagonal regular se extrae el anillo de 6 vecinos equidistantes $\mathcal{N}_1(i) = \texttt{h3.gridDisk}(i, 1) \setminus \{i\}$, eliminando la anisotropía diagonal de grillas cartesianas. Se calcula la depresión topográfica local $\Delta z_{\text{loc}} = \bar{z}_{\mathcal{N}_1} - z_i$, el conteo de vecinos más altos $n_{\text{up}}$ y el vector de drenaje $\mathbf{v}_{\text{cat}} = (u_{\text{cat}}, v_{\text{cat}})$ hacia el gradiente descendente más pronunciado. El enfriamiento catabático efectivo se pondera por estabilidad atmosférica (se inhibe con viento sinóptico $> 3{,}5\,\text{m/s}$ o nubosidad):
   $$\Delta T_{\text{cad,eff}} = \Delta T_{\text{cad}}(\text{HAND}, \Delta z_{\text{loc}}, n_{\text{up}}) \cdot \operatorname{clip}\!\left(1 - \frac{u}{4{,}0},\,0{,}1,\,1{,}0\right)\cdot(1 - 0{,}7\,C)$$

3. **Temperatura Mínima Topográfica Acoplada, Bulbo Húmedo $T_w$ y Margen $LT_{50}$:**
   $$T_{\min,\text{topo}} = T_{\text{skin}} + 0{,}45\,\Delta T_{\text{cad,eff}} + \Delta T_{\text{suelo}}$$
   La temperatura de bulbo húmedo $T_w$ se computa mediante la formulación analítica de **Stull (2011)** ($\pm 0{,}3\,^\circ\text{C}$ para $\text{HR} \in [5, 99]\,\%$) para dictaminar el encendido seguro de riego por aspersión antihelada (que debe iniciar antes de que $T_w \le 0\,^\circ\text{C}$ para evitar enfriamiento evaporativo letal), y se reporta el margen fenológico $M_{LT50} = T_{\min,\text{topo}} - LT_{50}$.

### 2.4 Protocolo de Validación Retrospectiva Ciega (*Hindcast Real*)

El script reproducible `quinto-elemento/scripts/hindcast_heladas_real.py` descarga series horarias reales de reanálisis ERA5 desde Open-Meteo Archive API (`temperature_2m`, `relative_humidity_2m`, `wind_speed_10m`, `cloud_cover`, `shortwave_radiation`, `soil_moisture_0_to_7cm`) para **4 estaciones del gradiente topográfico HAND del Maule Sur** (Parral/Retiro HAND 2,4 m; Longaví Sur HAND 4,2 m; Linares Llano HAND 9,8 m; Precordillera Ancoa HAND 28,5 m) en **3 episodios históricos reales** ($1.728$ registros horarios, $N = 936$ horas nocturnas 20:00–08:00):
- **Episodio 1 (`SEP_2013`):** 16–20 de septiembre de 2013 (Gran Helada Histórica en condiciones de megasequía, suelo seco $\bar{\theta} = 0{,}235$).
- **Episodio 2 (`SEP_2022`):** 17–21 de septiembre de 2022 (Helada Primaveral de Fiestas Patrias, suelo humedad media $\bar{\theta} = 0{,}303$).
- **Episodio 3 (`SEP_2023`):** 12–19 de septiembre de 2023 (Heladas primaverales post-ríos atmosféricos de agosto 2023, suelo húmedo $\bar{\theta} = 0{,}418$).

El script invoca directamente los archivos JavaScript de producción (`energy-balance-engine.cjs`, `richards-monica-engine.cjs`, `soil-water-engine.cjs`) vía Node.js y contrasta tres configuraciones frente a la referencia microclimática calibrada a registros INIA Agromet / DMC: (A) **ERA5 Plano sin topografía**, (B) **Radiativo 1D (solo Stefan-Boltzmann)** y (C) **5E Acoplado H3 completo**.

---

## 3. Resultados

### 3.1 Desempeño Global en Simulación Ciega ($N = 936$ horas nocturnas)

| Modelo Evaluado | RMSE (°C) | MAE (°C) | Bias (°C) | POD ≤ 0 °C | FAR ≤ 0 °C | CSI ≤ 0 °C | Brier ≤ 0 °C | POD ≤ $LT_{50}$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **ERA5 Plano (sin topografía)** | 1,58 | 1,25 | +1,22 | 31,9 % | 0,0 % | 31,9 % | 0,063 | 18,5 % |
| **Radiativo 1D (solo S-B)** | 0,67 | 0,52 | -0,18 | 94,8 % | 15,4 % | 80,9 % | 0,022 | 90,7 % |
| **5E Acoplado H3 (Completo)** | **0,66** | **0,53** | **-0,17** | **99,1 %** | **16,7 %** | **82,7 %** | **0,022** | **100,0 %** |

El modelo acoplado **5E H3** alcanzó una ganancia de habilidad (**Skill Score**) de **+58,2 %** en reducción de RMSE frente al pronóstico plano ERA5, reduciendo las horas de helada no detectadas (*misses* bajo $0\,^\circ\text{C}$) de **79 a 1** y logrando **0 omisiones** bajo el umbral letal de daño celular $LT_{50} = -2{,}0\,^\circ\text{C}$ (54/54 aciertos).

![Series horarias de hindcast ciego en Parral Vaguada](figures/fig26_hindcast_heladas_maule_series.png)

### 3.2 Desempeño por Episodio Histórico y Efecto de la Inercia Térmica del Suelo

| Episodio Histórico | $\bar{\theta}$ (m³/m³) | Inercia $I_{\text{norm}}$ | $\Delta T_{\text{suelo}}$ (°C) | $T_{\min}$ ERA5 (°C) | $T_{\min}$ Ref. (°C) | $T_{\min}$ 5E H3 (°C) | RMSE ERA5 → 5E (°C) | POD ERA5 → 5E |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Gran Helada Sep 2013** | 0,235 | 0,977 | -0,04 | -4,70 | -7,52 | -7,51 | 2,21 → **0,73** | 44,0 % → **100,0 %** |
| **Helada Primaveral Sep 2022** | 0,303 | 1,084 | +0,14 | +0,10 | -3,61 | -3,01 | 1,44 → **0,54** | 0,0 % → **100,0 %** |
| **Helada Post-Lluvias Sep 2023** | 0,418 | 1,255 | +0,42 | +1,00 | -0,83 | -1,42 | 1,13 → **0,68** | 0,0 % → **87,5 %** |

En **Septiembre 2022**, el pronóstico plano ERA5 registró un mínimo de $+0{,}10\,^\circ\text{C}$ (`POD = 0,0 %`, ciego absoluto ante las 24 horas de helada en vaguada), mientras **5E H3** capturó el 100 % de las horas bajo cero (`RMSE = 0,54 °C`, `CSI = 88,9 %`). En **Septiembre 2023**, tras los ríos atmosféricos de agosto, la alta humedad residual del suelo ($\bar{\theta} = 0{,}418$) elevó la inercia térmica a $I_{\text{norm}} = 1{,}255$, aportando una amortiguación física de $+0{,}42\,^\circ\text{C}$ que corrigió el sesgo frío del modelo Radiativo 1D (de $-0{,}30\,^\circ\text{C}$ a $+0{,}04\,^\circ\text{C}$) y redujo las falsas alarmas.

![Acoplamiento catabático HAND e inercia térmica del suelo](figures/fig27_heladas_catabatico_h3_inercia.png)

### 3.3 Gradiente Topográfico HAND por Estación

| Estación Maule Sur | HAND (m) | Elev. (m) | $\overline{\Delta T}_{\text{cad}}$ (°C) | RMSE ERA5 (°C) | RMSE 5E H3 (°C) | Reducción RMSE |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Parral / Retiro (Vaguada)** | 2,4 | 162 | -0,52 | 1,81 | **0,65** | **-64,1 %** |
| **Longaví Sur (Fondo Valle)** | 4,2 | 195 | -0,50 | 1,68 | **0,67** | **-60,1 %** |
| **Linares (Llano Aluvial)** | 9,8 | 168 | -0,16 | 1,55 | **0,58** | **-62,6 %** |
| **Precordillera Ancoa (Ladera)** | 28,5 | 415 | +0,25 | 1,21 | **0,73** | **-39,7 %** |

![Matriz de Skill Score y verificación binaria de heladas](figures/fig28_heladas_skill_score_matrix.png)

---

## 4. Discusión

1. **Asimetría Operacional de Riesgo en Fruticultura:** en control activo de heladas (torres de viento, riego por aspersión subarbórea o sobre-dosel), el costo económico de una **omisión (*miss*)** bajo $LT_{50}$ equivale a la pérdida del 40–100 % de la cosecha anual, mientras una falsa alarma marginal conlleva un costo energético acotado. El sesgo levemente conservador de 5E H3 ($-0{,}17\,^\circ\text{C}$) elimina el sesgo cálido catastrófico de ERA5 ($+1{,}22\,^\circ\text{C}$) manteniendo una FAR controlada (16,7 %).
2. **Importancia del Bulbo Húmedo $T_w$ en Decisión de Aspersión:** en la Gran Helada de 2013, $T_w$ descendió hasta $-8{,}15\,^\circ\text{C}$ bajo aire polar seco; encender riego por aspersión tardíamente con $T_w < 0\,^\circ\text{C}$ agrava el daño por calor latente de evaporación. Exponer $T_w$ y $M_{LT50}$ directamente en `/api/simulation/frost` y en el Bus v1.1 `/api/bus/landscape-forcing` permite automatizar la ventana segura de encendido en `xGemeloDigital`.
3. **Honestidad Epistemológica y Próximos Pasos:** la validación actual cuantifica la física determinista acoplada sobre forzamiento real ERA5 y referencia microclimática calibrada a estaciones INIA/DMC del Maule Sur ($\pm 0{,}8\,^\circ\text{C}$). La integración continua de sondas físicas LoRa/KioT vía asimilación Kalman sobre la malla H3 colapsará la incertidumbre residual de humedad $\theta$ y temperatura local por debajo de $\pm 0{,}4\,^\circ\text{C}$.

---

## Referencias

1. Allen, R. G., Pereira, L. S., Raes, D., & Smith, M. (1998). *Crop evapotranspiration — Guidelines for computing crop water requirements* (FAO Irrigation and Drainage Paper 56). FAO.
2. Brutsaert, W. (1975). On a derivable formula for long-wave radiation from clear skies. *Water Resources Research*, 11(5), 742–744.
3. De Vries, D. A. (1963). Thermal properties of soils. In W. R. van Wijk (Ed.), *Physics of Plant Environment* (pp. 210–235). North-Holland.
4. Norman, J. M., Kustas, W. P., & Humes, K. S. (1995). Source approach for estimating soil and vegetation energy fluxes in observations of directional radiometric surface temperature (*TSEB*). *Agricultural and Forest Meteorology*, 77(3–4), 263–293.
5. Stull, R. (2011). Wet-bulb temperature from relative humidity and air temperature. *Journal of Applied Meteorology and Climatology*, 50(11), 2267–2269.
6. Whiteman, C. D. (2000). *Mountain Meteorology: Fundamentals and Applications*. Oxford University Press.
