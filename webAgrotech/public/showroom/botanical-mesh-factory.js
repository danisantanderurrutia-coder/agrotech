import * as THREE from 'three';

const GOLDEN_ANGLE = (137.5 * Math.PI) / 180;

/**
 * Generates a 512x512 procedural Alpha-Cutout Botanical Leaf Card texture
 * with organic silhouette, midrib, lateral veins and crisp alpha channel.
 */
export function createBotanicalLeafTexture(variant = 'broad') {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const cx = size * 0.5;
  ctx.save();

  // Organic leaf silhouette
  ctx.beginPath();
  if (variant === 'lanceolate') {
    // Slender eucalyptus / willow leaf
    ctx.moveTo(cx, size * 0.94);
    ctx.bezierCurveTo(cx - 70, size * 0.72, cx - 58, size * 0.30, cx, size * 0.05);
    ctx.bezierCurveTo(cx + 58, size * 0.30, cx + 70, size * 0.72, cx, size * 0.94);
  } else if (variant === 'fern') {
    // Pinnate frond silhouette for sotobosque
    ctx.moveTo(cx, size * 0.95);
    const steps = 9;
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      const y = size * (0.90 - t * 0.80);
      const w = Math.sin((t * 0.88 + 0.1) * Math.PI) * 145;
      ctx.lineTo(cx - w, y - 10);
      ctx.lineTo(cx - w * 0.25, y - 24);
    }
    ctx.lineTo(cx, size * 0.05);
    for (let i = steps - 1; i >= 0; i--) {
      const t = i / steps;
      const y = size * (0.90 - t * 0.80);
      const w = Math.sin((t * 0.88 + 0.1) * Math.PI) * 145;
      ctx.lineTo(cx + w * 0.25, y - 24);
      ctx.lineTo(cx + w, y - 10);
    }
    ctx.closePath();
  } else {
    // Broad organic serrated/ovate leaf (herbaceous, legume, hazelnut)
    ctx.moveTo(cx, size * 0.94);
    ctx.bezierCurveTo(cx - 175, size * 0.82, cx - 185, size * 0.34, cx, size * 0.06);
    ctx.bezierCurveTo(cx + 185, size * 0.34, cx + 175, size * 0.82, cx, size * 0.94);
  }
  ctx.closePath();

  // Base chlorophyll gradient (kept neutral-green so uChlorophyllShift can tint cleanly)
  const grad = ctx.createLinearGradient(cx, size * 0.94, cx, size * 0.06);
  grad.addColorStop(0, '#365e32');
  grad.addColorStop(0.55, '#4b7d42');
  grad.addColorStop(1, '#689954');
  ctx.fillStyle = grad;
  ctx.fill();

  // Subtle leaf margin highlight
  ctx.strokeStyle = 'rgba(180, 220, 140, 0.35)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Midrib & lateral veins
  ctx.clip();
  ctx.strokeStyle = 'rgba(176, 214, 132, 0.55)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, size * 0.95);
  ctx.quadraticCurveTo(cx + 4, size * 0.50, cx, size * 0.08);
  ctx.stroke();

  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(176, 214, 132, 0.38)';
  const veinCount = variant === 'lanceolate' ? 8 : 6;
  for (let i = 1; i <= veinCount; i++) {
    const t = i / (veinCount + 1);
    const y0 = size * (0.88 - t * 0.72);
    const span = (variant === 'lanceolate' ? 48 : 130) * Math.sin(t * Math.PI);
    ctx.beginPath();
    ctx.moveTo(cx, y0);
    ctx.quadraticCurveTo(cx - span * 0.55, y0 - 14, cx - span, y0 - 34);
    ctx.moveTo(cx, y0);
    ctx.quadraticCurveTo(cx + span * 0.55, y0 - 14, cx + span, y0 - 34);
    ctx.stroke();
  }

  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a curved PlaneGeometry leaf card anchored at its petiole (0, 0, 0)
 * extending along +Z and arching gently downward for natural silhouette.
 */
function createCurvedLeafGeometry(width = 0.22, length = 0.32, arch = 0.05) {
  const geo = new THREE.PlaneGeometry(width, length, 2, 3);
  // Shift so petiole base is at (0, 0, 0) and tip is at z = +length
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0, length * 0.5);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const t = Math.max(0, Math.min(1, z / length));
    // Gentle upward lift near base then graceful arch toward tip + slight V-fold
    const yArch = Math.sin(t * Math.PI) * arch - t * t * arch * 0.65;
    const vFold = Math.abs(x) * 0.18;
    pos.setY(i, yArch + vFold);
  }
  geo.computeVertexNormals();
  return geo;
}

function createStemTube(points, radiusStart, radiusEnd, tubularSegments = 10, radialSegments = 5) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, tubularSegments, radiusStart, radialSegments, false);
  // Taper radius along the curve so stems are organic, never rigid cylinders
  const pos = geo.attributes.position;
  const ringSize = radialSegments + 1;
  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const center = curve.getPointAt(t);
    const scale = 1 - t * (1 - radiusEnd / Math.max(radiusStart, 0.0001));
    for (let j = 0; j < ringSize; j++) {
      const idx = i * ringSize + j;
      if (idx >= pos.count) continue;
      pos.setXYZ(
        idx,
        center.x + (pos.getX(idx) - center.x) * scale,
        center.y + (pos.getY(idx) - center.y) * scale,
        center.z + (pos.getZ(idx) - center.z) * scale
      );
    }
  }
  geo.computeVertexNormals();
  return { curve, geo };
}

/**
 * BotanicalMeshFactory
 * Generates procedural organic plants (zero spheres/cones/cylinders)
 * anchored at (0, 0, 0) with named sub-meshes (`Leaves_*`, `Stem_*`)
 * so PhysiologyShaderAdapter binds automatically.
 */
export class BotanicalMeshFactory {
  static createPlant(categoryId) {
    const group = new THREE.Group();
    group.name = `BotanicalProcedural_${categoryId}`;

    const leafVariant = categoryId === 'forestal_borde'
      ? 'lanceolate'
      : categoryId === 'sotobosque_sombra'
        ? 'fern'
        : 'broad';

    const leafTex = createBotanicalLeafTexture(leafVariant);
    const foliageMat = new THREE.MeshStandardMaterial({
      name: 'MAT_FOLIAGE',
      map: leafTex,
      alphaTest: 0.42,
      side: THREE.DoubleSide,
      roughness: 0.62,
      metalness: 0.02
    });

    const stemMat = new THREE.MeshStandardMaterial({
      name: 'MAT_STEM_WOOD',
      color: categoryId === 'lenosa_frutal' || categoryId === 'forestal_borde' || categoryId === 'sotobosque_sombra'
        ? 0x5b4636
        : 0x4c6b3c,
      roughness: 0.88,
      metalness: 0.0
    });

    if (categoryId === 'sotobosque_sombra') {
      this._buildSotobosque(group, stemMat, foliageMat);
    } else if (categoryId === 'leguminosa_cobertura') {
      this._buildLeguminosa(group, stemMat, foliageMat);
    } else if (categoryId === 'lenosa_frutal') {
      this._buildLenosaFrutal(group, stemMat, foliageMat);
    } else if (categoryId === 'forestal_borde') {
      this._buildForestalBorde(group, stemMat, foliageMat);
    } else {
      this._buildHerbacea(group, stemMat, foliageMat);
    }

    group.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    return group;
  }

  static _addLeafRing(group, anchorPos, count, leafW, leafL, arch, pitchBase, foliageMat, idxOffset = 0) {
    const leafGeo = createCurvedLeafGeometry(leafW, leafL, arch);
    for (let i = 0; i < count; i++) {
      const leaf = new THREE.Mesh(leafGeo, foliageMat);
      leaf.name = `Leaves_Card_${idxOffset}_${i}`;
      leaf.position.copy(anchorPos);
      leaf.rotation.order = 'YXZ';
      leaf.rotation.y = (idxOffset + i) * GOLDEN_ANGLE;
      leaf.rotation.x = pitchBase + ((i % 3) - 1) * 0.14;
      leaf.rotation.z = ((i % 2 === 0 ? 1 : -1) * 0.08);
      group.add(leaf);
    }
  }

  static _buildHerbacea(group, stemMat, foliageMat) {
    const mainPts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.03, 0.28, 0.02),
      new THREE.Vector3(-0.02, 0.62, -0.02),
      new THREE.Vector3(0.02, 0.96, 0.01)
    ];
    const { curve, geo } = createStemTube(mainPts, 0.024, 0.008, 12, 5);
    const stem = new THREE.Mesh(geo, stemMat);
    stem.name = 'Stem_Main';
    group.add(stem);

    // Phyllotaxis lateral shoots + leaf cards
    const levels = 7;
    for (let i = 1; i <= levels; i++) {
      const t = 0.18 + (i / (levels + 0.5)) * 0.78;
      const origin = curve.getPointAt(t);
      const angle = i * GOLDEN_ANGLE;
      const reach = 0.18 * (1.15 - t * 0.55);
      const tip = new THREE.Vector3(
        origin.x + Math.cos(angle) * reach,
        origin.y + 0.07,
        origin.z + Math.sin(angle) * reach
      );
      const { geo: brGeo } = createStemTube([origin, tip], 0.010, 0.004, 5, 4);
      const branch = new THREE.Mesh(brGeo, stemMat);
      branch.name = `Stem_Branch_${i}`;
      group.add(branch);

      this._addLeafRing(group, tip, 3, 0.18, 0.25, 0.045, 0.28, foliageMat, i * 3);
    }
  }

  static _buildLeguminosa(group, stemMat, foliageMat) {
    const runners = 4;
    for (let r = 0; r < runners; r++) {
      const a = r * GOLDEN_ANGLE + 0.3;
      const pts = [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(Math.cos(a) * 0.14, 0.16, Math.sin(a) * 0.14),
        new THREE.Vector3(Math.cos(a + 0.25) * 0.28, 0.28, Math.sin(a + 0.25) * 0.28),
        new THREE.Vector3(Math.cos(a + 0.4) * 0.36, 0.36, Math.sin(a + 0.4) * 0.36)
      ];
      const { curve, geo } = createStemTube(pts, 0.013, 0.004, 8, 4);
      const stem = new THREE.Mesh(geo, stemMat);
      stem.name = `Stem_Runner_${r}`;
      group.add(stem);

      [0.38, 0.68, 0.96].forEach((t, idx) => {
        const p = curve.getPointAt(t);
        this._addLeafRing(group, p, 3, 0.13, 0.18, 0.03, 0.18, foliageMat, r * 10 + idx);
      });
    }
  }

  static _buildLenosaFrutal(group, stemMat, foliageMat) {
    // Multistem hazelnut / fruit tree architecture
    const trunks = 3;
    for (let k = 0; k < trunks; k++) {
      const a = (k * Math.PI * 2) / trunks + 0.2;
      const pts = [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(Math.cos(a) * 0.06, 0.32, Math.sin(a) * 0.06),
        new THREE.Vector3(Math.cos(a) * 0.18, 0.72, Math.sin(a) * 0.18),
        new THREE.Vector3(Math.cos(a) * 0.26, 1.05, Math.sin(a) * 0.26)
      ];
      const { curve, geo } = createStemTube(pts, 0.032, 0.011, 10, 5);
      const trunk = new THREE.Mesh(geo, stemMat);
      trunk.name = `Stem_Trunk_${k}`;
      group.add(trunk);

      for (let b = 0; b < 3; b++) {
        const t = 0.52 + b * 0.22;
        const p0 = curve.getPointAt(t);
        const ba = a + (b - 1) * 0.95;
        const p1 = new THREE.Vector3(
          p0.x + Math.cos(ba) * 0.24,
          p0.y + 0.16,
          p0.z + Math.sin(ba) * 0.24
        );
        const { geo: bGeo } = createStemTube([p0, p1], 0.014, 0.005, 5, 4);
        const br = new THREE.Mesh(bGeo, stemMat);
        br.name = `Stem_Limb_${k}_${b}`;
        group.add(br);
        this._addLeafRing(group, p1, 4, 0.20, 0.26, 0.05, 0.22, foliageMat, k * 12 + b * 4);
      }
    }
  }

  static _buildForestalBorde(group, stemMat, foliageMat) {
    const pts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.02, 0.45, -0.01),
      new THREE.Vector3(-0.02, 0.95, 0.02),
      new THREE.Vector3(0.01, 1.42, 0)
    ];
    const { curve, geo } = createStemTube(pts, 0.042, 0.010, 12, 5);
    const trunk = new THREE.Mesh(geo, stemMat);
    trunk.name = 'Stem_Forestal_Main';
    group.add(trunk);

    for (let i = 0; i < 6; i++) {
      const t = 0.45 + (i / 6) * 0.52;
      const p0 = curve.getPointAt(t);
      const a = i * GOLDEN_ANGLE;
      const reach = 0.28 * (1.1 - (t - 0.45) * 0.7);
      const p1 = new THREE.Vector3(
        p0.x + Math.cos(a) * reach,
        p0.y + 0.10,
        p0.z + Math.sin(a) * reach
      );
      const { geo: bGeo } = createStemTube([p0, p1], 0.013, 0.004, 5, 4);
      const br = new THREE.Mesh(bGeo, stemMat);
      br.name = `Stem_Forestal_Branch_${i}`;
      group.add(br);
      // Pendulous lanceolate foliage
      this._addLeafRing(group, p1, 4, 0.12, 0.34, 0.07, 0.55, foliageMat, i * 4);
    }
  }

  static _buildSotobosque(group, stemMat, foliageMat) {
    // Organic inoculated timber log + understory fern fronds
    const logPts = [
      new THREE.Vector3(-0.32, 0.07, 0.06),
      new THREE.Vector3(0.0, 0.09, 0.0),
      new THREE.Vector3(0.34, 0.06, -0.05)
    ];
    const { curve, geo } = createStemTube(logPts, 0.065, 0.055, 10, 6);
    const logMesh = new THREE.Mesh(geo, stemMat);
    logMesh.name = 'Stem_Inoculated_Log';
    group.add(logMesh);

    // Organic shiitake caps along log using curved lathe profile (never raw spheres)
    const capMat = new THREE.MeshStandardMaterial({
      name: 'MAT_SHIITAKE_CAP',
      color: 0x8a6443,
      roughness: 0.75
    });
    const capProfile = [
      new THREE.Vector2(0.0, 0.022),
      new THREE.Vector2(0.022, 0.020),
      new THREE.Vector2(0.044, 0.008),
      new THREE.Vector2(0.050, 0.0)
    ];
    const capGeo = new THREE.LatheGeometry(capProfile, 10);
    [0.24, 0.45, 0.66, 0.80].forEach((t, i) => {
      const p = curve.getPointAt(t);
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.name = `Fungi_Cap_${i}`;
      cap.position.set(p.x, p.y + 0.065, p.z + (i % 2 === 0 ? 0.03 : -0.03));
      cap.rotation.z = (i % 2 === 0 ? -0.25 : 0.25);
      group.add(cap);
    });

    // Surrounding understory fern fronds
    this._addLeafRing(group, new THREE.Vector3(-0.14, 0.02, -0.14), 5, 0.22, 0.36, 0.08, 0.35, foliageMat, 1);
    this._addLeafRing(group, new THREE.Vector3(0.16, 0.02, 0.14), 4, 0.20, 0.32, 0.07, 0.38, foliageMat, 6);
  }
}

/**
 * Generates branched fine roots inside the 0-90 cm soil bucket.
 * When `compactionAt25cm` is true, roots bend horizontally into an "L" at 25 cm depth.
 */
export function buildRootSystem(rootProfile = {}, compactionAt25cm = false) {
  const group = new THREE.Group();
  group.name = 'ProceduralRootSystem';

  const rootMat = new THREE.MeshStandardMaterial({
    name: 'MAT_ROOTS',
    color: 0xd8c39e,
    roughness: 0.85,
    metalness: 0.0
  });

  // Bucket height is 0.90 units (1 unit = 1 meter -> 0 to -0.90)
  const deepWeight = (rootProfile['30_60'] || 0) + (rootProfile['60_90'] || 0);
  const maxDepth = deepWeight > 0.2 ? 0.78 : 0.52;
  const plowPanY = -0.25;

  const primaryCount = 7;
  for (let i = 0; i < primaryCount; i++) {
    const a = i * GOLDEN_ANGLE;
    const spread = 0.12 + (i % 3) * 0.07;
    const targetDepth = compactionAt25cm ? plowPanY : -maxDepth * (0.6 + (i % 3) * 0.16);

    const pts = [new THREE.Vector3(0, -0.01, 0)];
    if (compactionAt25cm) {
      pts.push(new THREE.Vector3(Math.cos(a) * spread * 0.45, -0.14, Math.sin(a) * spread * 0.45));
      pts.push(new THREE.Vector3(Math.cos(a) * spread * 0.85, plowPanY + 0.01, Math.sin(a) * spread * 0.85));
      // Sharp L-turn along compacted plow pan at 25 cm
      pts.push(new THREE.Vector3(Math.cos(a + 0.18) * (spread + 0.22), plowPanY, Math.sin(a + 0.18) * (spread + 0.22)));
    } else {
      pts.push(new THREE.Vector3(Math.cos(a) * spread * 0.5, targetDepth * 0.38, Math.sin(a) * spread * 0.5));
      pts.push(new THREE.Vector3(Math.cos(a + 0.2) * spread, targetDepth * 0.72, Math.sin(a + 0.2) * spread));
      pts.push(new THREE.Vector3(Math.cos(a - 0.15) * (spread * 1.15), targetDepth, Math.sin(a - 0.15) * (spread * 1.15)));
    }

    const { curve, geo } = createStemTube(pts, 0.011, 0.0025, 8, 4);
    const rootMesh = new THREE.Mesh(geo, rootMat);
    rootMesh.name = `Root_Primary_${i}`;
    group.add(rootMesh);

    // Fine lateral rootlets
    [0.45, 0.75].forEach((t, j) => {
      const p0 = curve.getPointAt(t);
      const la = a + (j === 0 ? 0.9 : -0.9);
      const p1 = new THREE.Vector3(
        p0.x + Math.cos(la) * 0.10,
        compactionAt25cm ? Math.max(plowPanY, p0.y - 0.02) : p0.y - 0.07,
        p0.z + Math.sin(la) * 0.10
      );
      const { geo: latGeo } = createStemTube([p0, p1], 0.0045, 0.0015, 4, 3);
      const lat = new THREE.Mesh(latGeo, rootMat);
      lat.name = `Root_Lateral_${i}_${j}`;
      group.add(lat);
    });
  }

  return group;
}
