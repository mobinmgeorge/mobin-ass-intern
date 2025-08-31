import React from 'react';

const ImageElement = ({ element, isEditing, onContentChange, onBlur, previewMode }) => {
  const { content, styles = {} } = element;
  
  const containerStyles = {
    textAlign: styles.textAlign || 'left',
    margin: `${styles.margin || 16}px 0`,
    padding: `${styles.padding || 0}px`,
  };

  const imageStyles = {
    maxWidth: `${styles.width || 100}%`,
    height: 'auto',
    borderRadius: '6px',
    display: 'block'
  };

  const handleChange = (e) => {
    onContentChange(e.target.value);
  };

  const placeholderImage = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIFBsYWNlaG9sZGVyPC90ZXh0Pgo8L3N2Zz4K';

  if (isEditing && !previewMode) {
    return (
      <div style={containerStyles}>
        <input
          type="url"
          value={content}
          onChange={handleChange}
          onBlur={onBlur}
          placeholder="Enter image URL (https://...)"
          style={{
            width: '100%',
            padding: '12px',
            border: '2px dashed #007bff',
            borderRadius: '6px',
            outline: 'none',
            fontSize: '14px'
          }}
          autoFocus
        />
        <p style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
          Enter a valid image URL to display the image
        </p>
      </div>
    );
  }

  const imageUrl = content && content.startsWith('http') ? content : placeholderImage;
  const altText = styles.alt || 'Image';

  return (
    <div style={containerStyles}>
      <img
        src={imageUrl}
        alt={altText}
        style={imageStyles}
        onError={(e) => {
          e.target.src = placeholderImage;
        }}
      />
      {!content && !previewMode && (
        <p style={{ 
          fontSize: '12px', 
          color: '#666', 
          marginTop: '8px',
          fontStyle: 'italic'
        }}>
          Double-click to add an image URL
        </p>
      )}
    </div>
  );
};

export default ImageElement;
