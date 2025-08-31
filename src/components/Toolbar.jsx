import React from 'react';
import { Eye, EyeOff, Trash2, Save, Smartphone, Monitor } from 'lucide-react';

const Toolbar = ({
  previewMode,
  onPreviewToggle,
  onClearCanvas,
  elementsCount
}) => {
  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <h1 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>
          Website Builder
        </h1>
        <span style={{ fontSize: '14px', color: '#6c757d' }}>
          {elementsCount} {elementsCount === 1 ? 'element' : 'elements'}
        </span>
      </div>

      <div className="toolbar-right">
        <button
          className="btn"
          onClick={onPreviewToggle}
          title={previewMode ? 'Exit Preview' : 'Preview'}
        >
          {previewMode ? <EyeOff /> : <Eye />}
          {previewMode ? 'Edit' : 'Preview'}
        </button>

        {!previewMode && (
          <>
            <button
              className="btn"
              onClick={onClearCanvas}
              disabled={elementsCount === 0}
              title="Clear Canvas"
              style={{
                opacity: elementsCount === 0 ? 0.5 : 1,
                cursor: elementsCount === 0 ? 'not-allowed' : 'pointer'
              }}
            >
              <Trash2 />
              Clear
            </button>

            <button
              className="btn btn-primary"
              onClick={() => {
                // In a real app, this would save to a backend
                console.log('Save functionality would be implemented here');
                alert('Save functionality would be implemented in production!');
              }}
              title="Save Website"
            >
              <Save />
              Save
            </button>
          </>
        )}

        {previewMode && (
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button className="btn" title="Mobile View">
              <Smartphone />
            </button>
            <button className="btn" title="Desktop View">
              <Monitor />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Toolbar;
