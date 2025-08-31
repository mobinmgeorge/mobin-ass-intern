import { useState, useCallback } from 'react';
import { createDefaultElement, validateElement, cloneElement } from '../utils/elementFactory.jsx';

export const useWebsiteBuilder = () => {
  const [elements, setElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);

  // Add new element to the canvas
  const addElement = useCallback((elementType, position = null) => {
    const newElement = createDefaultElement(elementType);
    
    setElements(prevElements => {
      const newElements = [...prevElements];
      if (position !== null && position >= 0 && position <= newElements.length) {
        newElements.splice(position, 0, newElement);
      } else {
        newElements.push(newElement);
      }
      return newElements;
    });

    // Auto-select the newly added element
    setSelectedElement(newElement.id);
  }, []);

  // Update an existing element
  const updateElement = useCallback((elementId, updates) => {
    setElements(prevElements =>
      prevElements.map(element =>
        element.id === elementId
          ? { ...element, ...updates }
          : element
      )
    );
  }, []);

  // Delete an element
  const deleteElement = useCallback((elementId) => {
    setElements(prevElements =>
      prevElements.filter(element => element.id !== elementId)
    );
    
    // Clear selection if the deleted element was selected
    setSelectedElement(prevSelected =>
      prevSelected === elementId ? null : prevSelected
    );
  }, []);

  // Select an element
  const selectElement = useCallback((elementId) => {
    setSelectedElement(elementId);
  }, []);

  // Reorder elements (for drag and drop)
  const reorderElements = useCallback((startIndex, endIndex) => {
    setElements(prevElements => {
      const newElements = [...prevElements];
      const [removed] = newElements.splice(startIndex, 1);
      newElements.splice(endIndex, 0, removed);
      return newElements;
    });
  }, []);

  // Duplicate an element
  const duplicateElement = useCallback((elementId) => {
    const elementToDuplicate = elements.find(el => el.id === elementId);
    if (elementToDuplicate) {
      const duplicatedElement = cloneElement(elementToDuplicate);
      const elementIndex = elements.findIndex(el => el.id === elementId);
      
      setElements(prevElements => {
        const newElements = [...prevElements];
        newElements.splice(elementIndex + 1, 0, duplicatedElement);
        return newElements;
      });
      
      setSelectedElement(duplicatedElement.id);
    }
  }, [elements]);

  // Clear all elements from canvas
  const clearCanvas = useCallback(() => {
    setElements([]);
    setSelectedElement(null);
  }, []);

  // Get selected element data
  const getSelectedElementData = useCallback(() => {
    if (!selectedElement) return null;
    return elements.find(element => element.id === selectedElement) || null;
  }, [selectedElement, elements]);

  // Export website data (for saving/loading)
  const exportWebsite = useCallback(() => {
    return {
      elements: elements.filter(validateElement),
      metadata: {
        created: new Date().toISOString(),
        elementsCount: elements.length,
        version: '1.0.0'
      }
    };
  }, [elements]);

  // Import website data
  const importWebsite = useCallback((websiteData) => {
    try {
      if (websiteData && websiteData.elements && Array.isArray(websiteData.elements)) {
        const validElements = websiteData.elements.filter(validateElement);
        setElements(validElements);
        setSelectedElement(null);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Failed to import website data:', error);
      return false;
    }
  }, []);

  // Move element up in the order
  const moveElementUp = useCallback((elementId) => {
    const elementIndex = elements.findIndex(el => el.id === elementId);
    if (elementIndex > 0) {
      reorderElements(elementIndex, elementIndex - 1);
    }
  }, [elements, reorderElements]);

  // Move element down in the order
  const moveElementDown = useCallback((elementId) => {
    const elementIndex = elements.findIndex(el => el.id === elementId);
    if (elementIndex < elements.length - 1) {
      reorderElements(elementIndex, elementIndex + 1);
    }
  }, [elements, reorderElements]);

  // Get element statistics
  const getElementStats = useCallback(() => {
    const stats = {};
    elements.forEach(element => {
      stats[element.type] = (stats[element.type] || 0) + 1;
    });
    return {
      total: elements.length,
      byType: stats
    };
  }, [elements]);

  return {
    // State
    elements,
    selectedElement,
    
    // Actions
    addElement,
    updateElement,
    deleteElement,
    selectElement,
    reorderElements,
    duplicateElement,
    clearCanvas,
    
    // Utilities
    getSelectedElementData,
    exportWebsite,
    importWebsite,
    moveElementUp,
    moveElementDown,
    getElementStats
  };
};
