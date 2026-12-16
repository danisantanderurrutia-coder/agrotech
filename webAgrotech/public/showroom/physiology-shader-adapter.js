import * as THREE from 'three';

const DEFAULT_HOOKS = ['Leaves', 'Leaf', 'Foliage', 'Green', 'MAT_FOLIAGE'];

/**
 * PhysiologyShaderAdapter
 * Inspects any loaded .glb or procedural plant, detects foliage sub-meshes via
 * `material_hooks` (or user overrides), and injects live physiological uniforms
 * via Material.onBeforeCompile without touching trunks, stems or fruits.
 */
export class PhysiologyShaderAdapter {
  constructor() {
    this.uniforms = {
      uCanopyScale: { value: 1.0 },
      uChlorophyllShift: { value: 0.2 },
      uWiltingBend: { value: 0.0 },
      uTranspirationFlux: { value: 0.5 },
      uTime: { value: 0.0 }
    };
    this.hookedMaterials = new Set();
    this.hookedMeshes = [];
  }

  inspectMeshes(root, hooks = DEFAULT_HOOKS, manualOverrides = null) {
    const normalizedHooks = (hooks && hooks.length ? hooks : DEFAULT_HOOKS).map(h => h.toLowerCase());
    const list = [];
    let idx = 0;

    root.traverse((obj) => {
      if (!obj.isMesh) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      const matNames = mats.map(m => (m && m.name) || '').filter(Boolean);
      const meshName = obj.name || `Mesh_${idx}`;

      const autoMatched = normalizedHooks.some(h =>
        meshName.toLowerCase().includes(h) || matNames.some(mn => mn.toLowerCase().includes(h))
      );

      const isFoliage = manualOverrides instanceof Set
        ? manualOverrides.has(meshName)
        : autoMatched;

      list.push({
        index: idx,
        meshName,
        materialNames: matNames,
        autoMatched,
        isFoliage,
        mesh: obj
      });
      idx++;
    });

    return list;
  }

  attach(root, hooks = DEFAULT_HOOKS, manualOverrides = null) {
    this.hookedMaterials.clear();
    this.hookedMeshes = [];

    const inspection = this.inspectMeshes(root, hooks, manualOverrides);
    const sharedUniforms = this.uniforms;

    inspection.forEach((item) => {
      if (!item.isFoliage) return;
      this.hookedMeshes.push(item.meshName);

      const mats = Array.isArray(item.mesh.material) ? item.mesh.material : [item.mesh.material];
      mats.forEach((mat) => {
        if (!mat || this.hookedMaterials.has(mat)) return;
        this.hookedMaterials.add(mat);

        const prevKey = mat.customProgramCacheKey ? mat.customProgramCacheKey() : '';
        mat.customProgramCacheKey = () => `${prevKey}_agritwin_phys_v1`;

        mat.onBeforeCompile = (shader) => {
          shader.uniforms.uCanopyScale = sharedUniforms.uCanopyScale;
          shader.uniforms.uChlorophyllShift = sharedUniforms.uChlorophyllShift;
          shader.uniforms.uWiltingBend = sharedUniforms.uWiltingBend;
          shader.uniforms.uTranspirationFlux = sharedUniforms.uTranspirationFlux;
          shader.uniforms.uTime = sharedUniforms.uTime;

          shader.vertexShader = `
            uniform float uCanopyScale;
            uniform float uWiltingBend;
            uniform float uTime;
            varying vec3 vWorldPosPhys;
          ` + shader.vertexShader;

          shader.vertexShader = shader.vertexShader.replace(
            '#include <begin_vertex>',
            `
            #include <begin_vertex>
            vec4 worldPrePhys = modelMatrix * vec4(transformed, 1.0);
            // uCanopyScale anchored at ground pivot (0,0,0)
            float heightFactor = clamp(worldPrePhys.y, 0.0, 2.0);
            transformed *= mix(0.65, 1.15, clamp((uCanopyScale - 0.3) / 0.9, 0.0, 1.0));
            // uWiltingBend droops upper/outer tips as matric potential falls below -60 kPa
            float radialDist = length(worldPrePhys.xz);
            float wiltMask = smoothstep(0.05, 0.85, heightFactor + radialDist * 0.6);
            transformed.y -= uWiltingBend * wiltMask * 0.24;
            transformed.xz *= 1.0 - (uWiltingBend * 0.10 * wiltMask);
            // Gentle physiological micro-breeze
            transformed.x += sin(uTime * 1.7 + worldPrePhys.z * 4.0) * 0.008 * heightFactor * (1.0 - uWiltingBend * 0.7);
            vWorldPosPhys = (modelMatrix * vec4(transformed, 1.0)).xyz;
            `
          );

          shader.fragmentShader = `
            uniform float uChlorophyllShift;
            uniform float uWiltingBend;
            varying vec3 vWorldPosPhys;
          ` + shader.fragmentShader;

          shader.fragmentShader = shader.fragmentShader.replace(
            '#include <color_fragment>',
            `
            #include <color_fragment>
            // NDRE chlorophyll shift: #264628 (healthy) -> #7C9253 (moderate) -> #C4A24A (chlorosis)
            vec3 cHealthy  = vec3(0.149, 0.275, 0.157);
            vec3 cModerate = vec3(0.486, 0.573, 0.325);
            vec3 cChlorotic = vec3(0.769, 0.635, 0.290);
            vec3 targetTint = uChlorophyllShift < 0.5
              ? mix(cHealthy, cModerate, uChlorophyllShift * 2.0)
              : mix(cModerate, cChlorotic, (uChlorophyllShift - 0.5) * 2.0);
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * targetTint * 2.15, 0.72);
            // Backlit solar translucency boost on upper canopy leaves
            float sunRim = clamp(vWorldPosPhys.y * 0.6, 0.0, 0.45) * (1.0 - uWiltingBend * 0.5);
            diffuseColor.rgb += targetTint * sunRim * 0.35;
            `
          );
        };

        mat.needsUpdate = true;
      });
    });

    return {
      totalMeshes: inspection.length,
      hookedCount: this.hookedMeshes.length,
      hookedMeshes: this.hookedMeshes,
      inspection
    };
  }

  setParams({ ndvi = 0.72, ndre = 0.46, ndmi = 0.28, psiKpa = -25, deltaTC = 0.2 }) {
    // NDVI 0.15..0.85 -> uCanopyScale 0.3..1.2
    const tNdvi = THREE.MathUtils.clamp((ndvi - 0.15) / 0.70, 0, 1);
    this.uniforms.uCanopyScale.value = 0.3 + tNdvi * 0.9;

    // NDRE 0.60..0.10 -> uChlorophyllShift 0.0 (healthy) .. 1.0 (chlorotic)
    const tNdre = THREE.MathUtils.clamp((0.60 - ndre) / 0.50, 0, 1);
    this.uniforms.uChlorophyllShift.value = tNdre;

    // Combined NDMI (-0.20..0.45) & matric potential (0..-120 kPa) -> uWiltingBend (0..1)
    const tNdmiWilt = THREE.MathUtils.clamp((0.35 - ndmi) / 0.55, 0, 1);
    const tPsiWilt = psiKpa < -60 ? THREE.MathUtils.clamp((-60 - psiKpa) / 60, 0, 1) : 0;
    this.uniforms.uWiltingBend.value = Math.max(tNdmiWilt * 0.75, tPsiWilt);

    // ΔT Foliar (-2..+6 °C) -> uTranspirationFlux (1.0..0.05); damped when wilting
    const tLst = THREE.MathUtils.clamp(1.0 - (deltaTC + 2.0) / 8.0, 0.05, 1.0);
    this.uniforms.uTranspirationFlux.value = tLst * (1.0 - this.uniforms.uWiltingBend.value * 0.85);
  }

  update(dt) {
    this.uniforms.uTime.value += dt;
  }

  static auditGeometry(root) {
    let triangles = 0;
    const forbiddenPrimitives = [];

    root.traverse((obj) => {
      if (!obj.isMesh || !obj.geometry) return;
      const g = obj.geometry;
      if (g.index) {
        triangles += g.index.count / 3;
      } else if (g.attributes.position) {
        triangles += g.attributes.position.count / 3;
      }
      const gType = g.type || '';
      if (/^(SphereGeometry|ConeGeometry|BoxGeometry)$/i.test(gType)) {
        forbiddenPrimitives.push(`${obj.name || 'Mesh'} (${gType})`);
      }
    });

    return {
      triangles: Math.round(triangles),
      withinBudget: triangles <= 5000,
      forbiddenPrimitives
    };
  }
}

/**
 * Lightweight 60 FPS Lagrangian ascending vapor trails controlled by uTranspirationFlux.
 */
export class TranspirationPlumeSystem {
  constructor(count = 48) {
    this.count = count;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.34;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = 0.25 + Math.random() * 1.1;
      positions[i * 3 + 2] = Math.sin(a) * r;
      phases[i] = Math.random();
    }

    this.phases = phases;
    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Soft radial sprite texture
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(186, 230, 253, 0.85)');
    g.addColorStop(0.5, 'rgba(125, 211, 252, 0.30)');
    g.addColorStop(1, 'rgba(125, 211, 252, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);

    this.spriteTex = new THREE.CanvasTexture(c);
    this.material = new THREE.PointsMaterial({
      size: 0.075,
      map: this.spriteTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.points.name = 'TranspirationLagrangianPlume';
  }

  update(dt, flux = 0.5, canopyHeight = 1.0) {
    this.material.opacity = THREE.MathUtils.clamp(flux * 0.72, 0.02, 0.72);
    this.material.size = 0.045 + flux * 0.045;

    const pos = this.geometry.attributes.position;
    const speed = 0.14 + flux * 0.42;

    for (let i = 0; i < this.count; i++) {
      let y = pos.getY(i) + dt * speed;
      let x = pos.getX(i) + Math.sin(this.phases[i] * 6.28 + y * 3.0) * dt * 0.06;
      let z = pos.getZ(i) + Math.cos(this.phases[i] * 6.28 + y * 2.5) * dt * 0.06;

      if (y > canopyHeight + 0.65) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * 0.28;
        x = Math.cos(a) * r;
        y = 0.18 + Math.random() * 0.25;
        z = Math.sin(a) * r;
      }
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
    this.spriteTex.dispose();
  }
}
