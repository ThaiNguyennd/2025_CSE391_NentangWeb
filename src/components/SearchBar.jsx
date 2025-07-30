const SearchBar = ({ searchTerm, onSearch }) => {
  return (
    <div className="flex items-center mb-4 gap-2">
      <input
        type="text"
        placeholder="Tìm kiếm giao dịch"
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        className="border px-2 py-1 rounded w-1/3"
      />
    </div>
  );
};

export default SearchBar;
