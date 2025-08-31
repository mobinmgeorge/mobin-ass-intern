import React, { useState, useCallback } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import ElementSidebar from './ElementSidebar';
import Canvas from './Canvas';
import PropertiesPanel from './PropertiesPanel';
import Toolbar from './Toolbar';
import { useWebsiteBuilder } from '../hooks/useWebsiteBuilder';

const WebsiteBuilder = () => {
  const {
    elements,
    selectedElement,
    addElement,
    updateElement,
    deleteElement,
    selectElement,
    reorderElements,
    clearCanvas,
    getSelectedElementData
  } = useWebsiteBuilder();

  const [previewMode, setPreviewMode] = useState(false);

  const handleDragEnd = useCallback((result) => {
    const { destination, source } = result;

    if (!destination) return;

    // Handle reordering existing elements within canvas
    if (source.droppableId === 'canvas' && destination.droppableId === 'canvas') {
      reorderElements(source.index, destination.index);
    }
  }, [reorderElements]);

  const handleAddElement = useCallback((elementType) => {
    addElement(elementType);
  }, [addElement]);

  const handleElementUpdate = useCallback((elementId, updates) => {
    updateElement(elementId, updates);
  }, [updateElement]);

  const handleElementDelete = useCallback((elementId) => {
    deleteElement(elementId);
    if (selectedElement === elementId) {
      selectElement(null);
    }
  }, [deleteElement, selectedElement, selectElement]);

  const selectedElementData = getSelectedElementData();

  return (
    <div className="website-builder">
      <DragDropContext onDragEnd={handleDragEnd}>
        {!previewMode && <ElementSidebar onAddElement={handleAddElement} />}
        
        <div className="main-content">
          <Toolbar
            previewMode={previewMode}
            onPreviewToggle={() => setPreviewMode(!previewMode)}
            onClearCanvas={clearCanvas}
            elementsCount={elements.length}
          />
          
          <Canvas
            elements={elements}
            selectedElement={selectedElement}
            previewMode={previewMode}
            onElementSelect={selectElement}
            onElementUpdate={handleElementUpdate}
            onElementDelete={handleElementDelete}
          />
        </div>

        {!previewMode && (
          <PropertiesPanel
            selectedElement={selectedElementData}
            onElementUpdate={handleElementUpdate}
          />
        )}
      </DragDropContext>
    </div>
  );
};

export default WebsiteBuilder;
