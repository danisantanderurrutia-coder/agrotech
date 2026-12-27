---
proyecto: rewild
proposito: Arquitectura
nivel: 3
---

# Rewild — Rewilding Field Suite & GoWild Survey

Aplicación web progresiva (PWA offline-first) del ecosistema **AgroTech** para levantamiento en terreno, transición permacultural, monitoreo ecológico y restauración territorial.

## Componentes Principales
- `rewilding-field-suite.html` / `shell.html` / `app.js`: interfaz de campo y flujo operativo de terreno.
- `gowild-survey.html`: módulo de encuestas y registro georreferenciado en campo.
- `sw.js` & `manifest.webmanifest`: soporte offline y despliegue como PWA móvil.
- `server.cjs` / `server.py`: servidores locales de desarrollo y servicio de activos.

## Conexiones dentro de AgroTech
- Se integra con el ecosistema central en [[ARCHITECTURE]] y [[agritwin]].
- Base conceptual asociada: [[Permacultura]], [[RewildMapper]], [[Simulador de Transición Permacultural]] y [[CutSheetRX Balance de Tierras y Zanjas Keyline]].
