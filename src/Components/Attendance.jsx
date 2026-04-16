import React, { useState } from "react";

function Attendance({ records, setRecords, employees }) {
  const [selectedEmployee, setSelectedEmployee] = useState("");

  const markAttendance = () => {
    if (!selectedEmployee) return;

    const today = new Date().toLocaleDateString();

    const already = records.find(
      (r) => r.name === selectedEmployee && r.date === today
    );

    if (already) {
      alert("Already marked today");
      return;
    }

    const now = new Date();
    const time = now.toLocaleTimeString();

    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const cutoffMinutes = 9 * 60 + 15;

    const newRecord = {
      name: selectedEmployee,
      checkIn: time,
      date: today,
      status: currentMinutes > cutoffMinutes ? "Late" : "Present",
    };

    setRecords([...records, newRecord]);
    setSelectedEmployee("");
  };

  const today = new Date().toLocaleDateString();

  return (
    <div>
      <h2>Attendance</h2>

      <select
        value={selectedEmployee}
        onChange={(e) => setSelectedEmployee(e.target.value)}
      >
        <option value="">Select Employee</option>
        {employees.map((emp, i) => (
          <option key={i} value={emp}>
            {emp}
          </option>
        ))}
      </select>

      <button onClick={markAttendance} disabled={!selectedEmployee}>
        Mark Attendance
      </button>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Check In</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp, i) => {
            const record = records.find(
              (r) => r.name === emp && r.date === today
            );

            return (
              <tr key={i}>
                <td>{emp}</td>
                <td>{record ? record.checkIn : "-"}</td>
                <td>{record ? record.status : "Absent"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;