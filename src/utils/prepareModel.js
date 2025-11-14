import {
  Box3,
  Vector3,
  Color,
  MeshStandardMaterial,
  Object3D,
} from 'three';

const DEFAULT_COLOR = '#d6dae5';

const ensureStandardMaterial = (material) => {
  if (!material) {
    return new MeshStandardMaterial({
      color: new Color(DEFAULT_COLOR),
      metalness: 0.2,
      roughness: 0.6,
    });
  }

  const base = Array.isArray(material) ? material[0] : material;
  return base;
};

const findPartRoot = (mesh, root) => {
  let current = mesh;
  while (current.parent && current.parent !== root) {
    const parent = current.parent;
    if (parent.name && parent.name !== 'Scene') {
      return parent;
    }
    current = parent;
  }
  return mesh;
};

export const prepareModel = (source) => {
  if (!source) {
    return { model: null, parts: [] };
  }

  const root = source.clone(true);
  if (!(root instanceof Object3D)) {
    return { model: null, parts: [] };
  }

  root.rotation.set(0, 0, 0);
  root.updateMatrixWorld(true);
  root.rotateX(-Math.PI / 2);

  const box = new Box3().setFromObject(root);
  const size = new Vector3();
  const center = new Vector3();

  box.getSize(size);
  box.getCenter(center);

  root.position.sub(center);

  const maxAxis = Math.max(size.x, size.y, size.z) || 1;
  const scale = 2 / maxAxis;
  root.scale.setScalar(scale);

  const groundedBox = new Box3().setFromObject(root);
  const minY = groundedBox.min.y;
  if (Number.isFinite(minY)) {
    root.position.y -= minY;
  }

  const partsMap = new Map();
  let unnamedCount = 1;

  root.traverse((child) => {
    if (!child.isMesh) return;

    const material = ensureStandardMaterial(child.material);
    child.material = material;
    child.castShadow = true;
    child.receiveShadow = true;

    if (!material.color) {
      material.color = new Color(DEFAULT_COLOR);
    }

    // Safely extract color as hex string
    let color;
    try {
      if (material.color instanceof Color) {
        color = `#${material.color.getHexString()}`;
      } else if (typeof material.color === 'number') {
        color = `#${material.color.toString(16).padStart(6, '0')}`;
      } else {
        color = DEFAULT_COLOR;
      }
    } catch {
      color = DEFAULT_COLOR;
    }

    const partRoot = findPartRoot(child, root);
    const partId = partRoot.uuid;

    if (!partsMap.has(partId)) {
      const labelCandidates = [
        partRoot.name,
        child.name,
        `Part ${unnamedCount++}`,
      ];
      const name =
        labelCandidates.find(
          (candidate) => candidate && candidate.trim() && candidate !== 'Scene',
        ) ?? `Part ${unnamedCount++}`;

      partsMap.set(partId, {
        id: partId,
        name,
        color,
        meshes: [],
      });
    }

    const part = partsMap.get(partId);
    if (part && Array.isArray(part.meshes)) {
      part.meshes.push(child);
    }
  });

  const parts = Array.from(partsMap.values());

  // Debug: log parts count
  if (parts.length === 0) {
    console.warn('No parts found in model. Check if model contains meshes.');
  } else {
    console.log(`Found ${parts.length} parts in model`);
  }

  return { model: root, parts };
};

