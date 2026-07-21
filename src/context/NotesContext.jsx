import { createContext, useEffect, useState } from "react";
import api from "../services/api";

export const NotesContext = createContext();

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function fetchNotes() {
    setLoading(true);

    api
      .get("/notes")
      .then((response) => {
        setNotes(response.data);
        setError(null);
      })
      .catch(() => {
        setError("Failed to fetch notes");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  function createNote(note) {
    setLoading(true);

    api
      .post("/notes", note)
      .then(() => {
        fetchNotes();
      })
      .catch(() => {
        setError("Failed to create note");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  function updateNote(id, updatedNote) {
    setLoading(true);

    api
      .put(`/notes/${id}`, updatedNote)
      .then(() => {
        fetchNotes();
      })
      .catch(() => {
        setError("Failed to update note");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  function deleteNote(id) {
    setLoading(true);

    api
      .delete(`/notes/${id}`)
      .then(() => {
        fetchNotes();
      })
      .catch(() => {
        setError("Failed to delete note");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  function toggleArchive(id) {
    setLoading(true);

    const note = notes.find((note) => note.id === id);

    api
      .patch(`/notes/${id}`, {
        archived: !note.archived,
        updatedAt: new Date().toISOString(),
      })
      .then(() => {
        fetchNotes();
      })
      .catch(() => {
        setError("Failed to archive note");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <NotesContext.Provider
      value={{
        notes,
        loading,
        error,
        fetchNotes,
        createNote,
        updateNote,
        deleteNote,
        toggleArchive,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}