function EmptyState() {
  return (
    <div className="
          flex
          flex-col
          items-center
          justify-center
          rounded-2xl
          border-2
          border-dashed
          border-gray-300
          bg-white
          py-20
          px-6
          text-center
          shadow-sm
          ">
      <div className="
          mb-5
          text-7xl
          animate-bounce
          ">📝</div>

      <h2 className="
          text-3xl
          font-bold
          text-gray-800
          ">
        No Notes Found
      </h2>

      <p className="
          mt-3
          max-w-md
          text-lg
          leading-7
          text-gray-500
          ">
        Create your first note to get started.
      </p>
    </div>
  );
}

export default EmptyState;