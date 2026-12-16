import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { BotanicalMeshFactory, buildRootSystem } from './botanical-mesh-factory.js';
import { PhysiologyShaderAdapter, TranspirationPlumeSystem } from './physiology-shader-adapter.js';

const VIK_STOPS = [
  { kpa: 0, color: new THREE.Color('#001260') },
  { kpa: -10, color: new THREE.Color('#2F66A0') },
  { kpa: -25, color: new THREE.Color('#ECECE8') },
  { kpa: -60, color: new THREE.Color('#C98552') },
  { kpa: -120, color: new THREE.Color('#601200') }
];

function sampleVikColor(psiKpa) {
  const k = THREE.MathUtils.clamp(psiKpa, -120, 0);
  for (let i = 0; i < VIK_STOPS.length - 1; i++) {
    const a = VIK_STOPS[i];
    const b = VIK_STOPS[i + 1];
    if (k <= a.kpa && k >= b.kpa) {
      const t = (a.kpa - k) / (a.kpa - b.kpa);
      return a.color.clone().lerp(b.color, t);
    }
  }
  return VIK_STOPS[VIK_STOPS.length - 1].color.clone();
}

function createOrganicSoilTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4c3828';
  ctx.fillRect(0, 0, 256, 256);

  // Soil crumbs & mineral grains
  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 0.6 + Math.random() * 2.2;
    const shade = Math.random();
    ctx.fillStyle = shade > 0.65 ? 'rgba(115, 86, 62, 0.45)' : shade > 0.25 ? 'rgba(54, 38, 26, 0.55)' : 'rgba(28, 20, 14, 0.6)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function disposeObjectTree(root) {
  if (!root) return;
  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();

  root.traverse((obj) => {
    if (obj.geometry) geometries.add(obj.geometry);
    if (obj.material) {
      const list = Array.isArray(obj.material) ? obj.material : [obj.material];
      list.forEach((m) => {
        if (!m) return;
        materials.add(m);
        ['map', 'alphaMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap'].forEach((k) => {
          if (m[k] && m[k].isTexture) textures.add(m[k]);
        });
      });
    }
  });

  textures.forEach(t => t.dispose());
  materials.forEach(m => m.dispose());
  geometries.forEach(g => g.dispose());
}

class BotanicalShowroomController {
  constructor() {
    this.canvasHost = document.getElementById('showroomCanvasHost');
    this.catalog = null;
    this.activeCategory = null;
    this.customGlbUrl = null;
    this.customGlbName = null;
    this.manualMeshHooks = null; // null = auto, Set<string> = manual
    this.soilMode = 'pbr'; // 'pbr' | 'vik'
    this.compaction25cm = false;
    this.phenologyStage = 'vegetativo';

    this.params = {
      gdd: 650,
      ndvi: 0.72,
      ndre: 0.46,
      ndmi: 0.28,
      psiKpa: -25,
      deltaTC: 0.2
    };

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.bucketGroup = null;
    this.soilHorizons = [];
    this.plowPanLine = null;
    this.rootSystemGroup = null;
    this.plantGroup = null;
    this.plumeSystem = null;
    this.adapter = new PhysiologyShaderAdapter();
    this.gltfLoader = new GLTFLoader();

    this.rafId = null;
    this.lastTime = performance.now();
    this.fpsFrames = 0;
    this.fpsAccum = 0;
    this.currentFps = 60;
    this.isMounted = false;
    this.lastDisposeResult = null;
  }

  async init() {
    if (this.isMounted) return;
    await this.loadCatalog();
    this.initThree();
    this.buildBucketScene();
    this.bindUI();
    await this.selectCategory(this.catalog.categories[0].id);
    this.isMounted = true;
    this.startLoop();
  }

  async loadCatalog() {
    try {
      const res = await fetch('./cropCatalogRegistry.json', { cache: 'no-store' });
      this.catalog = await res.json();
    } catch (e) {
      this.catalog = { schemaVersion: '1.0.0', categories: [] };
    }
    const sel = document.getElementById('srCategorySelect');
    if (sel && this.catalog.categories) {
      sel.innerHTML = this.catalog.categories.map(c =>
        `<option value="${c.id}">${c.name} — ${c.species}</option>`
      ).join('');
    }
  }

  initThree() {
    const w = this.canvasHost.clientWidth || 900;
    const h = this.canvasHost.clientHeight || 640;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#14171A');

    this.camera = new THREE.PerspectiveCamera(38, w / h, 0.05, 40);
    this.camera.position.set(1.75, 1.15, 2.05);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.canvasHost.innerHTML = '';
    this.canvasHost.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.target.set(0, 0.22, 0);
    this.controls.minDistance = 0.9;
    this.controls.maxDistance = 6.5;

    // Golden-hour grazing sunlight (~28° elevation)
    const sun = new THREE.DirectionalLight(0xFFF0D4, 2.5);
    const elev = THREE.MathUtils.degToRad(28);
    const azim = THREE.MathUtils.degToRad(42);
    const dist = 5.0;
    sun.position.set(
      Math.cos(elev) * Math.sin(azim) * dist,
      Math.sin(elev) * dist,
      Math.cos(elev) * Math.cos(azim) * dist
    );
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 14;
    sun.shadow.camera.left = -1.6;
    sun.shadow.camera.right = 1.6;
    sun.shadow.camera.top = 2.0;
    sun.shadow.camera.bottom = -1.4;
    sun.shadow.bias = -0.0005;
    this.scene.add(sun);

    const hemi = new THREE.HemisphereLight(0xC8DDF0, 0x3B3026, 0.8);
    this.scene.add(hemi);

    // Subtle rim light for leaf silhouette separation on dark graphite
    const rim = new THREE.DirectionalLight(0x93c5fd, 0.45);
    rim.position.set(-2.5, 1.8, -2.5);
    this.scene.add(rim);

    this._onResize = () => this.handleResize();
    window.addEventListener('resize', this._onResize);
  }

  handleResize() {
    if (!this.renderer || !this.camera || !this.canvasHost) return;
    const w = this.canvasHost.clientWidth;
    const h = this.canvasHost.clientHeight;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  buildBucketScene() {
    if (this.bucketGroup) {
      this.scene.remove(this.bucketGroup);
      disposeObjectTree(this.bucketGroup);
    }

    this.bucketGroup = new THREE.Group();
    this.bucketGroup.name = 'IdentityBucket_0_90cm';
    this.soilHorizons = [];

    const soilTex = createOrganicSoilTexture();
    // 4 stratigraphic horizons: 0-15, 15-30, 30-60, 60-90 cm (1 unit = 1m)
    const horizons = [
      { id: '0_15', top: 0.00, height: 0.15, pbrHex: '#4f3a29', factor: 1.0 },
      { id: '15_30', top: -0.15, height: 0.15, pbrHex: '#5c4430', factor: 0.94 },
      { id: '30_60', top: -0.30, height: 0.30, pbrHex: '#6c513a', factor: 0.88 },
      { id: '60_90', top: -0.60, height: 0.30, pbrHex: '#765b44', factor: 0.82 }
    ];

    horizons.forEach((hz) => {
      const geo = new THREE.BoxGeometry(0.92, hz.height - 0.003, 0.92);
      const mat = new THREE.MeshStandardMaterial({
        name: `MAT_SOIL_${hz.id}`,
        map: soilTex,
        color: new THREE.Color(hz.pbrHex),
        roughness: 0.85,
        metalness: 0.02,
        transparent: true,
        opacity: 0.78
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.name = `SoilHorizon_${hz.id}`;
      mesh.position.y = hz.top - hz.height * 0.5;
      mesh.receiveShadow = true;
      this.bucketGroup.add(mesh);
      this.soilHorizons.push({ ...hz, mesh, mat });
    });

    // Dark graphite bevel frame around the 0-90 cm prism
    const frameGeo = new THREE.BoxGeometry(0.945, 0.905, 0.945);
    const edges = new THREE.EdgesGeometry(frameGeo);
    const frameLines = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color: 0x3b424d })
    );
    frameLines.position.y = -0.45;
    this.bucketGroup.add(frameLines);
    frameGeo.dispose();

    // Base plinth under the bucket
    const plinthGeo = new THREE.BoxGeometry(1.06, 0.04, 1.06);
    const plinthMat = new THREE.MeshStandardMaterial({ color: 0x1e2329, roughness: 0.7, metalness: 0.15 });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = -0.92;
    plinth.receiveShadow = true;
    this.bucketGroup.add(plinth);

    // 25 cm plow-pan compaction plane indicator
    const panGeo = new THREE.BoxGeometry(0.94, 0.012, 0.94);
    const panMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.55 });
    this.plowPanLine = new THREE.Mesh(panGeo, panMat);
    this.plowPanLine.position.y = -0.25;
    this.plowPanLine.visible = this.compaction25cm;
    this.bucketGroup.add(this.plowPanLine);

    // Transpiration Lagrangian Plume (60 FPS)
    if (this.plumeSystem) this.plumeSystem.dispose();
    this.plumeSystem = new TranspirationPlumeSystem(48);
    this.bucketGroup.add(this.plumeSystem.points);

    this.scene.add(this.bucketGroup);
    this.updateSoilVisuals();
  }

  rebuildRoots() {
    if (!this.bucketGroup) return;
    if (this.rootSystemGroup) {
      this.bucketGroup.remove(this.rootSystemGroup);
      disposeObjectTree(this.rootSystemGroup);
      this.rootSystemGroup = null;
    }
    const profile = (this.activeCategory && this.activeCategory.rootProfile) || {};
    this.rootSystemGroup = buildRootSystem(profile, this.compaction25cm);
    this.bucketGroup.add(this.rootSystemGroup);
    if (this.plowPanLine) this.plowPanLine.visible = this.compaction25cm;
  }

  async selectCategory(catId) {
    const cat = (this.catalog?.categories || []).find(c => c.id === catId);
    if (!cat) return;
    this.activeCategory = cat;
    this.customGlbUrl = null;
    this.customGlbName = null;
    this.manualMeshHooks = null;

    if (cat.defaults) {
      this.params = { ...this.params, ...cat.defaults };
      this.syncSlidersFromParams();
    }

    this.rebuildRoots();
    await this.loadPlantAsset();
  }

  async loadPlantAsset() {
    if (!this.bucketGroup) return;
    if (this.plantGroup) {
      this.bucketGroup.remove(this.plantGroup);
      disposeObjectTree(this.plantGroup);
      this.plantGroup = null;
    }

    const urlToLoad = this.customGlbUrl || (this.activeCategory && this.activeCategory.glbUrl);
    if (urlToLoad) {
      try {
        const gltf = await this.gltfLoader.loadAsync(urlToLoad);
        const root = gltf.scene;
        // Normalize size & anchor ground pivot at (0, 0, 0)
        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const targetH = this.activeCategory?.id === 'forestal_borde' ? 1.45 : 0.95;
        const normScale = (targetH / maxDim) * (this.activeCategory?.scale || 1.0);
        root.scale.setScalar(normScale);

        const scaledBox = new THREE.Box3().setFromObject(root);
        const center = new THREE.Vector3();
        scaledBox.getCenter(center);
        root.position.set(-center.x, -scaledBox.min.y, -center.z);
        root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
        this.plantGroup = new THREE.Group();
        this.plantGroup.add(root);
      } catch (err) {
        console.warn('Error cargando GLB, usando respaldo procedural:', err);
        this.plantGroup = BotanicalMeshFactory.createPlant(this.activeCategory?.id || 'herbacea_exigente');
      }
    } else {
      this.plantGroup = BotanicalMeshFactory.createPlant(this.activeCategory?.id || 'herbacea_exigente');
    }

    this.bucketGroup.add(this.plantGroup);
    this.applyAdapterAndAudit();
  }

  applyAdapterAndAudit() {
    if (!this.plantGroup) return;
    const hooks = this.activeCategory?.material_hooks || ['Leaves', 'Leaf', 'Foliage', 'Green'];
    const result = this.adapter.attach(this.plantGroup, hooks, this.manualMeshHooks);
    this.adapter.setParams(this.params);
    this.updateSoilVisuals();
    this.renderMeshInspector(result.inspection);
    this.renderAuditTrafficLights(result);
  }

  updateSoilVisuals() {
    if (!this.soilHorizons.length) return;
    const vikCol = sampleVikColor(this.params.psiKpa);
    const moistureDarken = THREE.MathUtils.clamp(1.0 - (-this.params.psiKpa / 140) * 0.35, 0.55, 1.0);

    this.soilHorizons.forEach((hz) => {
      if (this.soilMode === 'vik') {
        hz.mat.color.copy(vikCol).multiplyScalar(hz.factor);
        hz.mat.roughness = 0.55;
        hz.mat.opacity = 0.84;
      } else {
        const base = new THREE.Color(hz.pbrHex);
        // Wetter soil is darker and slightly glossier
        const wetScale = THREE.MathUtils.clamp(0.68 + (-this.params.psiKpa / 120) * 0.45, 0.65, 1.15);
        hz.mat.color.copy(base).multiplyScalar(wetScale * (0.9 + moistureDarken * 0.1));
        hz.mat.roughness = THREE.MathUtils.clamp(0.55 + (-this.params.psiKpa / 120) * 0.38, 0.52, 0.95);
        hz.mat.opacity = 0.76;
      }
    });

    const vikLabel = document.getElementById('srVikBadge');
    if (vikLabel) {
      vikLabel.style.background = `#${vikCol.getHexString()}`;
      vikLabel.textContent = `${this.params.psiKpa} kPa`;
      vikLabel.style.color = this.params.psiKpa >= -35 && this.params.psiKpa <= -15 ? '#1e1e2e' : '#ffffff';
    }
  }

  renderMeshInspector(inspection) {
    const host = document.getElementById('srMeshList');
    if (!host) return;
    if (!inspection || inspection.length === 0) {
      host.innerHTML = '<div class="text-[10.5px] vsd-muted">Sin sub-mallas detectadas.</div>';
      return;
    }
    host.innerHTML = inspection.map((m) => `
      <label class="flex items-center justify-between gap-2 px-2 py-1 rounded text-[10.5px] font-mono cursor-pointer hover:bg-black/5">
        <span class="flex items-center gap-1.5 truncate">
          <input type="checkbox" class="sr-mesh-hook accent-emerald-600" data-mesh="${m.meshName.replace(/"/g, '&quot;')}" ${m.isFoliage ? 'checked' : ''}>
          <span class="truncate" title="${m.meshName}">${m.meshName}</span>
        </span>
        <span class="text-[9.5px] px-1.5 py-0.5 rounded ${m.isFoliage ? 'vsd-ok font-semibold' : 'vsd-muted'}" style="border:1px solid var(--line);">
          ${m.isFoliage ? 'MAT_FOLIAGE' : 'Estructura'}
        </span>
      </label>
    `).join('');

    host.querySelectorAll('.sr-mesh-hook').forEach((cb) => {
      cb.addEventListener('change', () => {
        const nextSet = new Set();
        host.querySelectorAll('.sr-mesh-hook:checked').forEach((el) => nextSet.add(el.getAttribute('data-mesh')));
        this.manualMeshHooks = nextSet;
        this.applyAdapterAndAudit();
      });
    });
  }

  renderAuditTrafficLights(attachResult) {
    const geomAudit = PhysiologyShaderAdapter.auditGeometry(this.plantGroup);

    // AUD-05: Geometría
    const aud05 = document.getElementById('srAud05');
    if (aud05) {
      const pass = geomAudit.withinBudget && geomAudit.forbiddenPrimitives.length === 0;
      aud05.style.borderColor = pass ? 'var(--ok)' : 'var(--danger)';
      aud05.style.background = pass ? 'var(--ok-soft)' : 'var(--danger-soft)';
      aud05.innerHTML = `
        <div class="flex items-center justify-between font-mono text-[10.5px] font-semibold" style="color:${pass ? 'var(--ok)' : 'var(--danger)'};">
          <span>AUD-05 · Geometría</span>
          <span>${pass ? 'PASA' : 'FALLA'}</span>
        </div>
        <div class="text-[10.5px] font-mono mt-0.5">${geomAudit.triangles.toLocaleString()} / 5,000 triángulos ${geomAudit.forbiddenPrimitives.length ? '· ⚠️ Primitiva prohibida' : '· Orgánico OK'}</div>
      `;
    }

    // AUD-06: Mapeo Espectral
    const aud06 = document.getElementById('srAud06');
    if (aud06) {
      const pass = attachResult.hookedCount > 0;
      aud06.style.borderColor = pass ? 'var(--ok)' : 'var(--warn)';
      aud06.style.background = pass ? 'var(--ok-soft)' : 'var(--warn-soft)';
      aud06.innerHTML = `
        <div class="flex items-center justify-between font-mono text-[10.5px] font-semibold" style="color:${pass ? 'var(--ok)' : 'var(--warn)'};">
          <span>AUD-06 · Mapeo Espectral</span>
          <span>${pass ? 'PASA' : 'REVISAR'}</span>
        </div>
        <div class="text-[10.5px] font-mono mt-0.5">${attachResult.hookedCount} sub-mallas enganchadas · 4 uniforms GLSL activos</div>
      `;
    }
  }

  updatePerfAudit() {
    const aud07 = document.getElementById('srAud07');
    if (!aud07 || !this.renderer) return;
    const info = this.renderer.info;
    const fpsOk = this.currentFps >= 45;
    const disposeNote = this.lastDisposeResult
      ? `<div class="text-[10px] mt-0.5" style="color:${this.lastDisposeResult.leaks === 0 ? 'var(--ok)' : 'var(--danger)'};">Último .dispose(): ${this.lastDisposeResult.leaks === 0 ? '0 fugas verificadas' : `⚠️ +${this.lastDisposeResult.leaks} recursos`}</div>`
      : '';

    aud07.style.borderColor = fpsOk ? 'var(--ok)' : 'var(--warn)';
    aud07.style.background = fpsOk ? 'var(--ok-soft)' : 'var(--warn-soft)';
    aud07.innerHTML = `
      <div class="flex items-center justify-between font-mono text-[10.5px] font-semibold" style="color:${fpsOk ? 'var(--ok)' : 'var(--warn)'};">
        <span>AUD-07 · GPU &amp; Memoria</span>
        <span>${this.currentFps} FPS · ${info.render.calls} draws</span>
      </div>
      <div class="text-[10.5px] font-mono mt-0.5">Geom: ${info.memory.geometries} · Tex: ${info.memory.textures}</div>
      ${disposeNote}
    `;
  }

  async runDisposeLifecycleTest() {
    if (!this.renderer || !this.bucketGroup) return;
    const beforeGeom = this.renderer.info.memory.geometries;
    const beforeTex = this.renderer.info.memory.textures;

    // Unmount entire bucket & plant and dispose strictly
    if (this.plantGroup) {
      this.bucketGroup.remove(this.plantGroup);
      disposeObjectTree(this.plantGroup);
      this.plantGroup = null;
    }
    if (this.rootSystemGroup) {
      this.bucketGroup.remove(this.rootSystemGroup);
      disposeObjectTree(this.rootSystemGroup);
      this.rootSystemGroup = null;
    }
    if (this.plumeSystem) {
      this.bucketGroup.remove(this.plumeSystem.points);
      this.plumeSystem.dispose();
      this.plumeSystem = null;
    }
    this.scene.remove(this.bucketGroup);
    disposeObjectTree(this.bucketGroup);
    this.bucketGroup = null;

    this.renderer.renderLists.dispose();
    const afterDisposeGeom = this.renderer.info.memory.geometries;
    const afterDisposeTex = this.renderer.info.memory.textures;

    this.lastDisposeResult = {
      beforeGeom,
      beforeTex,
      afterDisposeGeom,
      afterDisposeTex,
      leaks: afterDisposeGeom + afterDisposeTex
    };

    // Remount cleanly
    this.buildBucketScene();
    this.rebuildRoots();
    await this.loadPlantAsset();
    this.updatePerfAudit();
  }

  applyPreset(presetName) {
    if (presetName === 'optimo') {
      Object.assign(this.params, { ndvi: 0.78, ndre: 0.54, ndmi: 0.34, psiKpa: -25, deltaTC: -0.6 });
    } else if (presetName === 'sequia') {
      Object.assign(this.params, { ndvi: 0.42, ndre: 0.28, ndmi: -0.14, psiKpa: -110, deltaTC: 4.8 });
    } else if (presetName === 'clorosis') {
      Object.assign(this.params, { ndvi: 0.55, ndre: 0.14, ndmi: 0.20, psiKpa: -30, deltaTC: 1.4 });
    } else if (presetName === 'anoxia') {
      Object.assign(this.params, { ndvi: 0.48, ndre: 0.24, ndmi: 0.42, psiKpa: -2, deltaTC: 3.2 });
    }
    this.syncSlidersFromParams();
    this.adapter.setParams(this.params);
    this.updateSoilVisuals();
  }

  syncSlidersFromParams() {
    const map = {
      srGdd: 'gdd',
      srNdvi: 'ndvi',
      srNdre: 'ndre',
      srNdmi: 'ndmi',
      srPsi: 'psiKpa',
      srDeltaT: 'deltaTC'
    };
    Object.entries(map).forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) el.value = this.params[key];
      const lbl = document.getElementById(`${id}Val`);
      if (lbl) lbl.textContent = this.params[key];
    });
  }

  bindUI() {
    document.getElementById('srCategorySelect')?.addEventListener('change', (e) => {
      this.selectCategory(e.target.value);
    });

    document.getElementById('srSoilModePbr')?.addEventListener('click', () => {
      this.soilMode = 'pbr';
      document.getElementById('srSoilModePbr').classList.add('active');
      document.getElementById('srSoilModeVik').classList.remove('active');
      this.updateSoilVisuals();
    });
    document.getElementById('srSoilModeVik')?.addEventListener('click', () => {
      this.soilMode = 'vik';
      document.getElementById('srSoilModeVik').classList.add('active');
      document.getElementById('srSoilModePbr').classList.remove('active');
      this.updateSoilVisuals();
    });

    document.getElementById('srCompactionToggle')?.addEventListener('change', (e) => {
      this.compaction25cm = e.target.checked;
      this.rebuildRoots();
    });

    document.getElementById('srPhenologySelect')?.addEventListener('change', (e) => {
      const stage = e.target.value;
      if (stage === 'brote') this.params.gdd = 180;
      else if (stage === 'vegetativo') this.params.gdd = 650;
      else this.params.gdd = 1150;
      this.syncSlidersFromParams();
    });

    const sliders = [
      ['srGdd', 'gdd'],
      ['srNdvi', 'ndvi'],
      ['srNdre', 'ndre'],
      ['srNdmi', 'ndmi'],
      ['srPsi', 'psiKpa'],
      ['srDeltaT', 'deltaTC']
    ];
    sliders.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        this.params[key] = Number(el.value);
        const lbl = document.getElementById(`${id}Val`);
        if (lbl) lbl.textContent = el.value;
        this.adapter.setParams(this.params);
        this.updateSoilVisuals();
      });
    });

    document.querySelectorAll('[data-sr-preset]').forEach((btn) => {
      btn.addEventListener('click', () => this.applyPreset(btn.getAttribute('data-sr-preset')));
    });

    // Local .glb upload + drag-and-drop
    const fileInput = document.getElementById('srGlbInput');
    const dropZone = document.getElementById('srDropZone');
    const handleFile = (file) => {
      if (!file) return;
      if (this.customGlbUrl) URL.revokeObjectURL(this.customGlbUrl);
      this.customGlbUrl = URL.createObjectURL(file);
      this.customGlbName = file.name;
      this.manualMeshHooks = null;
      const badge = document.getElementById('srActiveAssetLabel');
      if (badge) badge.textContent = `GLB local: ${file.name}`;
      this.loadPlantAsset();
    };
    fileInput?.addEventListener('change', (e) => handleFile(e.target.files?.[0]));
    dropZone?.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.style.borderColor = 'var(--accent)'; });
    dropZone?.addEventListener('dragleave', () => { dropZone.style.borderColor = 'var(--line-strong)'; });
    dropZone?.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.style.borderColor = 'var(--line-strong)';
      handleFile(e.dataTransfer?.files?.[0]);
    });

    document.getElementById('srBtnResetProcedural')?.addEventListener('click', () => {
      if (this.customGlbUrl) URL.revokeObjectURL(this.customGlbUrl);
      this.customGlbUrl = null;
      this.customGlbName = null;
      this.manualMeshHooks = null;
      const badge = document.getElementById('srActiveAssetLabel');
      if (badge) badge.textContent = 'Respaldo Procedural Orgánico';
      this.loadPlantAsset();
    });

    document.getElementById('srBtnDisposeTest')?.addEventListener('click', () => {
      this.runDisposeLifecycleTest();
    });

    document.getElementById('srBtnExportCatalog')?.addEventListener('click', async () => {
      if (!this.catalog || !this.activeCategory) return;
      if (this.manualMeshHooks) {
        this.activeCategory.material_hooks = Array.from(this.manualMeshHooks);
      }
      this.activeCategory.defaults = { ...this.params };
      if (this.customGlbName) this.activeCategory.glbUrl = `./assets/plants/${this.customGlbName}`;

      // Trigger clean JSON download (static GitHub Pages mode)
      const blob = new Blob([JSON.stringify(this.catalog, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'cropCatalogRegistry.json';
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }

  startLoop() {
    if (this.rafId) return;
    const tick = (now) => {
      this.rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - this.lastTime) / 1000, 0.1);
      this.lastTime = now;

      this.fpsFrames++;
      this.fpsAccum += dt;
      if (this.fpsAccum >= 0.5) {
        this.currentFps = Math.round(this.fpsFrames / this.fpsAccum);
        this.fpsFrames = 0;
        this.fpsAccum = 0;
        this.updatePerfAudit();
      }

      this.adapter.update(dt);
      if (this.plumeSystem) {
        const h = this.adapter.uniforms.uCanopyScale.value * 0.95;
        this.plumeSystem.update(dt, this.adapter.uniforms.uTranspirationFlux.value, h);
      }
      if (this.controls) this.controls.update();
      if (this.renderer && this.scene && this.camera) {
        this.renderer.render(this.scene, this.camera);
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }
}

let instance = null;
window.initBotanicalShowroom = async () => {
  if (!instance) {
    instance = new BotanicalShowroomController();
    await instance.init();
  } else {
    instance.handleResize();
  }
};
