import React, { useState } from "react";

function EmployeeManager() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");

  const addEmployee = () => {
    if (!name.trim()) return;

    setEmployees([
      ...employees,
      { id: Date.now(), name }
    ]);
    setName("");
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Employee Manager
      </h2>

      <div className="flex gap-2 mb-4">
        <input
          className="flex-1 border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="text"
          placeholder="Enter employee name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={addEmployee}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {employees.map((emp) => (
          <li
            key={emp.id}
            className="flex justify-between items-center bg-gray-100 p-2 rounded-lg"
          >
            <span>{emp.name}</span>
            <button
              onClick={() => deleteEmployee(emp.id)}
              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EmployeeManager;