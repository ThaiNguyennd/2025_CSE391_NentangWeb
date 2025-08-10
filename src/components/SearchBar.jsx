function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Tìm kiếm..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border p-2 w-full"
    />
  );
}

export default SearchBar;
