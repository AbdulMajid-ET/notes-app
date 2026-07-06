import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NotesGrid from "./components/NotesGrid";
import { loadNotes, saveNotes } from "./utils/storage";
import { validateNote } from "./utils/validation";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import BulkActions from "./components/BulkActions";
import ArchiveSection from "./components/ArchiveSection";
import Loading from "./components/Loading";


function App() {
  const [notes, setNotes] = useState(loadNotes);
  const [editingNote, setEditingNote] = useState(null);
  const [selectedNotes, setSelectedNotes] = useState([]);
  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("date");
  const [filterColor, setFilterColor] = useState("all");
  const [showArchived, setShowArchived] = useState("false");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  useEffect(() => {
    setLoading(false);
  }, []);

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
      const updatedNotes = notes.map((note) =>
        note.id === editingNote.id
          ? {
              ...note,
              ...noteData,
              updatedAt: new Date().toISOString(),
            }
          : note
      );

      setNotes(updatedNotes);
      setEditingNote(null);
    } else {
      const newNote = {
        id: Date.now(),
        ...noteData,
        pinned: false,
        archived: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setNotes([...notes, newNote]);
    }
  }

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Delete this note?"
    );

    if (!confirmDelete) return;

    setNotes(notes.filter((note) => note.id !== id));
  }

  function handleEdit(note) {
    setEditingNote(note);
  }

  function handleArchive(id) {
    setNotes(
      notes.map((note) =>
        note.id === id
          ? {
              ...note,
              archived: !note.archived,
            }
          : note
      )
    );
  }

  function handlePin(id) {
    setNotes(
      notes.map((note) =>
        note.id === id
          ? {
              ...note,
              pinned: !note.pinned,
            }
          : note
      )
    );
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

    setNotes(
      notes.filter(
        (note) => !selectedNotes.includes(note.id)
      )
    );

    setSelectedNotes([]);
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

    const matchesArchive =
      showArchived === "true"
        ? note.archived
        : !note.archived;

    return (
      matchesSearch &&
      matchesColor &&
      matchesArchive
    );
  })
  .sort((a, b) => {
  // Always show pinned notes first
    if (a.pinned !== b.pinned) {
      return b.pinned - a.pinned;
    }

    // Then apply the selected sort
    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    }

    if (sortBy === "color") {
      return a.color.localeCompare(b.color);
    }

    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const activeNotes = filteredNotes.filter(
    (note) => !note.archived
  );

  const archivedNotes = filteredNotes.filter(
    (note) => note.archived
  );

  if (loading) {
    return <Loading />;
  }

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
          notes={activeNotes}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onArchive={handleArchive}
          onPin={handlePin}
          selectedNotes={selectedNotes}
          onSelect={handleSelect}
        />

        <ArchiveSection
          notes={archivedNotes}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onArchive={handleArchive}
          onPin={handlePin}
          selectedNotes={selectedNotes}
          onSelect={handleSelect}
        />

      </div>

    </div>
  </div>
);
}

export default App;