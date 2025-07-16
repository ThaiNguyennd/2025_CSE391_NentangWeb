import React from "react";
import TitleComponent from "./TitleComponent";
import ItemComponent from "./ItemComponent";

export default function ExThreeComponent() {
  return (
    <div className=" p-5 mt-10">
      <div>
        <TitleComponent title={"basic info"}></TitleComponent>
        <div className="mt-10 px-10">
          <ItemComponent lable="Employee ID">
            <p className="w-full">9</p>
          </ItemComponent>
          <ItemComponent lable="Last Name">
            <p className="w-full">Dodsworth</p>
          </ItemComponent>
          <ItemComponent lable="First Name">
            <input
              type="text"
              value="Anne"
              className="w-full border p-1 rounded border-gray-500"
            />
          </ItemComponent>
          <ItemComponent lable="Gender">
            <div className="flex   flex-col w-full ">
              {["Male", "Female", "XXX", "ZZZ"].map((label, idx) => (
                <label key={idx} className="flex items-center gap-2">
                  <input type="radio" name="gender" />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </ItemComponent>
          <ItemComponent lable="Title">
            <input
              type="text"
              value="Sales Representative"
              className="w-full border p-1 rounded border-gray-500"
            />
          </ItemComponent>
          <ItemComponent lable="Suffix ">
            <input
              type="text"
              value="Ms."
              className="w-full border p-1 rounded border-gray-500"
            />
          </ItemComponent>
          <ItemComponent lable="BirthDate ">
            <input
              type="text"
              value="Ms."
              className="w-full border p-1 rounded border-gray-500"
            />
          </ItemComponent>
          <ItemComponent lable="HireDate">
            <input
              type="text"
              value="Ms."
              className="w-full border p-1 rounded border-gray-500"
            />
          </ItemComponent>
          <ItemComponent lable="SSN # (if applicable)">
            <input
              type="text"
              value="Ms."
              className="w-full border p-1 rounded border-gray-500"
            />
          </ItemComponent>
          <ItemComponent lable="Reports To">
            <select className="border p-1 rounded w-[10%]">
              <option value="Buchanan">Buchanan</option>
            </select>
          </ItemComponent>
        </div>
      </div>
    </div>
  );
}
