function Pagination({ page, totalPages, onChange }) {
  return (
    <div className="flex justify-center mt-4 gap-2">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="px-3 py-1 border rounded"
      >
        {"<"}
      </button>
      <span>
        {page} / {totalPages}
      </span>
      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className="px-3 py-1 border rounded"
      >
        {">"}
      </button>
    </div>
  );
}

export default Pagination;
