---
title: Mapa Vivo del Ecosistema — Productos, Puertos, Repositorios e IP
aliases: [Mapa del Ecosistema, Puertos AgroTech, Repositorios y Privacidad IP]
tags: [MOC, Arquitectura, Puertos, GitHub, Privacidad-IP, Ecosistema]
created: 2026-12-06
updated: 2026-12-10
status: activo
version: 1.2
---

# 🗺️ [[00_MAPA_ECOSISTEMA_REPOS_Y_PUERTOS|Mapa Vivo del Ecosistema AgroTech & AgriTwin]]

> **Principio Rector:** La antigua base monolítica `agritwin-app` fue separada en dos productos especializados con identidad propia: **5E Quinto Elemento** (enfoque satelital de cuenca) y **xGemeloDigital** (gemelo 3D exclusivo del predio). Ambos comparten datos canónicos del terreno y permanecen **estrictamente privados** (excluidos de GitHub público).

---

## 1. Productos Principales del Ecosistema

| Puerto / Web | Producto | Carpeta en Disco | Enfoque | Privacidad IP |
| :--- | :--- | :--- | :--- | :--- |
| **`:7777`** | **Selector Maestro + xGemeloDigital** | `agritwin/` (`launcher.html`, `recursos.html`, `predio/{acceso,landing,index}.html`) | Gemelo 3D predial Solarpunk (24.8 ha), Estaciones Frontales + Soil Monitor 0–150 cm y Editor 2D | 🔒 **IP Privada** (ignorado en `.gitignore`) |
| **`:7778`** | **5E Quinto Elemento** | `quinto-elemento/` (`index.html`, `dossier.html`, `partials/`) | Visor satelital de cuenca (122.070 ha), heladas, crecidas, incendios y suelo | 🔒 **Repo Privado** (`danisantanderurrutia-coder/quinto-elemento`, ignorado en `agrotech`) |
| **`:7779`** | **Rewild · Suelo & Biodiversidad** | `rewild/` (`shell.html`, `rewilding-field-suite.html`, `gowild-survey.html`) | App GoWild PWA, calicatas VESS, horizontes de suelo y cámaras trampa | 🌐 **Público** (`agrotech`) |
| **`:7780`** | **Comunidad & Vecinos** | `comunidad/` | Mesa de vecinos, acuerdos, cortafuegos compartidos y agua común | 🌐 **Público** (`agrotech`) |
| **Web / `:1115`** | **Wetland Monitor** | `wetland-digital-twin/` | Gemelo digital y monitoreo biofísico de humedales | 🌿 **Producto Independiente** (`wetland-monitor`) |
| **`:7781`** | **AgriTwin VSD** *(Laboratorio)* | `agritwin-vsd/` | Diagnóstico visual y auditoría UX ciberfísica | 🔒 **IP Privada** (ignorado en `.gitignore`) |

---

## 2. Webs Corporativas y HQ

| Componente | Carpeta Local | Repositorio GitHub | URL Web / Acceso | Visibilidad |
| :--- | :--- | :--- | :--- | :--- |
| **AgroTech Web Pública** | `webAgrotech/` | `danisantanderurrutia-coder/agrotech` | [GitHub Pages](https://danisantanderurrutia-coder.github.io/agrotech/) | 🌐 **Público** |
| **AgroTech HQ** | `agrotech-hq/` | `danisantanderurrutia-coder/agrotech-hq` | [GitHub Pages](https://danisantanderurrutia-coder.github.io/agrotech-hq/) | 🔒 **Interno** (ignorado en `agrotech`) |

---

## 3. Reglas Estrictas de Privacidad IP (`.gitignore`)

* **Nunca publicar ni subir a `origin` (`agrotech`):**
  * `agritwin/` (xGemeloDigital y Selector)
  * `quinto-elemento/` (5E Quinto Elemento Satelital)
  * `agritwin-vsd/` (AgriTwin VSD)
  * `agrotech-hq/` (Operación interna y gobernanza)
  * `wetland-digital-twin/` (Vive en su propio repo `wetland-monitor`)
  * `referencias/`, `scratch/`, `.agents/`, `AGENTS.md`
* **Nota de sincronización:** Todo cambio en `agritwin/devtools/stagediff/` debe mantenerse espejado en `/Users/danielsantander/Documents/agritwin-app/devtools/stagediff/`.

---

## 4. Hito Completado: Desacoplamiento Total de los 4 Productos (0 Monolito)

* **Monolito retirado:** `agritwin/index.html` (1.6 MB) y `renderProductShell()` fueron eliminados definitivamente. Ningún producto depende ya del antiguo monolito.
* **xGemeloDigital (`:7777`):** 100% autónomo con embudo limpio de 3 niveles (`predio/acceso.html` → `predio/landing.html` → `predio/index.html`), reconfiguración espacial Fundo Meniel `1–18`, estaciones frontales con corte de subsuelo integrado (`0–150 cm`), Modo Edición 2D (`✏️ Editar`) y galería desacoplada en `agritwin/recursos.html`.
* **5E Quinto Elemento (`:7778`):** 100% autónomo (`quinto-elemento/server.cjs`, `index.html`, `dossier.html`, 8 parciales, `scrypt` multiusuario y 5 pipelines offline). Auditoría de contratos `:7777`↔`:7778` en verde (`0` desconexiones).
* **Rewild (`:7779`):** Independizado con `rewild/shell.html` + PWA `rewilding-field-suite.html` / `gowild-survey.html`.
* **Comunidad & Vecinos (`:7780`):** 100% independiente (`comunidad/dist/index.html`).

---

## 5. Notas Relacionadas

* [[00_INDICE_MAESTRO_OPERATIVO|Índice Maestro Operativo]]
* [[02_Arquitectura_Software_Hardware/STACK_TECNOLOGICO_ARQUITECTURA_AGRITWIN|Stack Tecnológico AgriTwin]]
* [[02_Arquitectura_Software_Hardware/Agritwin|AgriTwin]]
