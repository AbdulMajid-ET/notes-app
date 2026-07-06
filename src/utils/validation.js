export function validateNote(note, notes, editingId = null) {
  const errors = {};

  // Content validation
  if (!note.content.trim()) {
    errors.content = "Content is required.";
  }

  // Title length
  if (note.title.length > 100) {
    errors.title = "Title cannot exceed 100 characters.";
  }

  // Content length
  if (note.content.length > 1000) {
    errors.content = "Content cannot exceed 1000 characters.";
  }

  // Duplicate check
  const duplicate = notes.find(
    (item) =>
      item.id !== editingId &&
      item.title.trim().toLowerCase() === note.title.trim().toLowerCase() &&
      item.content.trim().toLowerCase() === note.content.trim().toLowerCase()
  );

  if (duplicate) {
    errors.duplicate = "This note already exists.";
  }

  return errors;
}