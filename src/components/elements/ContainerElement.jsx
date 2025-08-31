import React from 'react';

const ContainerElement = ({ element, children }) => {
  const { styles = {} } = element;
  
  const elementStyles = {
    padding: `${styles.padding || 20}px`,
    margin: `${styles.margin || 16}px 0`,
    backgroundColor: styles.backgroundColor || 'transparent',
    borderRadius: '8px',
    border: styles.border || '1px dashed #ddd',
    minHeight: '100px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  };

  return (
    <div style={elementStyles}>
      {children || (
        <p style={{ 
          color: '#666', 
          textAlign: 'center', 
          margin: 0, 
          fontStyle: 'italic' 
        }}>
          Container - Drop elements here
        </p>
      )}
    </div>
  );
};

export default ContainerElement;
