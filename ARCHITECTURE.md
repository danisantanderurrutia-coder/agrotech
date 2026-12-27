# Arquitectura del Ecosistema — AgroTech & AgriTwin Chile

> **Topología Vigente (5 Puertos Locales Independientes + Webs Remotas):**
> Todos los productos corren como servicios locales independientes desde `Agrotech Products.app` (enlazados desde el Selector Maestro en `:7777`), compartiendo los datos canónicos del terreno sin exponer motores propietarios al repositorio público.

---

## 1. Mapa de Puertos Locales (`Agrotech Products.app`)

La antigua base monolítica `agritwin-app` fue separada en dos productos privados especializados que comparten datos canónicos del terreno: **5E Quinto Elemento** (satelital de cuenca) y **xGemeloDigital** (gemelo 3D exclusivo del predio).

| Puerto | Producto | Carpeta | Visibilidad en `origin` (`agrotech`) |
| :--- | :--- | :--- | :--- |
| **`:7777`** | **Selector de Productos** (`launcher.html`) + **xGemeloDigital** (`/gemelo/`, `/predio/`) | `agritwin/` | 🔒 Privado (`.gitignore`, no publicar) |
| **`:7778`** | **5E Quinto Elemento** (Visor Satelital de Cuenca · 122.070 ha) | `quinto-elemento/` | 🔒 Repo Privado (`quinto-elemento`, ignorado en `origin`) |
| **`:7779`** | **Rewild · Suelo & Biodiversidad** (GoWild, calicatas, cámaras trampa) | `rewild/` | 🌐 Público (`origin/main`) |
| **`:7780`** | **BioMercado** (Marketplace agroecológico + Mesa & Panal vecinal) | `comunidad/` | 🌐 Público (`origin/main`) |
| **Web / `:1115`** | **Wetland Monitor** (Gemelo digital y monitoreo de humedales) | `wetland-digital-twin/` | 🌿 Producto Independiente (`wetland-monitor`) |
| **`:7781`** | **AgriTwin VSD** (Visual Studio Diagnostics / Laboratorio UX Ciberfísica) | `agritwin-vsd/` | 🔒 Privado (`.gitignore`, no publicar) |
| **`:7782`** | **Agua y Territorios** (Observatorio abierto de ciencia ciudadana y monitoreo satelital de cuerpos de agua) | `agua-y-territorios/` | 🌐 Repo Público Independiente (`danisantanderurrutia-coder/agua-y-territorios`, ignorado en `origin`) |

---

## 2. Repositorios Git & Reglas de Privacidad IP

1. **`agrotech`** (`origin`: `danisantanderurrutia-coder/agrotech.git`, **Público**):
   * Contiene `webAgrotech/`, `comunidad/`, `rewild/`, `Agro Tech/` (documentación base), `launchers/`, `scripts/` y `ARCHITECTURE.md`.
   * **Prohibición estricta:** Nunca subir `agritwin/`, `quinto-elemento/`, `agritwin-vsd/`, `agrotech-hq/`, `wetland-digital-twin/`, `referencias/` ni `scratch/` a `origin`.
2. **`quinto-elemento`** (`https://github.com/danisantanderurrutia-coder/quinto-elemento`, **Privado**):
   * Resguarda el visor satelital autónomo **5E Quinto Elemento** (`quinto-elemento/`, puerto `:7778`).
3. **`agritwin-app`** (`agritwin`: `danisantanderurrutia-coder/agritwin-app.git`, **Privado**):
   * Resguarda la propiedad intelectual de **xGemeloDigital** (`agritwin/`) y **AgriTwin VSD** (`agritwin-vsd/`).
3. **`agrotech-hq`** (`agrotech-hq/.git` → `danisantanderurrutia-coder/agrotech-hq.git`, **Privado / Operación Interna**):
   * Tablero interno de operaciones y gobernanza; ignorado por el repo raíz.
4. **`wetland-monitor`** (`wetland-digital-twin/.git` → `danisantanderurrutia-coder/wetland-monitor.git`, **Independiente**):
   * Producto autónomo de monitoreo de humedales; ignorado por el repo raíz.
5. **`webAgrotech`** (dentro de `agrotech`, despliegue en GitHub Pages / `.github/workflows/deploy.yml`):
   * Sitio web público y showcase corporativo.

---

## 3. Puertos Antiguos Deprecados

* ~~`7770`~~ (AgroTech HQ local) ➔ Migrado a `agrotech-hq/` (despliegue remoto / repo independiente).
* ~~`7771`~~ (AgroTech Web local) ➔ Migrado a `webAgrotech/` (GitHub Pages).
* ~~`7772`~~ (Rewild antiguo) ➔ Consolidado en `:7779`.
* ~~`7773` / `7774`~~ (Predio y Cuenca separados antiguos) ➔ Consolidados en `:7777` (`/gemelo/`, `/predio/`) y `:7778` (`quinto-elemento/`).
