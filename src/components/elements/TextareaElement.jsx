import React from 'react';

const TextareaElement = ({ element, previewMode }) => {
  const { content, styles = {} } = element;
  
  const elementStyles = {
    width: '100%',
    minHeight: `${(styles.rows || 4) * 24}px`,
    padding: '12px',
    border: '2px solid #dee2e6',
    borderRadius: '6px',
    fontSize: '16px',
    resize: 'vertical',
    transition: 'border-color 0.2s ease',
    margin: `${styles.margin || 16}px 0`,
    outline: 'none',
    fontFamily: 'inherit'
  };

  const containerStyles = {
    textAlign: styles.textAlign || 'left',
    padding: `${styles.padding || 0}px`,
  };

  const placeholder = content || 'Enter your message...';
  const rows = styles.rows || 4;

  return (
    <div style={containerStyles}>
      <textarea
        placeholder={placeholder}
        rows={rows}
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
          Textarea field - functional in preview mode
        </p>
      )}
    </div>
  );
};

export default TextareaElement;
