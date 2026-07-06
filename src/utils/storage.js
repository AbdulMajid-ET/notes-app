const STORAGE_KEY = "notes-app";

export function loadNotes() {
  const storedNotes = localStorage.getItem(STORAGE_KEY);

  if (!storedNotes) {
    return [];
  }

  return JSON.parse(storedNotes);
}

export function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}