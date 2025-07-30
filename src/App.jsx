import { useState } from "react";
import { transactionData } from "./data";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import TransactionForm from "./components/TransactionForm";
import TransactionTable from "./components/TransactionTable";
import Pagination from "./components/Pagination";

function App() {
  const [data, setData] = useState(transactionData);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = data.filter(
    t =>
      t.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.staff.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / pageSize);
  const currentData = filtered.slice((page - 1) * pageSize, page * pageSize);

  const addTransaction = (t) => {
    const newT = {
      id: Date.now(),
      ...t,
      amount: Number(t.amount),
      date: new Date().toISOString(),
    };
    setData([...data, newT]);
  };

  const handleSelect = (id, checked) => {
    if (id === "all") {
      setSelected(checked ? currentData.map(d => d.id) : []);
    } else {
      setSelected(checked ? [...selected, id] : selected.filter(s => s !== id));
    }
  };

  const deleteSelected = () => {
    setData(data.filter(d => !selected.includes(d.id)));
    setSelected([]);
  };

  return (
    <div>
      <Header />
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <button onClick={() => setShowForm(true)} className="bg-blue-600 text-white px-4 py-2 rounded">
            THÊM
          </button>
        </div>

        <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
        <TransactionTable data={currentData} selected={selected} onSelect={handleSelect} onDelete={deleteSelected} />
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
      {showForm && <TransactionForm onAdd={addTransaction} onClose={() => setShowForm(false)} />}
    </div>
  );
}

export default App;
