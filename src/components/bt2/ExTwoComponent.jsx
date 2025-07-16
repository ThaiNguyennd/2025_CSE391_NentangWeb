import React from "react";

export default function ExTwoComponent() {
  return (
    <div className="overflow-x-auto p-4">
      <table className="table-auto border border-collapse border-black w-full text-center">
        <thead>
          <tr className="border border-black">
            <th rowSpan="3" className="border border-black px-2 py-1">
              Student
            </th>
            <th colSpan="4" className="border border-black">
              Exam
            </th>
            <th colSpan="4" className="border border-black">
              2nd Exam
            </th>
            <th rowSpan="3" className="border border-black">
              Final Grade
            </th>
          </tr>
          <tr className="border border-black">
            <th colSpan="3" className="border border-black">
              Q1
            </th>
            <th rowSpan="2" className="border border-black">
              Grade
            </th>
            <th colSpan="3" className="border border-black">
              Q1
            </th>
            <th rowSpan="2" className="border border-black">
              Grade
            </th>
          </tr>
          <tr className="border border-black">
            <th className="border border-black">Q1</th>
            <th className="border border-black">Q2</th>
            <th className="border border-black">Q3</th>
            <th className="border border-black">Q1</th>
            <th className="border border-black">Q2</th>
            <th className="border border-black">Q3</th>
          </tr>
        </thead>
        <tbody>
          {/* Header for codes */}
          <tr className="border border-black font-bold">
            <td className="border border-black">Code</td>
            <td className="border border-black">Name</td>
            <td className="border border-black">8</td>
            <td className="border border-black">7</td>
            <td className="border border-black">5</td>
            <td className="border border-black"></td>
            <td className="border border-black">6</td>
            <td className="border border-black">7</td>
            <td className="border border-black">8</td>
            <td className="border border-black"></td>
            <td className="border border-black">NR</td>
            <td className="border border-black">R</td>
          </tr>

          {/* Student 1 */}
          <tr className="border border-black">
            <td className="border border-black">80549061</td>
            <td className="border border-black">John</td>
            <td className="border border-black">70%</td>
            <td className="border border-black">100%</td>
            <td className="border border-black">100%</td>
            <td className="border border-black">17.6</td>
            <td className="border border-black"></td>
            <td className="border border-black"></td>
            <td className="border border-black"></td>
            <td className="border border-black"></td>
            <td className="border border-black">17.6</td>
            <td className="border border-black">18</td>
          </tr>

          {/* Student 2 */}
          <tr className="border border-black">
            <td className="border border-black">80549062</td>
            <td className="border border-black">Mary</td>
            <td className="border border-black">10%</td>
            <td className="border border-black">50%</td>
            <td className="border border-black">50%</td>
            <td className="border border-black">6.8</td>
            <td className="border border-black">100%</td>
            <td className="border border-black">100%</td>
            <td className="border border-black">50%</td>
            <td className="border border-black">16.5</td>
            <td className="border border-black">16.5</td>
            <td className="border border-black">17</td>
          </tr>

          {/* Student 3 */}
          <tr className="border border-black">
            <td className="border border-black">80549063</td>
            <td className="border border-black">Claire</td>
            <td className="border border-black"></td>
            <td className="border border-black"></td>
            <td className="border border-black"></td>
            <td className="border border-black"></td>
            <td className="border border-black">50%</td>
            <td className="border border-black">50%</td>
            <td className="border border-black">50%</td>
            <td className="border border-black">10.0</td>
            <td className="border border-black">10.0</td>
            <td className="border border-black">10</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
