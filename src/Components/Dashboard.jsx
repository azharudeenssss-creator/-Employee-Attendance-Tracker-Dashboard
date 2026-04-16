import React from "react";
import StatCard from "./StatCard";

function Dashboard({ records }) {
  const totalEmployees = 4; // This should ideally come from a central data source

  const present = records.filter(r => r.status === "Present").length;
  const late = records.filter(r => r.status === "Late").length;
  const absent = totalEmployees - records.length;

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>

      <div className="row">
        <div className="col-md-3">
          <StatCard title="Total Employees" value={totalEmployees} />
        </div>

        <div className="col-md-3">
          <StatCard title="Present" value={present} />
        </div>

        <div className="col-md-3">
          <StatCard title="Late" value={late} />
        </div>

        <div className="col-md-3">
          <StatCard title="Absent" value={absent} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;