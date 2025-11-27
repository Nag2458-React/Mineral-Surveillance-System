import React from "react";

const Incidents = () => {
  const Incidents = [
    {
      name: "Incidents (30d)",
      val: 24,
      avg: "Trend: ↑12% vs prev month",
      bg: { backgroundColor: "#00BCD4" },
    },
    {
      name: "Avg Response Time",
      val: "18 min",
      avg: "SLA 20m",
      bg: { backgroundColor: "rgb(156 100 255)" },
    },
    {
      name: "Inspections Completed",
      val: 142,
      avg: "Backlog: 8",
      bg: { backgroundColor: "#E91E63" },
    },
    {
      name: "PPE Compliance Rate",
      val: "96%",
      avg: "Target: 100%",
      bg: { backgroundColor: "#e58900" },
    },
  ];
  return (
    <div>
      <div className="row">
        {Incidents.map((inc) => (
          <div className="col-md-6">
            <div className="inc" style={inc.bg}>
              <h5>{inc.name}</h5>
              <span>{inc.val}</span>
              <p>{inc.avg}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Incidents;
