import React from 'react';

const HeadingElement = ({ element, isEditing, onContentChange, onBlur, previewMode }) => {
  const { content, styles = {} } = element;
  const level = styles.level || 'h1';
  
  const elementStyles = {
    color: styles.color || '#333',
    textAlign: styles.textAlign || 'left',
    margin: `${styles.margin || 16}px 0`,
    padding: `${styles.padding || 0}px`,
  };

  const handleChange = (e) => {
    onContentChange(e.target.value);
  };

  if (isEditing && !previewMode) {
    return (
      <input
        type="text"
        value={content}
        onChange={handleChange}
        onBlur={onBlur}
        style={{
          ...elementStyles,
          fontSize: level === 'h1' ? '2.5rem' : level === 'h2' ? '2rem' : '1.5rem',
          fontWeight: level === 'h1' ? 700 : 600,
          border: '2px dashed #007bff',
          background: 'transparent',
          width: '100%',
          outline: 'none'
        }}
        autoFocus
      />
    );
  }

  const HeadingTag = level;

  return (
    <HeadingTag style={elementStyles}>
      {content || `Click to edit ${level.toUpperCase()}`}
    </HeadingTag>
  );
};

export default HeadingElement;
