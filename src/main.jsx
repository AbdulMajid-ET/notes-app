import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
/*
 NoteForm.jsx
│   ├── NoteCard.jsx
│   ├── NotesGrid.jsx
│   ├── SearchBar.jsx
│   ├── FilterBar.jsx
│   ├── ColorPicker.jsx
│   ├── BulkActions.jsx
│   ├── ArchiveSection.jsx
│   ├── EmptyState.jsx
│   └── Loading.jsx
 */