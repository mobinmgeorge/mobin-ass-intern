import HeadingElement from '../components/elements/HeadingElement';
import ParagraphElement from '../components/elements/ParagraphElement';
import ButtonElement from '../components/elements/ButtonElement';
import ImageElement from '../components/elements/ImageElement';
import InputElement from '../components/elements/InputElement';
import TextareaElement from '../components/elements/TextareaElement';
import ContainerElement from '../components/elements/ContainerElement';
import SectionElement from '../components/elements/SectionElement';
import VideoElement from '../components/elements/VideoElement';

// Element component mapping
const elementComponents = {
  heading: HeadingElement,
  paragraph: ParagraphElement,
  button: ButtonElement,
  image: ImageElement,
  input: InputElement,
  textarea: TextareaElement,
  container: ContainerElement,
  section: SectionElement,
  video: VideoElement,
};

// Default element configurations
const defaultElements = {
  heading: {
    content: 'Your Heading Here',
    styles: {
      level: 'h1',
      color: '#333333',
      textAlign: 'left',
      margin: 16,
      padding: 0
    }
  },
  paragraph: {
    content: 'This is a paragraph of text. You can edit this content and style it however you like.',
    styles: {
      fontSize: 16,
      color: '#333333',
      textAlign: 'left',
      margin: 16,
      padding: 0
    }
  },
  button: {
    content: 'Click Me',
    styles: {
      backgroundColor: '#007bff',
      color: '#ffffff',
      textAlign: 'left',
      margin: 16,
      padding: 12,
      href: ''
    }
  },
  image: {
    content: '',
    styles: {
      alt: 'Image',
      width: 100,
      textAlign: 'left',
      margin: 16,
      padding: 0
    }
  },
  input: {
    content: 'Enter your text...',
    styles: {
      inputType: 'text',
      textAlign: 'left',
      margin: 16,
      padding: 0
    }
  },
  textarea: {
    content: 'Enter your message...',
    styles: {
      rows: 4,
      textAlign: 'left',
      margin: 16,
      padding: 0
    }
  },
  container: {
    content: '',
    styles: {
      backgroundColor: 'transparent',
      border: '1px dashed #ddd',
      margin: 16,
      padding: 20
    }
  },
  section: {
    content: '',
    styles: {
      backgroundColor: '#f8f9fa',
      margin: 16,
      padding: 40
    }
  },
  video: {
    content: '',
    styles: {
      width: 100,
      textAlign: 'left',
      margin: 16,
      padding: 0
    }
  }
};

// Get element component by type
export const getElementComponent = (type) => {
  return elementComponents[type] || (() => <div>Unknown element type: {type}</div>);
};

// Create new element with default configuration
export const createDefaultElement = (type) => {
  const defaultConfig = defaultElements[type];
  if (!defaultConfig) {
    throw new Error(`Unknown element type: ${type}`);
  }

  return {
    ...defaultConfig,
    type,
    id: `${type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  };
};

// Element validation
export const validateElement = (element) => {
  if (!element || typeof element !== 'object') {
    return false;
  }

  const requiredFields = ['id', 'type'];
  return requiredFields.every(field => Object.prototype.hasOwnProperty.call(element, field));
};

// Deep clone element (for duplication)
export const cloneElement = (element) => {
  const cloned = JSON.parse(JSON.stringify(element));
  cloned.id = `${element.type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  return cloned;
};
