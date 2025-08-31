import React from 'react';

const SectionElement = ({ element, children }) => {
  const { styles = {} } = element;
  
  const elementStyles = {
    padding: `${styles.padding || 40}px 20px`,
    margin: `${styles.margin || 16}px 0`,
    backgroundColor: styles.backgroundColor || '#f8f9fa',
    borderRadius: '8px',
    minHeight: '120px'
  };

  return (
    <section style={elementStyles}>
      {children || (
        <p style={{ 
          color: '#666', 
          textAlign: 'center', 
          margin: 0, 
          fontStyle: 'italic' 
        }}>
          Section - A larger content area
        </p>
      )}
    </section>
  );
};

export default SectionElement;
