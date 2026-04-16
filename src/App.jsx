import React, { useState, useEffect } from "react";
import Attendance from "./Components/Attendance";
import EmployeeManager from "./Components/EmployeeManager";
import Sidebar from "./Components/Siderbar";
import EmployeeList from "./Components/EmployeeList";
import Login from "./Components/Login";
import "./App.css";

function App() {
  const [records, setRecords] = useState([]);
  const [employees, setEmployees] = useState([
    "Harry Brook",
    "Zayan Al-Khatib",
    "Alice Johnson",
    "Bob Smith"
  ]);
  const [activePage, setActivePage] = useState("dashboard");

  // Load from localStorage
  useEffect(() => {
    const savedRecords = localStorage.getItem("attendance");
    const savedEmployees = localStorage.getItem("employees");

    if (savedRecords) setRecords(JSON.parse(savedRecords));
    if (savedEmployees) setEmployees(JSON.parse(savedEmployees));
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem("attendance", JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  const today = new Date().toLocaleDateString();
  const todayRecords = records.filter(r => r.date === today);

  const present = todayRecords.length;
  const late = todayRecords.filter(r => r.status === "Late").length;
  const absent = employees.length - present;

  return (
    <div className="app">
      <Sidebar setActivePage={setActivePage} />

      <div className="main">
        {activePage === "dashboard" && (
          <>
            <h2>Dashboard</h2>
            <div className="stats">
              <div className="card">Present: {present}</div>
              <div className="card">Late: {late}</div>
              <div className="card">Absent: {absent}</div>
            </div>
          </>
        )}

        {activePage === "attendance" && (
          <Attendance
            records={records}
            setRecords={setRecords}
            employees={employees}
          />
        )}

        {activePage === "employees" && (
          <>
            <EmployeeManager
              employees={employees}
              setEmployees={setEmployees}
              records={records}
              setRecords={setRecords}
            />
            <EmployeeList employees={employees} />
            
          </>
        )}
      </div>
    </div>
  );
}

export default App;