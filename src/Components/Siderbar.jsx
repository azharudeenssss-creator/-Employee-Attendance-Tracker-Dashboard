import React from "react";

function Sidebar({ setActivePage }) {
  return (
    <div className="sidebar">
      <button onClick={() => setActivePage("dashboard")}>Dashboard</button>
       <button onClick={() => setActivePage("employees")}>Employees</button>
      <button onClick={() => setActivePage("attendance")}>Attendance</button>
       <button onClick={() => setActivePage("Employee List")}>EmployeeList</button>
     
    </div>
  );
}

export default Sidebar;