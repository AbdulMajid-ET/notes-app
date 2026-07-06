import NoteCard from "./NoteCard";
import EmptyState from "./EmptyState";

function NotesGrid({
  notes,
  onDelete,
  onEdit,
  onArchive,
  onPin,
  selectedNotes,
  onSelect,
}) {
    
  if (notes.length === 0) {
  return <EmptyState />;
}

  return (
    <div
      className="
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-3
      2xl:grid-cols-4
      gap-6
      items-start
      "
    >
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onDelete={onDelete}
          onEdit={onEdit}
          onArchive={onArchive}
          onPin={onPin}
          isSelected={selectedNotes.includes(note.id)}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default NotesGrid;