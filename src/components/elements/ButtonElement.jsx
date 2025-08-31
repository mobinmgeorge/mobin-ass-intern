import React from 'react';

const ButtonElement = ({ element, isEditing, onContentChange, onBlur, previewMode }) => {
  const { content, styles = {} } = element;
  
  const elementStyles = {
    backgroundColor: styles.backgroundColor || '#007bff',
    color: styles.color || '#ffffff',
    textAlign: styles.textAlign || 'left',
    margin: `${styles.margin || 16}px 0`,
    padding: `${styles.padding || 12}px 24px`,
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    transition: 'background 0.2s ease',
    display: 'inline-block',
    textDecoration: 'none'
  };

  const handleChange = (e) => {
    onContentChange(e.target.value);
  };

  const handleClick = (e) => {
    if (previewMode && styles.href) {
      window.open(styles.href, '_blank');
    } else {
      e.preventDefault();
    }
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
          border: '2px dashed #007bff',
          outline: 'none'
        }}
        autoFocus
      />
    );
  }

  const buttonContent = content || 'Click me';

  if (styles.href && previewMode) {
    return (
      <a
        href={styles.href}
        style={elementStyles}
        onClick={handleClick}
        target="_blank"
        rel="noopener noreferrer"
      >
        {buttonContent}
      </a>
    );
  }

  return (
    <button
      style={elementStyles}
      onClick={handleClick}
      onMouseEnter={(e) => {
        if (previewMode) {
          e.target.style.opacity = '0.9';
        }
      }}
      onMouseLeave={(e) => {
        if (previewMode) {
          e.target.style.opacity = '1';
        }
      }}
    >
      {buttonContent}
    </button>
  );
};

export default ButtonElement;
