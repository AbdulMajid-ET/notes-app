function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search notes..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      
      className="
        w-full
        rounded-xl
        border
        border-gray-300
        bg-white
        px-5
        py-3
        text-gray-800
        placeholder-gray-400
        shadow-sm
        outline-none
        transition
        duration-200
        focus:border-blue-500
        focus:ring-4
        focus:ring-blue-200
        "
    />
  );
}

export default SearchBar;