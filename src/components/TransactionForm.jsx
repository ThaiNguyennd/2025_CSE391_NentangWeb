import { useState } from "react";

const TransactionForm = ({ onAdd, onClose }) => {
  const [form, setForm] = useState({ customer: "", staff: "", amount: "" });
  const [error, setError] = useState("");

  const validate = () => {
    if (!form.customer || !form.staff || !form.amount)
      return "Vui lòng điền đầy đủ thông tin";
    if (form.customer.length > 30) return "Tên khách hàng không vượt quá 30 ký tự";
    if (form.staff.length > 30) return "Tên nhân viên không vượt quá 30 ký tự";
    if (isNaN(form.amount) || Number(form.amount) <= 0) return "Số tiền không hợp lệ";
    return "";
  };

  const handleSubmit = () => {
    const err = validate();
    if (err) return setError(err);
    onAdd(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-lg font-bold mb-4">Thêm giao dịch</h2>
        <input className="border p-2 mb-2 w-full" placeholder="Khách hàng"
          value={form.customer}
          onChange={(e) => setForm({ ...form, customer: e.target.value })}
        />
        <input className="border p-2 mb-2 w-full" placeholder="Nhân viên"
          value={form.staff}
          onChange={(e) => setForm({ ...form, staff: e.target.value })}
        />
        <input className="border p-2 mb-2 w-full" placeholder="Số tiền"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />
        {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="text-gray-500">Hủy</button>
          <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-1 rounded">
            Thêm
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionForm;
