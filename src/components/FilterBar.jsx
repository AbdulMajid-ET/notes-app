function FilterBar({
  sortBy,
  setSortBy,
  filterColor,
  setFilterColor,
  showArchived,
  setShowArchived,
}) {
  return (
    <div className="flex flex-wrap items-end gap-6 rounded-2xl bg-white p-6 shadow-md border border-gray-200">

      {/* Sort */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Sort By
        </label>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="
          w-52
          rounded-xl
          border
          border-gray-300
          bg-white
          px-4
          py-2
          text-gray-700
          shadow-sm
          outline-none
          transition
          duration-200
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-200
          "
        >
          <option value="date">Newest</option>
          <option value="title">Title</option>
          <option value="color">Color</option>
        </select>
      </div>

      {/* Color Filter */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Color
        </label>

        <select
          value={filterColor}
          onChange={(e) => setFilterColor(e.target.value)}
          className="
          w-52
          rounded-xl
          border
          border-gray-300
          bg-white
          px-4
          py-2
          text-gray-700
          shadow-sm
          outline-none
          transition
          duration-200
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-200
          "
        >
          <option value="all">All Colors</option>
          <option value="bg-yellow-200">Yellow</option>
          <option value="bg-green-200">Green</option>
          <option value="bg-blue-200">Blue</option>
          <option value="bg-pink-200">Pink</option>
          <option value="bg-purple-200">Purple</option>
          <option value="bg-orange-200">Orange</option>
        </select>
      </div>

      {/* Archive Filter */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Show
        </label>

        <select
          value={showArchived}
          onChange={(e) => setShowArchived(e.target.value)}
          className="
          w-52
          rounded-xl
          border
          border-gray-300
          bg-white
          px-4
          py-2
          text-gray-700
          shadow-sm
          outline-none
          transition
          duration-200
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-200
          "
        >
          <option value="false">Active Notes</option>
          <option value="true">Archived Notes</option>
        </select>
      </div>
    </div>
  );
}

export default FilterBar;