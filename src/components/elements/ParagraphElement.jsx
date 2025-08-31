import React from 'react';

const ParagraphElement = ({ element, isEditing, onContentChange, onBlur, previewMode }) => {
  const { content, styles = {} } = element;
  
  const elementStyles = {
    color: styles.color || '#333',
    fontSize: `${styles.fontSize || 16}px`,
    textAlign: styles.textAlign || 'left',
    margin: `${styles.margin || 16}px 0`,
    padding: `${styles.padding || 0}px`,
    lineHeight: 1.6,
  };

  const handleChange = (e) => {
    onContentChange(e.target.value);
  };

  if (isEditing && !previewMode) {
    return (
      <textarea
        value={content}
        onChange={handleChange}
        onBlur={onBlur}
        style={{
          ...elementStyles,
          border: '2px dashed #007bff',
          background: 'transparent',
          width: '100%',
          minHeight: '80px',
          resize: 'vertical',
          outline: 'none'
        }}
        autoFocus
      />
    );
  }

  return (
    <p style={elementStyles}>
      {content || 'Click to edit paragraph text. You can write multiple lines of content here.'}
    </p>
  );
};

export default ParagraphElement;
