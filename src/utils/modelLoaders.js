import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';
import * as THREE from 'three';

const gltfLoader = new GLTFLoader();
const objLoader = new OBJLoader();
const stlLoader = new STLLoader();

const normalizeExtension = (name = '') =>
  name.split('.').pop()?.toLowerCase() ?? '';

const loadWithLoader = (loader, url) =>
  new Promise((resolve, reject) => {
    loader.load(
      url,
      (result) => resolve(result),
      undefined,
      (err) => reject(err),
    );
  });

const ensureObject3D = (payload, ext) => {
  if (payload?.isObject3D) {
    return payload;
  }

  if (payload?.scene) {
    return payload.scene;
  }

  if (payload?.scenes?.length) {
    return payload.scenes[0];
  }

  if (ext === 'stl' && payload) {
    const geometry = payload.isBufferGeometry ? payload : payload?.geometry;
    if (!geometry) {
      return null;
    }
    const material = new THREE.MeshStandardMaterial({
      color: '#d1d5db',
      metalness: 0.1,
      roughness: 0.6,
    });
    return new THREE.Mesh(geometry, material);
  }

  return null;
};

export const loadModelFromFile = async (file) => {
  const extension = normalizeExtension(file?.name);
  if (!extension) {
    throw new Error('The selected file is missing an extension.');
  }

  const blobUrl = URL.createObjectURL(file);
  try {
    const scene = await loadModelFromUrl(blobUrl, extension);
    scene.name = file.name;
    return scene;
  } finally {
    URL.revokeObjectURL(blobUrl);
  }
};

export const loadModelFromUrl = async (url, forceExtension) => {
  const extension = normalizeExtension(forceExtension ?? url);

  let payload;
  if (extension === 'glb' || extension === 'gltf') {
    payload = await loadWithLoader(gltfLoader, url);
  } else if (extension === 'obj') {
    payload = await loadWithLoader(objLoader, url);
  } else if (extension === 'stl') {
    payload = await loadWithLoader(stlLoader, url);
  } else {
    throw new Error('Unsupported file format. Use GLB/GLTF/OBJ/STL.');
  }

  const scene = ensureObject3D(payload, extension);
  if (!scene) {
    throw new Error('Unable to parse this model.');
  }
  return scene;
};

