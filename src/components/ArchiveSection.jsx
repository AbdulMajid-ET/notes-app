import NotesGrid from "./NotesGrid";

function ArchiveSection({
  notes,
  onDelete,
  onEdit,
  onArchive,
  onPin,
  selectedNotes,
  onSelect,
}) {
  if (notes.length === 0) {
    return null;
  }

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4">
        Archived Notes
      </h2>

      <NotesGrid
        notes={notes}
        onDelete={onDelete}
        onEdit={onEdit}
        onArchive={onArchive}
        onPin={onPin}
        selectedNotes={selectedNotes}
        onSelect={onSelect}
      />
    </div>
  );
}

export default ArchiveSection;