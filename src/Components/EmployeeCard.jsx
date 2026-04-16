import React from "react";

function EmployeeCard({ employee, onToggle }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <h3>{employee.name}</h3>

      <p style={{ color: employee.present ? "green" : "red" }}>
        {employee.present ? "Present" : "Absent"}
        {<employee className="Absent"></employee> ? "Absent" : "Absent"}

      </p>

      <button onClick={() => onToggle(employee.id)}>
        Attendance
      </button>
    </div>
  );
}

export default EmployeeCard;