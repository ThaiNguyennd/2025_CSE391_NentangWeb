import { useState, useEffect } from "react";
import initialStudents from "./data";
import StudentTable from "./components/StudentTable";
import StudentForm from "./components/StudentForm";
import SearchBar from "./components/SearchBar";

function App() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  console.log("0", students)

  // Load dữ liệu từ localStorage hoặc file data.js
  useEffect(() => {
      setStudents(initialStudents);

    // const storedData = localStorage.getItem("students");
    // console.log(storedData)
    // if (storedData) {
    //   setStudents(JSON.parse(storedData));
    // } else {
    //   setStudents(initialStudents);
    // }
  }, []);

  // Cập nhật localStorage khi students thay đổi
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Thêm mới hoặc cập nhật
  const handleSave = (student) => {
    if (editingStudent) {
      setStudents(students.map(s => s.id === editingStudent.id ? { ...student, id: editingStudent.id } : s));
    } else {
      setStudents([...students, { ...student, id: Date.now() }]);
    }
    setIsFormOpen(false);
    setEditingStudent(null);
  };

  const handleDelete = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const filteredStudents = students.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Quản lý Sinh viên</h1>
      <SearchBar setSearchTerm={setSearchTerm} />
      <button 
        className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
        onClick={() => setIsFormOpen(true)}
      >
        Thêm Sinh viên
      </button>
      <StudentTable students={students} onEdit={handleEdit} onDelete={handleDelete} />

      {isFormOpen && (
        <StudentForm 
          onSave={handleSave} 
          onCancel={() => setIsFormOpen(false)} 
          editingStudent={editingStudent}
        />
      )}
    </div>
  );
}

export default App;
