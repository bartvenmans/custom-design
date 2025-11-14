import { useState } from 'react';
import PropTypes from 'prop-types';
import ColorPickerModal from './ColorPickerModal';

const PartsPanel = ({ parts, onColorChange }) => {
  const [openPicker, setOpenPicker] = useState(null);

  const handleChipClick = (partId) => {
    setOpenPicker(partId);
  };

  const handleColorChange = (partId, newColor) => {
    onColorChange(partId, newColor);
  };

  const handleClose = () => {
    setOpenPicker(null);
  };

  const currentPart = parts.find((p) => p.id === openPicker);

  return (
    <>
      <div className="parts-panel">
        <div className="parts-panel-header">
          <h2>Parts</h2>
          <span>{parts.length} items</span>
        </div>
        <div className="parts-list-wrapper">
          {parts.length === 0 ? (
            <p className="parts-empty">
              Load a model to view individual components.
            </p>
          ) : (
            <ul className="parts-list">
              {parts.map((part) => (
                <li key={part.id} className="parts-item">
                  <div className="parts-item-info">
                    <button
                      type="button"
                      className="color-chip-button"
                      onClick={() => handleChipClick(part.id)}
                      aria-label={`Change color for ${part.name}`}
                    >
                      <div className="color-chip" style={{ background: part.color }} />
                    </button>
                    <div>
                      <p className="part-name">{part.name}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {currentPart && (
        <ColorPickerModal
          isOpen={!!openPicker}
          color={currentPart.color}
          onClose={handleClose}
          onChange={(newColor) => handleColorChange(currentPart.id, newColor)}
          partName={currentPart.name}
        />
      )}
    </>
  );
};

PartsPanel.propTypes = {
  parts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
      meshes: PropTypes.array,
    }),
  ),
  onColorChange: PropTypes.func.isRequired,
};

PartsPanel.defaultProps = {
  parts: [],
};

export default PartsPanel;

