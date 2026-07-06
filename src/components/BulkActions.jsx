function BulkActions({ selectedCount, onDeleteSelected }) {
  if (selectedCount === 0) {
    return null;
  }

  return (
    <div
      className="
        flex
        flex-col
        gap-4
        sm:flex-row
        sm:items-center
        sm:justify-between
        rounded-2xl
        border
        border-red-200
        bg-red-50
        p-5
        shadow-sm
      "
    >
      <p
        className="
          text-lg
          font-semibold
          text-red-700
        "
      >
        {selectedCount} note{selectedCount > 1 ? "s" : ""} selected
      </p>

      <button
        onClick={onDeleteSelected}
        className="
          rounded-xl
          bg-red-600
          px-6
          py-3
          font-semibold
          text-white
          shadow-md
          transition
          duration-200
          hover:bg-red-700
          hover:shadow-lg
          active:scale-95
        "
      >
        Delete Selected
      </button>
    </div>
  );
}
  
export default BulkActions;