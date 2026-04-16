import React from "react";

const EmployeeList = () => {
  const employees = ["EMP001", "EMP002", "EMP003"];

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Employee List
      </h2>

      <ul className="space-y-2">
        {employees.map((emp, index) => (
          <li
            key={index}
            className="bg-gray-100 p-3 rounded-lg text-center"
          >
            {emp}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EmployeeList;