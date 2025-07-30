const TransactionTable = ({ data, selected, onSelect, onDelete }) => {
  return (
    <>
      <table className="w-full text-sm border border-gray-300 mb-2">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2"><input type="checkbox" onChange={e => onSelect("all", e.target.checked)} /></th>
            <th className="border p-2">ID</th>
            <th className="border p-2">Khách hàng</th>
            <th className="border p-2">Nhân viên</th>
            <th className="border p-2">Số tiền</th>
            <th className="border p-2">Ngày mua</th>
          </tr>
        </thead>
        <tbody>
          {data.map((t) => (
            <tr key={t.id}>
              <td className="border p-2 text-center">
                <input
                  type="checkbox"
                  checked={selected.includes(t.id)}
                  onChange={(e) => onSelect(t.id, e.target.checked)}
                />
              </td>
              <td className="border p-2">{t.id}</td>
              <td className="border p-2">{t.customer}</td>
              <td className="border p-2">{t.staff}</td>
              <td className="border p-2">{t.amount.toLocaleString()}</td>
              <td className="border p-2">{new Date(t.date).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {selected.length > 0 && (
        <button onClick={onDelete} className="bg-red-600 text-white px-4 py-1 rounded">
          DELETE SELECTED RECORDS
        </button>
      )}
    </>
  );
};

export default TransactionTable;
