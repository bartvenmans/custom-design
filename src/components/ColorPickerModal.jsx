import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

const ColorPickerModal = ({ isOpen, color, onClose, onChange, partName }) => {
  const [localColor, setLocalColor] = useState(color);
  const modalRef = useRef(null);

  useEffect(() => {
    setLocalColor(color);
  }, [color]);

  useEffect(() => {
    if (isOpen) {
      const handleClickOutside = (event) => {
        if (modalRef.current && !modalRef.current.contains(event.target)) {
          onClose();
        }
      };

      const handleEscape = (event) => {
        if (event.key === 'Escape') {
          onClose();
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleEscape);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleColorChange = (newColor) => {
    setLocalColor(newColor);
    onChange(newColor);
  };

  const handleHexChange = (event) => {
    const hex = event.target.value;
    if (/^#[0-9A-Fa-f]{0,6}$/.test(hex)) {
      if (hex.length === 7) {
        handleColorChange(hex);
      } else {
        setLocalColor(hex);
      }
    }
  };

  return (
    <div className="color-picker-overlay">
      <div className="color-picker-modal" ref={modalRef}>
        <div className="color-picker-header">
          <h3>Pick color for {partName}</h3>
          <button
            type="button"
            className="color-picker-close"
            onClick={onClose}
            aria-label="Close color picker"
          >
            ×
          </button>
        </div>
        <div className="color-picker-content">
          <div className="color-picker-preview">
            <div
              className="color-picker-preview-box"
              style={{ background: localColor }}
            />
            <div className="color-picker-hex">
              <label htmlFor="hex-input">Hex:</label>
              <input
                id="hex-input"
                type="text"
                value={localColor.toUpperCase()}
                onChange={handleHexChange}
                className="color-picker-hex-input"
                placeholder="#000000"
              />
            </div>
          </div>
          <input
            type="color"
            value={localColor}
            onChange={(e) => handleColorChange(e.target.value)}
            className="color-picker-native"
          />
        </div>
        <div className="color-picker-footer">
          <button
            type="button"
            className="ghost-btn"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className="primary-btn"
            onClick={() => {
              onChange(localColor);
              onClose();
            }}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

ColorPickerModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  color: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
  onChange: PropTypes.func.isRequired,
  partName: PropTypes.string.isRequired,
};

export default ColorPickerModal;

