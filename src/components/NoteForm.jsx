import { useEffect, useRef, useState } from "react";
import ColorPicker from "./ColorPicker";
import { COLORS } from "../data/colors";

function NoteForm({ onSubmit, editingNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const [tags, setTags] = useState("");
  const [errors, setErrors] = useState({});

  const titleRef = useRef(null);
  const formRef = useRef(null);

  // Fill the form when editing a note
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setColor(editingNote.color);
      setTags(editingNote.tags.join(", "));
    } else {
      setTitle("");
      setContent("");
      setColor(COLORS[0]);
      setTags("");
      setErrors({});
    }
  }, [editingNote]);

  useEffect(() => {
    function handleKeyDown(e) {
        if (e.ctrlKey && e.key.toLowerCase() === "n") {
        e.preventDefault();
        titleRef.current?.focus();
        }

        if (e.ctrlKey && e.key.toLowerCase() === "s") {
        e.preventDefault();
        formRef.current?.requestSubmit();
        }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
        window.removeEventListener("keydown", handleKeyDown);
    };
    }, []);

  function validate() {
    const newErrors = {};

    if (title.length > 100) {
      newErrors.title = "Title cannot exceed 100 characters.";
    }

    if (content.trim() === "") {
      newErrors.content = "Content is required.";
    }

    if (content.length > 1000) {
      newErrors.content = "Content cannot exceed 1000 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) return;

    const note = {
      title: title.trim(),
      content: content.trim(),
      color,
      tags: tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    onSubmit(note);

    // Clear the form only when adding a new note
    if (!editingNote) {
      setTitle("");
      setContent("");
      setColor(COLORS[0]);
      setTags("");
      setErrors({});
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 space-y-6"
    >
      <h2 className="text-3xl font-bold text-gray-800">
        {editingNote ? "Edit Note" : "Create Note"}
      </h2>

      {/* Title */}
      <div>
        <input
          ref={titleRef}
          type="text"
          placeholder="Title (optional)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="
          w-full
          rounded-xl
          border
          border-gray-300
          px-4
          py-3
          text-gray-800
          placeholder-gray-400
          outline-none
          transition
          duration-200
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-200
          "
        />

        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title}</p>
        )}
      </div>

      {/* Content */}
      <div>
        <textarea
          placeholder="Write your note..."
          rows="5"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="
          w-full
          rounded-xl
          border
          border-gray-300
          px-4
          py-3
          text-gray-800
          placeholder-gray-400
          resize-none
          outline-none
          transition
          duration-200
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-200
          "
        />

        {errors.content && (
          <p className="text-red-500 text-sm mt-1">{errors.content}</p>
        )}
      </div>

      {/* Tags */}
      <input
        type="text"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="
        w-full
        rounded-xl
        border
        border-gray-300
        px-4
        py-3
        text-gray-800
        placeholder-gray-400
        outline-none
        transition
        duration-200
        focus:border-blue-500
        focus:ring-4
        focus:ring-blue-200
        "
      />

      <ColorPicker
        colors={COLORS}
        selectedColor={color}
        onColorChange={setColor}
        />

      <button
        type="submit"
        className="
        w-full
        rounded-xl
        bg-blue-600
        px-6
        py-3
        font-semibold
        text-white
        shadow-md
        transition
        duration-200
        hover:bg-blue-700
        hover:shadow-lg
        active:scale-95
        "
      >
        {editingNote ? "Update Note" : "Add Note"}
      </button>
    </form>
  );
}

export default NoteForm;