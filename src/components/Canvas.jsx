import React from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import { Layers } from 'lucide-react';
import DraggableElement from './DraggableElement';

const Canvas = ({
  elements,
  selectedElement,
  previewMode,
  onElementSelect,
  onElementUpdate,
  onElementDelete
}) => {
  const isEmpty = elements.length === 0;

  return (
    <div className="canvas-container">
      <div className="canvas">
        <div className="canvas-inner">
          <Droppable droppableId="canvas" type="element">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`drop-zone ${
                  snapshot.isDraggingOver ? 'drag-over' : ''
                }`}
              >
                {isEmpty ? (
                  <div className="empty-state">
                    <Layers />
                    <h3>Start Building Your Website</h3>
                    <p>
                      Drag elements from the sidebar to begin creating your website.
                      You can rearrange elements by dragging them up or down.
                    </p>
                  </div>
                ) : (
                  elements.map((element, index) => (
                    <Draggable
                      key={element.id}
                      draggableId={element.id}
                      index={index}
                      isDragDisabled={previewMode}
                    >
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{
                            ...provided.draggableProps.style,
                            opacity: snapshot.isDragging ? 0.8 : 1
                          }}
                        >
                          <DraggableElement
                            element={element}
                            isSelected={selectedElement === element.id}
                            previewMode={previewMode}
                            onSelect={() => onElementSelect(element.id)}
                            onUpdate={(updates) => onElementUpdate(element.id, updates)}
                            onDelete={() => onElementDelete(element.id)}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))
                )}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </div>
      </div>
    </div>
  );
};

export default Canvas;
