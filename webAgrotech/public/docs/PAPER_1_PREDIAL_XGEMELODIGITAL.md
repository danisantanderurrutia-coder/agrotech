# xGemeloDigital: Gemelo Digital Operativo 3D y Continuo Planta–Suelo (SPAC-Arquetipo)

**Serie Predial · Paper 1 (v2.0 — Monografía Maestra Unificada) • Arquitectura Operativa Predial (`xGemeloDigital :7777` ↔ `5E Quinto Elemento :7778`)**

* **Autor Principal & Investigador Responsable:** Daniel Santander Urrutia (AgroTech Lab Chile)
* **Correspondencia:** daniel@agritwin.cl • Región del Maule / Santiago, Chile
* **Producto & Puerto:** **`xGemeloDigital`** (`agritwin/predio/`, `:7777`) — Predio Ancla: **Fundo Meniel ($24{,}8\,\text{ha}$)** / **Living Lab Parral**
* **Versión Auditada del Motor:** `v5.6.0` (`xgemelodigital-spac-arquetipo-v560` · Catálogo Maestro Maule `v2.0.0` de 18 especies)
* **Deslinde Oficial con la Serie 5E (Papers 1–4):** La modelación satelital multiamenaza de cuenca ($122.070\,\text{ha}$ sobre Malla Geodésica H3, hindcasts de incendios, inundaciones y heladas radiativo-catabáticas) reside en **Serie 5E · Papers 1–4 (`5E Quinto Elemento`, `:7778`)**. Este **Paper 1 de la Serie Predial (`v2.0`)** consolida en una única monografía definitiva toda la arquitectura operativa 3D intrapredial, el motor biofísico **Planta–Suelo (`SPAC-Arquetipo`)**, el Catálogo Maestro Maule 15+ (18 especies), la Interfaz Unificada de 3 Modos, las Sondas Reales `🟢 EKF` y la matriz de verificación `v5.6.0`.

---

## Resumen (Abstract)

**xGemeloDigital (`:7777`)** es un gemelo digital operativo 3D intrapredial diseñado bajo principio de desacople estricto (`ADR-001`) respecto al motor satelital de cuenca **5E Quinto Elemento (`:7778`)**. Consume condiciones de borde climáticas, espectrales y térmicas desde `:7778` mediante `quintoElementoBridge.js` y el Bus `v1.1` (`/api/bus/landscape-forcing`), preservando privacidad productiva local y resiliencia rural *offline-first* (Three.js 100 % local en `predio/vendor/`, arranque bajo demanda `/api/launcher/start`, dual-stack IPv6+IPv4 y caché de binarios `.glb`). Su núcleo biofísico **SPAC-Arquetipo** modela **18 especies 1 a 1 del Catálogo Maestro del Maule (`v2.0.0`)** —15 cultivos agrícolas más 3 especies de ecosistema— con fenología 3D viva (incluyendo tubérculos y raíces subterráneas en `0–30 cm` para Papa y Remolacha, regla de lámina de agua `0 kPa = 100 %` para Arroz y *hooks* `.glb` de Blender). Toda la operación se concentra en una **Interfaz Unificada de 3 Modos** (`🧪 Explorar`, `🛰️ Mi Predio`, `📋 Mi Campo`; cero `#sideDrawer`, una sola tarjeta activa) acoplada a un *Web Worker* de simulación anual (`spacWorker.js`, $3{,}1\text{–}9{,}0\,\text{ms}$), motor de consorcios y bordes (`fluxLedger.js`), bitácora offline WAL, **Sondas Reales `🟢 EKF`** en 4 estratos (`15/30/60/90 cm`) con rechazo automático de deriva (`drift_flag > ±12 % VWC`) y exportación directa a PDF. La auditoría completa `v5.6.0` en Chrome *headless* verifica `18/18` especies con `0` errores JS, máximo `2.698` triángulos base (`3.788` con `👁️ Comparar 100%`), liberación `.dispose()` limpia (`rootGroup === null`) y 100 % de contratos aprobados.

---

## 1. Arquitectura Operativa 3D & Desacople `5E (:7778)` ↔ `xGemeloDigital (:7777)`

Separar la inteligencia territorial de cuenca (`5E :7778`, $122.070\,\text{ha}$) de la administración diaria del predio (`xGemeloDigital :7777`, $24{,}8\,\text{ha}$) resuelve tres conflictos estructurales:

1. **Separación de Responsabilidades (`ADR-001`):** `5E (:7778)` provee contexto satelital, meteorología 168 h y forzamiento de borde; `xGemeloDigital (:7777)` modela infraestructura, suelo, tratamientos y cultivos propios sin contaminar la escena 3D con capas regionales crudas.
2. **Privacidad Productiva (*Tenant* vs. *Common Core*):** Historiales de cosecha, fertilización, bitácora de campo y manejo PRV permanecen locales en el fundo.
3. **Resiliencia Rural *Offline-First* e Ingeniería de Despliegue:**
   - **Three.js 100 % local (`predio/vendor/`):** cero dependencias de CDNs externos en terreno sin conectividad.
   - **Arranque bajo demanda (`/api/launcher/start`), dual-stack IPv6+IPv4 y caché de binarios `.glb`:** garantiza carga inmediata y reutilización de activos 3D en sesiones prolongadas.
   - **Puente Satelital (`quintoElementoBridge.js`) con respaldo automático:**

| Endpoint en `5E (:7778)` | Variables Consumidas | Función en `xGemeloDigital (:7777)` |
| :--- | :--- | :--- |
| `/api/bus/landscape-forcing` (`v1.1`) | H3, `evapotranspiration_v2`, `frost_catabatic_v2` ($T_w$, inercia térmica) | Condición de borde integrada cuenca $\rightarrow$ predio |
| `/api/sat/indices/summary` | `NDVI`, `NDRE`, `NDMI` (`Sentinel-2 L2A`) | Vigor de copa, clorofila y turgencia por cuartel |
| `/api/weather/full-168h` | $T_{\text{air}}$ horaria, `%RH`, radiación, viento | Forzamiento atmosférico `VPD`, `ET0` y $\Delta T = \text{LST} - T_{\text{air}}$ |
| `/api/simulation/frost` | $T_{\text{skin}}$, $T_{\min,\text{topo}}$, $T_w$ y $R_{nl}$ | Alerta térmica en vaguadas y bordes hídricos |

### 1.1. Traducción Espectral a 4 Uniforms GLSL (`spectralMapper.js` + `BotanicalMeshFactory.js`)

Las plantas arquetípicas se construyen con *Alpha-Cutout Botanical Leaf Cards* en filotaxis áurea ($137{,}5^\circ$), tallos curvos `CatmullRomCurve3` y translucidez solar trasera (*back-lit subsurface scattering*), moduladas por 4 *uniforms* físicos:

$$u_{\text{canopy}} = \operatorname{clamp}\!\left(0{,}35 + \frac{\text{NDVI} - 0{,}15}{0{,}70}\cdot 0{,}85,\; 0{,}35,\; 1{,}25\right), \qquad u_{\text{chl}} = \operatorname{clamp}\!\left(1 - \frac{\text{NDRE} - 0{,}12}{0{,}46},\; 0,\; 1\right)$$

$$u_{\text{wilt}} = \operatorname{clamp}\!\left(1 - \frac{\text{NDMI} + 0{,}10}{0{,}52},\; 0,\; 1\right), \qquad u_{\text{transp}} = \operatorname{clamp}\!\left(1 - \frac{\Delta T - 0{,}5}{6{,}5},\; 0{,}05,\; 1{,}0\right)$$

---

## 2. Motor Biofísico SPAC-Arquetipo & Catálogo Maestro Maule 15+ (18 Especies 1 a 1)

El archivo `agritwin/predio/data/cropCatalogRegistry.json` (`schemaVersion 2.0.0`) define **18 especies reales de la Región del Maule** (15 cultivos agrícolas + 3 de ecosistema) con sus umbrales agronómicos validados por asesores, perfiles radiculares en 4 horizontes (`0–15`, `15–30`, `30–60`, `60–90 cm`), 5 estadios fenológicos por especie y *hooks* de materiales `.glb` de Blender (`Leaves`, `Leaf`, `Foliage`, `Fruit`, `Flower`, `Tuber`, `Cluster`, `Berry`, `Pod`, `Ear`, `Panicle`, `Cap`).

### 2.1. Catálogo Agronómico Completo (15 Cultivos del Maule + 3 Ecosistema)

| # | Especie / Variedad | Grupo | Horas Frío | Helada Crít. (°C) | pH Óptimo | CE Máx. (dS/m) | $\psi_m$ Crít. (kPa) | GDD Mad. | Rend. Maule (t/ha) | Extracc. N (kg/t) | Nota / Regla Especial |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | **Cerezo** (*Prunus avium*, Lapins/Santina) | Frutales Mayores | 700 | -0,8 | 6,0–7,2 | 1,5 | -45 | 1150 | 9–14 | 6,5 | Muy sensible a helada en floración y anoxia |
| 2 | **Avellano Europeo** (*Corylus avium / C. avellana*) | Frutales Mayores | 900 | -2,0 | 5,8–7,2 | 1,8 | -50 | 1450 | 2,8–4,2 | 24,0 | Sensible a pie de arado y borde eucalipto (25 m) |
| 3 | **Manzano** (*Malus domestica*, Gala/Fuji) | Frutales Mayores | 900 | -1,2 | 6,0–7,0 | 1,7 | -50 | 1500 | 45–70 | 2,2 | Exige 800–1000 HF y control de N post-cuaja |
| 4 | **Nogal** (*Juglans regia*, Chandler) | Frutales Mayores | 750 | -1,0 | 6,2–7,5 | 1,6 | -48 | 1650 | 4,5–7,0 | 28,0 | Raíz profunda (20–150 cm); cero anoxia (> -8 kPa) |
| 5 | **Kiwi** (*Actinidia deliciosa*, Hayward) | Frutales Mayores | 800 | -0,5 | 5,8–6,8 | 1,3 | -38 | 1600 | 28–42 | 3,8 | Parrón; máxima sensibilidad a helada (-0,5 °C) y viento |
| 6 | **Viñedo** (*Vitis vinifera*, País/Cabernet/Carménère) | Vitivinícola | 300 | -1,0 | 5,8–7,6 | 2,5 | -65 | 1450 | 9–16 | 3,5 | Tolera RDC post-pinta (-45 a -65 kPa) |
| 7 | **Arándano** (*Vaccinium corymbosum*, Duke/Legacy) | Berries Maule Sur | 600 | -1,5 | 4,5–5,5 | 1,2 | -38 | 1200 | 10–16 | 4,2 | Suelo ácido; raíz superficial 0–30 cm; CE < 1,2 |
| 8 | **Frambuesa** (*Rubus idaeus*, Heritage/Meeker) | Berries Maule Sur | 650 | -1,2 | 5,8–6,8 | 1,4 | -42 | 1150 | 8–13 | 5,0 | Camellón alto; no tolera saturación (> -6 kPa) |
| 9 | **Arroz** (*Oryza sativa*, Diamante/Zafiro) | Anuales y Cereales | 0 | +1,0 | 5,5–6,8 | 2,0 | -15 | 1400 | 6,5–9,0 | 18,0 | **Regla lámina de agua: `0 kPa = 100 %` óptimo** (`waterloggedOptimal: true`) |
| 10 | **Trigo** (*Triticum aestivum*, Harinero/Candeal) | Anuales y Cereales | 0 | -2,5 | 5,8–7,5 | 4,0 | -60 | 1550 | 6,0–9,5 | 25,0 | Parcializar N entre macolla y encañado |
| 11 | **Maíz** (*Zea mays*, Grano/Silo C4) | Anuales y Cereales | 0 | 0,0 | 5,8–7,5 | 1,7 | -55 | 1500 | 12–17 | 22,0 | Alta extracción N; floración VT–R1 sin déficit |
| 12 | **Remolacha Azucarera** (*Beta vulgaris*) | Anuales y Cereales | 0 | -2,0 | 6,2–7,6 | 4,5 | -55 | 1750 | 85–120 | 2,4 | **Raíz subterránea 0–30 cm** visible en Cubeta 3D (`Tuber`) |
| 13 | **Tomate** (*Solanum lycopersicum*, Ind./Tutorado) | Hortalizas y Legum. | 0 | 0,0 | 6,0–7,0 | 2,5 | -50 | 1350 | 75–115 | 2,8 | Sinergia con Arveja/Poroto (-22 % evap., +35 kg N/ha) |
| 14 | **Poroto / Arveja** (*Phaseolus / Pisum*) | Hortalizas y Legum. | 0 | -0,5 | 6,0–7,2 | 1,0 | -55 | 920 | 2,2–3,8 | -10,0 | Fijación simbiótica neta (+28 a +35 kg N/ha); CE < 1,0 |
| 15 | **Papa** (*Solanum tuberosum*, Desiree/Asterix) | Hortalizas y Legum. | 0 | -0,5 | 5,5–6,5 | 1,7 | -40 | 1250 | 35–55 | 4,5 | **Tubérculos subterráneos 0–25 cm** visibles en Cubeta 3D (`Tuber`) |
| 16 | **Pradera Regenerativa PRV** (*Ballica + Trébol*) | Ecosistema / Ganad. | 0 | -4,0 | 5,6–7,0 | 3,0 | -60 | 650 | 9–14 | 0,0 | Pastoreo Racional Voisin (POR 28–45 días) |
| 17 | **Eucalyptus** (*Eucalyptus globulus*, Cortaviento) | Ecosistema / Ganad. | 0 | -4,0 | 5,0–7,5 | 4,0 | -90 | 1800 | 18–28 | 3,0 | Sombra y succión lateral hasta 25 m; microclima Shiitake |
| 18 | **Shiitake** (*Lentinula edodes*, Sotobosque) | Ecosistema / Ganad. | 0 | -2,0 | 5,0–6,0 | 1,0 | -20 | 700 | 3–6 | 0,0 | Troncos en sombra ($\text{PAR} \le 1800\,\text{Wh/m}^2$); 0 competencia radicular |

### 2.2. Fenología 3D en Vivo y Órganos Subterráneos (`0–30 cm`)

Cada especie evoluciona continuamente según grados-día acumulados (`GDD`) desde plántula/brote hasta floración, cuaja y maduración de frutos aéreos (drupas, pomos, bayas, racimos, panículas, espigas, mazorcas, vainas). Para **Papa** (*Solanum tuberosum*) y **Remolacha Azucarera** (*Beta vulgaris*), la Cubeta 3D (`InSceneIdentityBucket.js`) renderiza explícitamente el crecimiento de **tubérculos y raíces reservantes subterráneas en el estrato `0–30 cm`** dentro del corte estratigráfico, conectables mediante *hooks* `.glb` de Blender (`Leaves/Fruit/Flower/Tuber`).

---

## 3. Interfaz Unificada de 3 Modos (`0` `#sideDrawer`, 1 Sola Tarjeta Activa)

Cumpliendo las 10 Leyes Anti-Slop de AgriTwin (`no-slop-ui`), el panel lateral antiguo (`#sideDrawer`) fue eliminado por completo. Toda la interacción de cuartel vive en **una única tarjeta activa** en `#slot-right-sidebar` organizada en **3 modos operativos**:

1. **`🧪 Explorar` (Laboratorio Botánico & Suelo 365d):**
   - Selector de las **18 especies** del Catálogo Maule con actualización geométrica instantánea, 4 presets (*Óptimo*, *Sequía -110 kPa*, *Clorosis N*, *Anoxia -2 kPa*), toggle **Pie de arado 25 cm (deformación radicular en L)** y 6 sliders (`GDD`, `NDVI`, `NDRE`, `NDMI`, $\psi_m$, $\Delta T$).
   - Simulador **Suelo 365 días** ejecutado en *Web Worker* (`spacWorker.js`, **$3{,}1\text{–}9{,}0\,\text{ms}$**, $< 20\,\text{ms}$ de presupuesto) acoplado al *scrubber* único de `#slot-bottom-bar`, con palancas de agua, porosidad/pie de arado ($\le 13\%$), N, materia orgánica, salinidad ($\psi_{\text{osm}} = -36\cdot\max(0, \text{CE} - 0{,}5)$) y $\Delta T$.
2. **`🛰️ Mi Predio` (Satélite 5E + Contraste 100 % + Crameri Vik):**
   - Contraste in-situ vs. óptimo (`100 %`) por especie desplegando **Vigor de Copa %**, **Clorofila %** y **Agua Útil %** (aplicando la regla `0 kPa = 100 %` para Arroz).
   - Toggle **`👁️ Comparar 100%`** que proyecta la planta sana de referencia junto a la planta actual dentro de la misma Cubeta 3D (`0–90 cm`), selector de textura **PBR Tierra ↔ Científica Crameri Vik (`0 / -10 / -25 / -60 / -120 kPa`)** y ficha técnica desplegable **`Ver +`**.
3. **`📋 Mi Campo` (Bitácora WAL, Memoria Piso 0, FluxLedger, Sondas `🟢 EKF` y PDF):**
   - **Bitácora de Tratamientos offline WAL** acoplada directamente a `spacWorker.js` (riego, fertilización, enmiendas y subsolado recalculan el perfil anual) y **Memoria del Predio (Piso 0 en IndexedDB WAL)**.
   - **Consorcios y Condiciones de Borde (`fluxLedger.js`, Piso 2):**
     $$w_{\text{edge}}(d) = \exp\!\left(-1{,}7\cdot\frac{d}{D_E}\right), \qquad \text{PAR}_{\text{dosel}} = \text{PAR}_{\text{amb}}\bigl(1 - w_{\text{edge}}(d)\,s_{\max,E}\bigr), \qquad \Delta W_{\text{edge}} = w_{\text{edge}}(d)\,q_{\text{lat},E}$$
     - *Caso 1 (Tomate + Arveja):* $-22\%$ evaporación superficial, $+35\,\text{kg N/ha}\,(\pm 25\%)$, aptitud `100/100`.
     - *Caso 2A/2B (Avellano + Borde Eucalipto + Shiitake):* a $8\,\text{m}$ ($w_{\text{edge}}=0{,}580$, $-2{,}61\,\text{mm/d}$) Avellano cae a `41/100` y **Shiitake alcanza óptimo** ($1.517\,\text{Wh/m}^2$); a $25\,\text{m}$ ($w_{\text{edge}}=0{,}183$) Avellano recupera a `81/100`. Con pie de arado ($10\%$) en `Soil Lab 365d`, $\psi_m$ al día 180 cae de $-460{,}8$ a $-1.504{,}5\,\text{kPa}$ y la biomasa baja $-11{,}9\%$ ($3{,}87 \to 3{,}41\,\text{t/ha}$) en $5{,}21\,\text{ms}$.
   - **Sondas Reales `🟢 EKF` en 4 capas (`15 / 30 / 60 / 90 cm`):** ingestión vía `POST /api/iot/ingest` y estado en `GET /api/iot/shadow/status`, con **rechazo real de deriva `drift_flag > ±12 % VWC`**.
   - **Calibración Edafológica Local (`soilCalibration.json` — Fundo Meniel, $24{,}8\,\text{ha}$):** 5 cuarteles parametrizados (`zone_16_tomates`, `zone_1_cerezos`, `zone_2_vinedo`, `zone_5_avellanos` piloto borde eucalipto $\pm 10\,\text{kPa}$, `zone_7_cultivos`).
   - **Exportación directa `🖨️ PDF`:** ficha agronómica imprimible del cuartel con estado espectral, perfil `kPa`, bitácora y recomendaciones.

---

## 4. Resiliencia IoT (`SPIFFS WAL + EKF`), `FedAvg + PPO` y Matriz de Auditoría `v5.6.0`

### 4.1. Buffer Flash `SPIFFS WAL` + Filtro de Kalman Extendido (`EKF`) y `FedAvg`

Las estaciones rurales reconcilian ráfagas tras apagones (hasta $48\,\text{h}$) sobre `spiffs-wal-shadow.cjs` mediante actualización bayesiana secuencial:

$$\hat{\mathbf{x}}_{k|k} = \hat{\mathbf{x}}_{k|k-1} + \mathbf{K}_k \left(\mathbf{z}_k - \mathbf{H}\hat{\mathbf{x}}_{k|k-1}\right)$$

Cualquier lectura cuyo residuo de innovación exceda $|\mathbf{z}_k - \mathbf{H}\hat{\mathbf{x}}_{k|k-1}| > 12\%\,\text{VWC}$ activa `drift_flag` y es rechazada sin corromper la sombra del estado real. Para optimización cooperativa sin exponer datos productivos privados, la política local (**PPO** sobre subrogado XGBoost de MONICA, $18\,\mu\text{s}$) comparte únicamente gradientes agregados vía **FedAvg**:

$$W_{t+1} = \sum_{k=1}^K \frac{n_k}{n} \left( W_t - \eta \sum_{b \in \mathcal{B}_k} \nabla \ell(W_t; b) \right)$$

### 4.2. Matriz de Auditoría Verificada (`v5.6.0` — Chrome Headless & Contract Sentinel)

| Criterio Verificado | Umbral Objetivo | Medición Real Auditada (`v5.6.0`) | Estado |
| :--- | :--- | :--- | :---: |
| Cobertura Catálogo Maestro Maule 15+ | 18 especies completas | **`18/18` especies auditadas en Chrome headless con `0` errores JS** | ✅ |
| Presupuesto poligonal Cubeta 3D | $\le 5.000$ triángulos | **`1.900` base / máx. `2.698` tris** (`3.788` con `👁️ Comparar 100%`) | ✅ |
| Simulación anual Web Worker 365d | $< 20\,\text{ms}$ | **`3,1–9,0 ms`** (promedio `5,21 ms`, 0 bloqueo de hilo UI) | ✅ |
| Rechazo de deriva en Sondas `🟢 EKF` | `drift_flag > ±12 % VWC` | **Validado: lectura anómala `58 % VWC` rechazada manteniendo sombra `0,286`** | ✅ |
| Ciclo de vida WebGL `.dispose()` | `0` fugas de memoria | **`rootGroup === null` · geometrías y materiales liberados** | ✅ |
| Escala Crameri **Vik** + Regla Arroz | 5 paradas + `0 kPa = 100%` | **5/5 paradas (`0/-10/-25/-60/-120 kPa`) + `waterloggedOptimal` verificado** | ✅ |
| Contratos `:7777 ↔ :7778` | `0` desconexiones | **`audit_contracts_5e_7777_7778.py` 100 % PASS** | ✅ |

---
*Serie Predial · Paper 1 (`v2.0`) — `xGemeloDigital (:7777)` • Ecosistema AgroTech Chile (2026)*
