const Header = () => {
  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">Trường Đại học Thủy lợi</h1>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Nhập nội dung tìm kiếm"
          className="px-2 py-1 rounded text-black"
        />
        <button className="bg-green-600 px-4 py-1 rounded hover:bg-green-700">TÌM KIẾM</button>
      </div>
    </header>
  );
};

export default Header;
