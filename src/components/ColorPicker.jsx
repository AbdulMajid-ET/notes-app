function ColorPicker({ colors, selectedColor, onColorChange }) {
  return (
    <div>
      <p className="mb-3 text-lg font-semibold text-gray-700">Choose Color</p>

      <div className="flex flex-wrap gap-4">
        {colors.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => onColorChange(color)}
            className={`
            ${color}
            w-10
            h-10
            rounded-full
            border-4
            cursor-pointer
            transition
            duration-200
            hover:scale-110
            hover:shadow-lg
            ${
              selectedColor === color
                ? "border-gray-800 scale-110"
                : "border-transparent"
            }
            `}
          />
        ))}
      </div>
    </div>
  );
}

export default ColorPicker;