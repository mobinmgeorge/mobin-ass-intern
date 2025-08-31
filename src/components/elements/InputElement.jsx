import React from 'react';

const InputElement = ({ element, previewMode }) => {
  const { content, styles = {} } = element;
  
  const elementStyles = {
    width: '100%',
    padding: '12px',
    border: '2px solid #dee2e6',
    borderRadius: '6px',
    fontSize: '16px',
    transition: 'border-color 0.2s ease',
    margin: `${styles.margin || 16}px 0`,
    outline: 'none'
  };

  const containerStyles = {
    textAlign: styles.textAlign || 'left',
    padding: `${styles.padding || 0}px`,
  };

  const inputType = styles.inputType || 'text';
  const placeholder = content || 'Enter text...';

  return (
    <div style={containerStyles}>
      <input
        type={inputType}
        placeholder={placeholder}
        style={elementStyles}
        onFocus={(e) => {
          e.target.style.borderColor = '#007bff';
          e.target.style.boxShadow = '0 0 0 2px rgba(0, 123, 255, 0.25)';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = '#dee2e6';
          e.target.style.boxShadow = 'none';
        }}
        disabled={!previewMode}
      />
      {!previewMode && (
        <p style={{ 
          fontSize: '12px', 
          color: '#666', 
          marginTop: '4px',
          fontStyle: 'italic'
        }}>
          Input field - functional in preview mode
        </p>
      )}
    </div>
  );
};

export default InputElement;
