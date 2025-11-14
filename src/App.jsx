import { useEffect, useState } from 'react';
import { Color } from 'three';
import Canvas3D from './components/Canvas3D';
import ModelLoader from './components/ModelLoader';
import PartsPanel from './components/PartsPanel';
import { loadModelFromFile, loadModelFromUrl } from './utils/modelLoaders';
import { prepareModel } from './utils/prepareModel';

function App() {
  const [model, setModel] = useState(null);
  const [parts, setParts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    const loadDefault = async () => {
      try {
        const placeholder = await loadModelFromUrl('/example-model.glb', 'glb');
        const prepared = prepareModel(placeholder);
        setModel(prepared.model);
        setParts(prepared.parts);
      } catch (err) {
        setError(err.message ?? 'Unable to load the placeholder model.');
      } finally {
        setLoading(false);
      }
    };

    loadDefault();
  }, []);

  const handleFile = async (file) => {
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      const loaded = await loadModelFromFile(file);
      const prepared = prepareModel(loaded);
      setModel(prepared.model);
      setParts(prepared.parts);
      setResetSignal((value) => value + 1);
    } catch (err) {
      setError(err.message ?? 'Unable to read that file.');
    } finally {
      setLoading(false);
    }
  };

  const handleColorChange = (partId, color) => {
    setParts((prevParts) =>
      prevParts.map((part) => {
        if (part.id !== partId) return part;

        // Update all meshes in this part
        if (Array.isArray(part.meshes)) {
          part.meshes.forEach((mesh) => {
            if (mesh?.material?.color) {
              try {
                if (mesh.material.color instanceof Color) {
                  mesh.material.color.set(color);
                } else {
                  // Fallback: create new Color instance
                  mesh.material.color = new Color(color);
                }
              } catch (err) {
                console.warn('Failed to update color for mesh:', err);
              }
            }
          });
        }

        return { ...part, color };
      }),
    );
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Onshape → Web</p>
          <h1>3D Model Viewer</h1>
          <p className="subtitle">
            Upload GLB, GLTF, OBJ, or STL files exported from Onshape and orbit
            around them with PBR lighting.
          </p>
        </div>
        <button
          type="button"
          className="ghost-btn"
          onClick={() => setResetSignal((value) => value + 1)}
          disabled={!model}
        >
          Reset Camera
        </button>
      </header>

      <section className="uploader-row">
        <ModelLoader onFileSelected={handleFile} isLoading={loading} />
        {error && <p className="error-banner">{error}</p>}
      </section>

      <main className="layout">
        <section className="viewer">
          <Canvas3D model={model} resetSignal={resetSignal} />
          {loading && (
            <div className="loading-layer">
              <div className="spinner" />
              <p>Loading model…</p>
            </div>
          )}
        </section>

        <aside className="sidebar">
          <PartsPanel parts={parts} onColorChange={handleColorChange} />
          <div className="tips">
            <h2>Tips</h2>
            <ul>
              <li>Use Onshape’s binary GLB export for best fidelity.</li>
              <li>Supports GLB, GLTF, OBJ, and STL uploads.</li>
              <li>Drag & drop files or use the Upload button above.</li>
              <li>The viewer auto-centers and scales the model footprint.</li>
              <li>Scroll to zoom, left-drag to orbit, right-drag to pan.</li>
            </ul>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
