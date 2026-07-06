function NoteCard({
  note,
  onDelete,
  onEdit,
  onArchive,
  onPin,
  isSelected,
  onSelect,
}) {
  return (
    <div
      className={`
      ${note.color}
      rounded-2xl
      border
      border-gray-200
      shadow-md
      hover:shadow-xl
      hover:-translate-y-1
      transition
      duration-300
      p-5
      flex
      flex-col
      gap-4
      `}
    >
      {/* Checkbox */}
      <div className="flex items-center justify-between">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(note.id)}
          className="h-5 w-5 cursor-pointer accent-blue-600"
        />

        {note.pinned && (
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700">📌 Pinned</span>
        )}
      </div>

      {/* Title */}
      {note.title && (
        <h2 className="break-words text-2xl font-bold text-gray-800">
          {note.title}
        </h2>
      )}

      {/* Content */}
      <p className="break-words whitespace-pre-wrap leading-7 text-gray-700">
        {note.content}
      </p>

      {/* Tags */}
      {note.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {note.tags.map((tag, index) => (
            <span
              key={index}
              className="rounded-full bg-white px-3 py-1 text-sm font-medium text-gray-700 shadow-sm"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Dates */}
      <div className="space-y-1 text-sm text-gray-600">
        <p>
          Created:{" "}
          {new Date(note.createdAt).toLocaleString()}
        </p>

        <p>
          Updated:{" "}
          {new Date(note.updatedAt).toLocaleString()}
        </p>
      </div>

      {/* Buttons */}
      <div className="mt-3 flex flex-wrap gap-3">
        <button
          onClick={() => onEdit(note)}
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(note.id)}
          className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white transition hover:bg-red-700"
        >
          Delete
        </button>

        <button
          onClick={() => onArchive(note.id)}
          className="rounded-lg bg-gray-700 px-4 py-2 font-medium text-white transition hover:bg-gray-800"
        >
          {note.archived ? "Unarchive" : "Archive"}
        </button>

        <button
          onClick={() => onPin(note.id)}
          className="rounded-lg bg-yellow-500 px-4 py-2 font-medium text-white transition hover:bg-yellow-600"
        >
          {note.pinned ? "Unpin" : "Pin"}
        </button>
      </div>
    </div>
  );
}

export default NoteCard;