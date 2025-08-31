import React, { useState } from 'react';
import { Settings, Trash2, Copy } from 'lucide-react';
import { getElementComponent } from '../utils/elementFactory.jsx';

const DraggableElement = ({
  element,
  isSelected,
  previewMode,
  onSelect,
  onUpdate,
  onDelete
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleDoubleClick = () => {
    if (!previewMode) {
      setIsEditing(true);
      onSelect();
    }
  };

  const handleBlur = () => {
    setIsEditing(false);
  };

  const handleContentChange = (newContent) => {
    onUpdate({ content: newContent });
  };

  const ElementComponent = getElementComponent(element.type);

  return (
    <div
      className={`draggable-element ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
      onDoubleClick={handleDoubleClick}
    >
      {!previewMode && (
        <div className="element-controls">
          <button
            className="control-btn"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            title="Edit Properties"
          >
            <Settings />
          </button>
          <button
            className="control-btn"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            title="Delete Element"
          >
            <Trash2 />
          </button>
        </div>
      )}

      <div className="element-content">
        <ElementComponent
          element={element}
          isEditing={isEditing}
          onContentChange={handleContentChange}
          onBlur={handleBlur}
          previewMode={previewMode}
        />
      </div>
    </div>
  );
};

export default DraggableElement;
