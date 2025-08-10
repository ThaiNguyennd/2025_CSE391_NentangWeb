import { useState, useEffect } from "react";

export default function StudentForm({ onSave, onCancel, editingStudent }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "Nam",
    dob: "",
    className: ""
  });

  useEffect(() => {
    if (editingStudent) {
      setFormData(editingStudent);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <form className="bg-white p-4 rounded w-96" onSubmit={handleSubmit}>
        <h2 className="text-xl font-bold mb-4">{editingStudent ? "Sửa Sinh viên" : "Thêm Sinh viên"}</h2>
        
        <input className="border p-2 w-full mb-2" name="name" value={formData.name} onChange={handleChange} placeholder="Tên" required />
        <input className="border p-2 w-full mb-2" type="number" name="age" value={formData.age} onChange={handleChange} placeholder="Tuổi" required />
        <select className="border p-2 w-full mb-2" name="gender" value={formData.gender} onChange={handleChange}>
          <option value="Nam">Nam</option>
          <option value="Nữ">Nữ</option>
        </select>
        <input className="border p-2 w-full mb-2" type="date" name="dob" value={formData.dob} onChange={handleChange} required />
        <input className="border p-2 w-full mb-2" name="className" value={formData.className} onChange={handleChange} placeholder="Lớp" required />
        
        <div className="flex justify-end gap-2">
          <button type="button" className="bg-gray-400 text-white px-4 py-2 rounded" onClick={onCancel}>Hủy</button>
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Lưu</button>
        </div>
      </form>
    </div>
  );
}
