import React from "react";

const data = [
  {
    title: "lập trình viên quốc tế",
    desc: "Chương trình đào tạo chuẩn quốc tế và toàn diện. Phù hợp với học sinh tốt nghiệp THPT, sinh viên và người định hướng theo nghề lâp trình chuyên nghiệp",
    gross: "Học bổng 15.000.000 VNĐ",
    date: "Khai giảng 2/2024",
    time: "Thời lượng: 22.5 năm",
  },
  {
    title: "lập trình Web fullstack",
    desc: "Chương trình đào tạo chuẩn quốc tế và toàn diện. Phù hợp với học sinh tốt nghiệp THPT, sinh viên và người định hướng theo nghề lâp trình chuyên nghiệp",
    gross: "Học bổng 15.000.000 VNĐ",
    date: "Khai giảng 2/2024",
    time: "Thời lượng: 22.5 năm",
  },
  {
    title: "lập trình Java fullstack",
    desc: "Chương trình đào tạo chuẩn quốc tế và toàn diện. Phù hợp với học sinh tốt nghiệp THPT, sinh viên và người định hướng theo nghề lâp trình chuyên nghiệp",
    gross: "Học bổng 15.000.000 VNĐ",
    date: "Khai giảng 2/2024",
    time: "Thời lượng: 22.5 năm",
  },
  {
    title: "lập trình Php & Laravel",
    desc: "Chương trình đào tạo chuẩn quốc tế và toàn diện. Phù hợp với học sinh tốt nghiệp THPT, sinh viên và người định hướng theo nghề lâp trình chuyên nghiệp",
    gross: "Học bổng 15.000.000 VNĐ",
    date: "Khai giảng 2/2024",
    time: "Thời lượng: 22.5 năm",
  },
  {
    title: "lập trình viên quốc tế",
    desc: "Chương trình đào tạo chuẩn quốc tế và toàn diện. Phù hợp với học sinh tốt nghiệp THPT, sinh viên và người định hướng theo nghề lâp trình chuyên nghiệp",
    gross: "Học bổng 15.000.000 VNĐ",
    date: "Khai giảng 2/2024",
    time: "Thời lượng: 22.5 năm",
  },
  {
    title: "lập trình viên quốc tế",
    desc: "Chương trình đào tạo chuẩn quốc tế và toàn diện. Phù hợp với học sinh tốt nghiệp THPT, sinh viên và người định hướng theo nghề lâp trình chuyên nghiệp",
    gross: "Học bổng 15.000.000 VNĐ",
    date: "Khai giảng 2/2024",
    time: "Thời lượng: 22.5 năm",
  },
];
export default function ExOneComponent() {
  console.log("data", data);
  return (
    <div className="w-full">
      <div className=" flex gap-3 items-center">
        <div className="w-2 h-10 bg-red-500"></div>
        <h1 className=" text-red-500 font-bold text-2xl">
          Khóa học sắp khai giảng
        </h1>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-5">
        {data.map((i, idx) => (
          <div key={idx} className="flex  flex-col gap-2">
            <img src="" alt="" className=" w-full h-[200px]" />
            <h1 className="text-red-400 uppercase font-bold">{i.title}</h1>
            <p>{i.desc}</p>
            <div className="flex gap-5">
              <div>icon</div>
              <p>{i.gross}</p>
            </div>
            <div className="flex gap-5">
              <div>icon</div>
              <p>{i.date}</p>
            </div>
            <div className="flex gap-5">
              <div>icon</div>
              <p>{i.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
