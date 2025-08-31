import React from 'react';

const VideoElement = ({ element, isEditing, onContentChange, onBlur, previewMode }) => {
  const { content, styles = {} } = element;
  
  const containerStyles = {
    textAlign: styles.textAlign || 'left',
    margin: `${styles.margin || 16}px 0`,
    padding: `${styles.padding || 0}px`,
  };

  const videoStyles = {
    width: `${styles.width || 100}%`,
    height: 'auto',
    borderRadius: '6px',
    display: 'block'
  };

  const handleChange = (e) => {
    onContentChange(e.target.value);
  };

  // Convert YouTube URLs to embed format
  const getEmbedUrl = (url) => {
    if (!url) return '';
    
    // YouTube URL patterns
    const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/;
    const match = url.match(youtubeRegex);
    
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
    
    // Return original URL if it's already an embed URL or other video source
    return url;
  };

  if (isEditing && !previewMode) {
    return (
      <div style={containerStyles}>
        <input
          type="url"
          value={content}
          onChange={handleChange}
          onBlur={onBlur}
          placeholder="Enter video URL (YouTube, Vimeo, or direct video link)"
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
          Supports YouTube, Vimeo, and direct video URLs
        </p>
      </div>
    );
  }

  const embedUrl = getEmbedUrl(content);

  if (!content) {
    return (
      <div style={containerStyles}>
        <div
          style={{
            ...videoStyles,
            height: '200px',
            backgroundColor: '#f0f0f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px dashed #ccc',
            borderRadius: '6px'
          }}
        >
          <div style={{ textAlign: 'center', color: '#666' }}>
            <p style={{ margin: 0, fontSize: '16px' }}>📹</p>
            <p style={{ margin: '8px 0 0 0', fontSize: '14px' }}>
              {previewMode ? 'No video URL provided' : 'Double-click to add video URL'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Check if it's a YouTube or Vimeo embed URL
  if (embedUrl.includes('youtube.com/embed') || embedUrl.includes('vimeo.com')) {
    return (
      <div style={containerStyles}>
        <iframe
          src={embedUrl}
          style={{
            ...videoStyles,
            height: '315px',
            border: 'none'
          }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title="Video player"
        />
      </div>
    );
  }

  // For direct video URLs
  return (
    <div style={containerStyles}>
      <video
        src={content}
        controls
        style={videoStyles}
        onError={(e) => {
          e.target.style.display = 'none';
          e.target.nextSibling.style.display = 'block';
        }}
      >
        Your browser does not support the video tag.
      </video>
      <div
        style={{
          ...videoStyles,
          height: '200px',
          backgroundColor: '#f0f0f0',
          display: 'none',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px dashed #ccc',
          borderRadius: '6px'
        }}
      >
        <div style={{ textAlign: 'center', color: '#666' }}>
          <p style={{ margin: 0, fontSize: '16px' }}>⚠️</p>
          <p style={{ margin: '8px 0 0 0', fontSize: '14px' }}>
            Video could not be loaded
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoElement;
