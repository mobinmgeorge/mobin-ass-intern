# Drag-and-Drop Website Builder

A modern, React-based drag-and-drop website builder that allows users to create websites by dragging elements onto a canvas and customizing them through form-based property panels.

## 🚀 Features

### Core Functionality
- **Drag & Drop Interface**: Intuitive drag-and-drop from sidebar to canvas
- **Live Element Reordering**: Rearrange elements by dragging them up or down
- **Form-based Customization**: Modify element properties through dedicated forms
- **Real-time Preview**: Toggle between edit and preview modes
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Available Elements
- **Layout Elements**: Container, Section
- **Content Elements**: Heading (H1-H3), Paragraph, Image, Video
- **Form Elements**: Button, Text Input, Textarea

### Element Customization
- **Text Elements**: Content, color, font size, alignment
- **Images**: URL, alt text, width, alignment
- **Buttons**: Text, background color, text color, links
- **Form Inputs**: Placeholder text, input types
- **Layout**: Margin, padding, alignment for all elements

## 🏗️ Architecture

### Component Structure
```
src/
├── components/
│   ├── WebsiteBuilder.jsx      # Main container component
│   ├── ElementSidebar.jsx      # Draggable elements library
│   ├── Canvas.jsx              # Drop zone for elements
│   ├── DraggableElement.jsx    # Wrapper for canvas elements
│   ├── PropertiesPanel.jsx     # Form-based property editor
│   ├── Toolbar.jsx             # Top navigation and controls
│   └── elements/               # Individual element components
│       ├── HeadingElement.jsx
│       ├── ParagraphElement.jsx
│       ├── ButtonElement.jsx
│       ├── ImageElement.jsx
│       ├── InputElement.jsx
│       ├── TextareaElement.jsx
│       ├── ContainerElement.jsx
│       ├── SectionElement.jsx
│       └── VideoElement.jsx
├── hooks/
│   └── useWebsiteBuilder.js    # State management hook
├── utils/
│   └── elementFactory.js       # Element creation and validation
└── App.jsx                     # Root component
```

### Key Design Decisions

#### 1. **Component-Based Architecture**
- Each element type has its own component for modularity
- Separation of concerns between layout, content, and form elements
- Easy to extend with new element types

#### 2. **Custom Hook for State Management**
- `useWebsiteBuilder` hook centralizes all state logic
- Provides clean API for component interactions
- Makes testing and debugging easier

#### 3. **Form-Driven Customization**
- Properties panel dynamically renders forms based on element type
- Type-safe property updates through structured data flow
- Immediate visual feedback for property changes

#### 4. **Drag & Drop Implementation**
- Uses `@hello-pangea/dnd` for robust drag-and-drop functionality
- Supports both element addition and reordering
- Smooth animations and visual feedback

#### 5. **Responsive Design Strategy**
- Mobile-first CSS approach
- Adaptive layout that stacks on smaller screens
- Touch-friendly interactions on mobile devices

## 🛠️ Technical Stack

- **React 19+**: Latest React features and hooks
- **Vite**: Fast build tool and development server
- **@hello-pangea/dnd**: Drag and drop functionality
- **lucide-react**: Modern icon library
- **CSS3**: Custom styling with Flexbox and Grid
- **JavaScript (ES6+)**: Modern JavaScript features

## 📦 Installation & Setup

1. **Clone and Install Dependencies**
   ```bash
   cd dvx
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## 🎯 Usage Guide

### Adding Elements
1. Drag any element from the left sidebar
2. Drop it onto the canvas
3. Element appears with default configuration

### Editing Elements
- **Quick Edit**: Double-click text elements to edit inline
- **Properties Panel**: Click element and use right panel for detailed customization
- **Visual Controls**: Hover over elements to see edit/delete buttons

### Reordering Elements
- Drag elements up or down within the canvas
- Visual indicators show drop zones
- Smooth animations provide feedback

### Preview Mode
- Click "Preview" button to see final result
- Interactive elements (buttons, forms) become functional
- Click "Edit" to return to builder mode

## 🔧 Customization & Extension

### Adding New Element Types

1. **Create Element Component**
   ```javascript
   // src/components/elements/NewElement.jsx
   const NewElement = ({ element, isEditing, onContentChange, previewMode }) => {
     // Component implementation
   };
   ```

2. **Update Element Factory**
   ```javascript
   // src/utils/elementFactory.js
   import NewElement from '../components/elements/NewElement';
   
   const elementComponents = {
     // ...existing elements
     newElement: NewElement
   };
   
   const defaultElements = {
     // ...existing defaults
     newElement: { content: '', styles: {} }
   };
   ```

3. **Add to Sidebar**
   ```javascript
   // src/components/ElementSidebar.jsx
   const elementTypes = {
     newCategory: [
       { id: 'newElement', name: 'New Element', icon: SomeIcon }
     ]
   };
   ```

### Styling Customization
- All styles are in `src/App.css`
- CSS custom properties for easy theming
- Responsive breakpoints at 1024px, 768px, and 480px

## 🚀 Scalability Considerations

### Architecture Benefits
- **Modular Design**: Easy to add new element types
- **Separation of Concerns**: Logic, presentation, and styling are separate
- **Performance**: Efficient re-rendering with React hooks
- **Maintainability**: Clear component hierarchy and data flow

### Future Enhancements
- **Templates**: Pre-built page templates
- **Advanced Styling**: CSS Grid, Flexbox layout controls
- **Nested Elements**: Container elements with children
- **Export Options**: HTML/CSS export functionality
- **Collaboration**: Multi-user editing capabilities
- **Asset Management**: Built-in image and media library
- **Custom CSS**: Advanced users can write custom styles

### Performance Optimizations
- Memoized components prevent unnecessary re-renders
- Efficient drag-and-drop with virtual scrolling for large element lists
- Lazy loading of element components
- Optimized state updates with batching

## 🎨 Design Philosophy

### User Experience Focus
- **Intuitive Interactions**: Familiar drag-and-drop paradigms
- **Immediate Feedback**: Real-time updates and visual cues
- **Progressive Disclosure**: Simple by default, powerful when needed
- **Accessibility**: Keyboard navigation and screen reader support

### Developer Experience
- **Clear Code Structure**: Easy to understand and modify
- **Comprehensive Documentation**: Well-documented components and functions
- **Type Safety**: Consistent data structures and validation
- **Testing Ready**: Modular architecture supports unit testing

## 🔮 Production Considerations

This prototype demonstrates core functionality and architecture. For production use, consider:

### Backend Integration
- User authentication and authorization
- Website data persistence
- Asset storage and CDN integration
- Real-time collaboration features

### Advanced Features
- Undo/redo functionality
- Keyboard shortcuts
- Advanced layout options
- SEO optimization tools
- Performance analytics

### Security & Performance
- Input sanitization and validation
- Optimized asset loading
- CDN integration
- Progressive web app features

## 📝 License

This is a prototype created for evaluation purposes. The architecture and patterns demonstrated can be adapted for production use with appropriate licensing considerations.

---

**Built with ❤️ using React, Vite, and modern web technologies**+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
#   m o b i n - a s s - i n t e r n  
 