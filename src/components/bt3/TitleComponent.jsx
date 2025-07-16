import React from "react";

export default function TitleComponent({ title }) {
  return (
    <div>
      <h1 className="text-xl font-bold uppercase text-black w-[30%]">{title}</h1>
      <div className="w-full h-1 bg-gray-600 rounded"></div>
    </div>
  );
}
