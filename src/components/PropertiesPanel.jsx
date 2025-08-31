import React from 'react';

const PropertiesPanel = ({ selectedElement, onElementUpdate }) => {
  if (!selectedElement) {
    return (
      <div className="properties-panel">
        <div className="properties-header">
          <h3>Properties</h3>
        </div>
        <div className="properties-content">
          <p style={{ color: '#6c757d', textAlign: 'center', marginTop: '40px' }}>
            Select an element to edit its properties
          </p>
        </div>
      </div>
    );
  }

  const handleChange = (property, value) => {
    onElementUpdate(selectedElement.id, { [property]: value });
  };

  const renderPropertyFields = () => {
    const { type, content, styles = {} } = selectedElement;

    const commonFields = (
      <>
        <div className="property-group">
          <label className="property-label">Margin (px)</label>
          <input
            type="number"
            className="property-input"
            value={styles.margin || 16}
            onChange={(e) => handleChange('styles', { ...styles, margin: parseInt(e.target.value) })}
            placeholder="16"
          />
        </div>
        <div className="property-group">
          <label className="property-label">Padding (px)</label>
          <input
            type="number"
            className="property-input"
            value={styles.padding || 0}
            onChange={(e) => handleChange('styles', { ...styles, padding: parseInt(e.target.value) })}
            placeholder="0"
          />
        </div>
        <div className="property-group">
          <label className="property-label">Text Align</label>
          <select
            className="property-select"
            value={styles.textAlign || 'left'}
            onChange={(e) => handleChange('styles', { ...styles, textAlign: e.target.value })}
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </div>
      </>
    );

    switch (type) {
      case 'heading':
        return (
          <>
            <div className="property-group">
              <label className="property-label">Text Content</label>
              <input
                type="text"
                className="property-input"
                value={content}
                onChange={(e) => handleChange('content', e.target.value)}
                placeholder="Enter heading text"
              />
            </div>
            <div className="property-group">
              <label className="property-label">Heading Level</label>
              <select
                className="property-select"
                value={styles.level || 'h1'}
                onChange={(e) => handleChange('styles', { ...styles, level: e.target.value })}
              >
                <option value="h1">H1</option>
                <option value="h2">H2</option>
                <option value="h3">H3</option>
              </select>
            </div>
            <div className="property-group">
              <label className="property-label">Color</label>
              <input
                type="color"
                className="property-input"
                value={styles.color || '#333333'}
                onChange={(e) => handleChange('styles', { ...styles, color: e.target.value })}
              />
            </div>
            {commonFields}
          </>
        );

      case 'paragraph':
        return (
          <>
            <div className="property-group">
              <label className="property-label">Text Content</label>
              <textarea
                className="property-textarea"
                value={content}
                onChange={(e) => handleChange('content', e.target.value)}
                placeholder="Enter paragraph text"
                rows="4"
              />
            </div>
            <div className="property-group">
              <label className="property-label">Font Size (px)</label>
              <input
                type="number"
                className="property-input"
                value={styles.fontSize || 16}
                onChange={(e) => handleChange('styles', { ...styles, fontSize: parseInt(e.target.value) })}
                placeholder="16"
              />
            </div>
            <div className="property-group">
              <label className="property-label">Color</label>
              <input
                type="color"
                className="property-input"
                value={styles.color || '#333333'}
                onChange={(e) => handleChange('styles', { ...styles, color: e.target.value })}
              />
            </div>
            {commonFields}
          </>
        );

      case 'button':
        return (
          <>
            <div className="property-group">
              <label className="property-label">Button Text</label>
              <input
                type="text"
                className="property-input"
                value={content}
                onChange={(e) => handleChange('content', e.target.value)}
                placeholder="Click me"
              />
            </div>
            <div className="property-group">
              <label className="property-label">Link URL</label>
              <input
                type="url"
                className="property-input"
                value={styles.href || ''}
                onChange={(e) => handleChange('styles', { ...styles, href: e.target.value })}
                placeholder="https://example.com"
              />
            </div>
            <div className="property-group">
              <label className="property-label">Background Color</label>
              <input
                type="color"
                className="property-input"
                value={styles.backgroundColor || '#007bff'}
                onChange={(e) => handleChange('styles', { ...styles, backgroundColor: e.target.value })}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Text Color</label>
              <input
                type="color"
                className="property-input"
                value={styles.color || '#ffffff'}
                onChange={(e) => handleChange('styles', { ...styles, color: e.target.value })}
              />
            </div>
            {commonFields}
          </>
        );

      case 'image':
        return (
          <>
            <div className="property-group">
              <label className="property-label">Image URL</label>
              <input
                type="url"
                className="property-input"
                value={content}
                onChange={(e) => handleChange('content', e.target.value)}
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div className="property-group">
              <label className="property-label">Alt Text</label>
              <input
                type="text"
                className="property-input"
                value={styles.alt || ''}
                onChange={(e) => handleChange('styles', { ...styles, alt: e.target.value })}
                placeholder="Image description"
              />
            </div>
            <div className="property-group">
              <label className="property-label">Width (%)</label>
              <input
                type="number"
                className="property-input"
                value={styles.width || 100}
                onChange={(e) => handleChange('styles', { ...styles, width: parseInt(e.target.value) })}
                placeholder="100"
                min="1"
                max="100"
              />
            </div>
            {commonFields}
          </>
        );

      case 'input':
        return (
          <>
            <div className="property-group">
              <label className="property-label">Placeholder Text</label>
              <input
                type="text"
                className="property-input"
                value={content}
                onChange={(e) => handleChange('content', e.target.value)}
                placeholder="Enter placeholder text"
              />
            </div>
            <div className="property-group">
              <label className="property-label">Input Type</label>
              <select
                className="property-select"
                value={styles.inputType || 'text'}
                onChange={(e) => handleChange('styles', { ...styles, inputType: e.target.value })}
              >
                <option value="text">Text</option>
                <option value="email">Email</option>
                <option value="password">Password</option>
                <option value="tel">Phone</option>
              </select>
            </div>
            {commonFields}
          </>
        );

      case 'textarea':
        return (
          <>
            <div className="property-group">
              <label className="property-label">Placeholder Text</label>
              <textarea
                className="property-textarea"
                value={content}
                onChange={(e) => handleChange('content', e.target.value)}
                placeholder="Enter placeholder text"
                rows="3"
              />
            </div>
            <div className="property-group">
              <label className="property-label">Rows</label>
              <input
                type="number"
                className="property-input"
                value={styles.rows || 4}
                onChange={(e) => handleChange('styles', { ...styles, rows: parseInt(e.target.value) })}
                placeholder="4"
                min="2"
                max="20"
              />
            </div>
            {commonFields}
          </>
        );

      default:
        return (
          <div className="property-group">
            <p style={{ color: '#6c757d', fontStyle: 'italic' }}>
              No specific properties for this element type.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="properties-panel">
      <div className="properties-header">
        <h3>Properties</h3>
        <p style={{ margin: 0, fontSize: '14px', color: '#6c757d' }}>
          {selectedElement.type}
        </p>
      </div>
      <div className="properties-content">
        {renderPropertyFields()}
      </div>
    </div>
  );
};

export default PropertiesPanel;
