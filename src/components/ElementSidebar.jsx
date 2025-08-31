import React from 'react';
import {
  Type,
  Image,
  MousePointer,
  Square,
  FileText,
  Layout,
  AlignLeft,
  Video
} from 'lucide-react';

const elementTypes = {
  layout: [
    { id: 'container', name: 'Container', icon: Layout },
    { id: 'section', name: 'Section', icon: Square },
  ],
  content: [
    { id: 'heading', name: 'Heading', icon: Type },
    { id: 'paragraph', name: 'Paragraph', icon: AlignLeft },
    { id: 'image', name: 'Image', icon: Image },
    { id: 'video', name: 'Video', icon: Video },
  ],
  forms: [
    { id: 'button', name: 'Button', icon: MousePointer },
    { id: 'input', name: 'Text Input', icon: FileText },
    { id: 'textarea', name: 'Textarea', icon: FileText },
  ]
};

const ElementSidebar = ({ onAddElement }) => {
  const handleElementClick = (elementType) => {
    onAddElement(elementType);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Website Builder</h2>
      </div>
      
      <div className="sidebar-content">
        <div className="element-categories">
          {Object.entries(elementTypes).map(([category, elements]) => (
            <div key={category} className="category">
              <h3>{category}</h3>
              <ul className="element-list">
                {elements.map((element) => {
                  const Icon = element.icon;
                  return (
                    <li
                      key={element.id}
                      className="element-item"
                      onClick={() => handleElementClick(element.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <Icon />
                      <span>{element.name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ElementSidebar;
