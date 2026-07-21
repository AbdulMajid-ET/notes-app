import { useContext, useState } from "react";
import { NotesContext } from "./context/NotesContext";
import NoteForm from "./components/NoteForm";
import NotesGrid from "./components/NotesGrid";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import BulkActions from "./components/BulkActions";
import Loading from "./components/Loading";
import { validateNote } from "./utils/validation";

function App() {
  const {
    notes,
    loading,
    error,
    createNote,
    updateNote,
    deleteNote,
    toggleArchive,
  } = useContext(NotesContext);

  const [editingNote, setEditingNote] = useState(null);
  const [selectedNotes, setSelectedNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [filterColor, setFilterColor] = useState("all");
  const [showArchived, setShowArchived] = useState("false");

  function handleSubmit(noteData) {
    const errors = validateNote(
      noteData,
      notes,
      editingNote?.id
    );

    if (Object.keys(errors).length > 0) {
      alert(Object.values(errors).join("\n"));
      return;
    }

    if (editingNote) {
      const updatedNote = {
        ...editingNote,
        ...noteData,
        updatedAt: new Date().toISOString(),
      };

      updateNote(editingNote.id, updatedNote);
      setEditingNote(null);
    } else {
      const newNote = {
        ...noteData,
        archived: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      createNote(newNote);
    }
  }

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Delete this note?"
    );

    if (!confirmDelete) return;

    deleteNote(id);
  }

  function handleEdit(note) {
    setEditingNote(note);
  }
  
  function handleArchive(id) {
    toggleArchive(id);
  }

  function handleSelect(id) {
    if (selectedNotes.includes(id)) {
      setSelectedNotes(
        selectedNotes.filter((noteId) => noteId !== id)
      );
    } else {
      setSelectedNotes([...selectedNotes, id]);
    }
  }

  function handleDeleteSelected() {
    const confirmDelete = window.confirm(
      "Delete all selected notes?"
    );

    if (!confirmDelete) return;

    selectedNotes.forEach((id) => {
      deleteNote(id);
    });

    setSelectedNotes([]);
  }

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  const filteredNotes = notes
  .filter((note) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      note.title.toLowerCase().includes(searchText) ||
      note.content.toLowerCase().includes(searchText) ||
      note.tags.some((tag) =>
        tag.toLowerCase().includes(searchText)
      );

    const matchesColor =
      filterColor === "all" ||
      note.color === filterColor;

    return (
      matchesSearch &&
      matchesColor
    );
  })
  .sort((a, b) => {
    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    }

    if (sortBy === "color") {
      return a.color.localeCompare(b.color);
    }

    return (
      new Date(b.createdAt) - new Date(a.createdAt)
    );
  });

  const activeNotes = filteredNotes.filter(
    (note) => !note.archived
  );

  const archivedNotes = filteredNotes.filter(
    (note) => note.archived
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">

        <h1 className="text-5xl font-extrabold text-center text-gray-800 mb-8">
          📝 Google Keep Clone
        </h1>

        <div className="space-y-6">

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <FilterBar
            sortBy={sortBy}
            setSortBy={setSortBy}
            filterColor={filterColor}
            setFilterColor={setFilterColor}
            showArchived={showArchived}
            setShowArchived={setShowArchived}
          />

          <BulkActions
            selectedCount={selectedNotes.length}
            onDeleteSelected={handleDeleteSelected}
          />

          <NoteForm
            onSubmit={handleSubmit}
            editingNote={editingNote}
          />

          <NotesGrid
            notes={
              showArchived === "true"
                ? archivedNotes
                : activeNotes
            }
            onDelete={handleDelete}
            onEdit={handleEdit}
            onArchive={handleArchive}
            selectedNotes={selectedNotes}
            onSelect={handleSelect}
          />
        </div>

      </div>
    </div>
  );
}

export default App;