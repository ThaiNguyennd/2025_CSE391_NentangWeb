export default function StudentTable({ students, onEdit, onDelete }) {
  return (
    <table className="w-full mt-4 border">
      <thead>
        <tr className="bg-gray-200">
          <th className="border p-2">Tên</th>
          <th className="border p-2">Tuổi</th>
          <th className="border p-2">Giới tính</th>
          <th className="border p-2">Ngày sinh</th>
          <th className="border p-2">Lớp</th>
          <th className="border p-2">Hành động</th>
        </tr>
      </thead>
      <tbody>
        {students.map(student => (
          <tr key={student.id} className="text-center">
            <td className="border p-2">{student.name}</td>
            <td className="border p-2">{student.age}</td>
            <td className="border p-2">{student.gender}</td>
            <td className="border p-2">{student.dob}</td>
            <td className="border p-2">{student.className}</td>
            <td className="border p-2">
              <button 
                className="bg-yellow-500 text-white px-2 py-1 mr-2 rounded"
                onClick={() => onEdit(student)}
              >
                Sửa
              </button>
              <button 
                className="bg-red-500 text-white px-2 py-1 rounded"
                onClick={() => onDelete(student.id)}
              >
                Xóa
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
