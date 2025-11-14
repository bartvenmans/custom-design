import { useRef, useState, useCallback } from 'react';
import PropTypes from 'prop-types';

const ACCEPTED =
  '.glb,.gltf,.obj,.stl,model/gltf-binary,model/gltf+json,model/obj,model/stl';

const ModelLoader = ({ onFileSelected, isLoading }) => {
  const inputRef = useRef(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const handleFiles = useCallback(
    (files) => {
      const file = files?.[0];
      if (file) {
        onFileSelected(file);
      }
    },
    [onFileSelected],
  );

  const onDrop = (event) => {
    event.preventDefault();
    setIsDragActive(false);
    handleFiles(event.dataTransfer.files);
  };

  const onDragOver = (event) => {
    event.preventDefault();
    if (!isDragActive) {
      setIsDragActive(true);
    }
  };

  const onDragLeave = (event) => {
    event.preventDefault();
    setIsDragActive(false);
  };

  return (
    <div className="loader-panel">
      <div
        className={`dropzone minimal ${isDragActive ? 'active' : ''}`}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
      >
        <div className="dropzone-title">Upload model</div>
        <button
          className="primary-btn"
          type="button"
          disabled={isLoading}
          onClick={() => inputRef.current?.click()}
        >
          {isLoading ? 'Loading…' : 'Select file'}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED}
          onChange={(event) => handleFiles(event.target.files)}
          style={{ display: 'none' }}
        />
      </div>
    </div>
  );
};

ModelLoader.propTypes = {
  onFileSelected: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};

export default ModelLoader;

