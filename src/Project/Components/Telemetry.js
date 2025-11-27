import React from "react";
const telem = [
  {
    name: "Vehicle — Loader 101",
    value: "Lat: 12.96, Lon: 78.12",
    status: "Engine Hours: 1245 | Load: 11.4t",
    i: "fa fa-truck",
  },
  {
    name: "Gas Sensor (Sector B)",
    value: "CH₄: 1.2% | CO: 9 ppm",
    status: "Status: Normal",
    i: "fa fa-map-marker",
  },
  {
    name: "Worker Wearables",
    value: "Active: 38 | Alerts: 0",
    status: "Avg HR: 78 bpm",
    i: "fa fa-line-chart",
  },
];
const Telemetry = () => {
  return (
    <div classNameName="telem">
      <h5>Telemetry Snapshot</h5>
      <div className="telemetry-grid">
        {telem.map((telem) => (
          <div className="t-item">
            <div className="icon-box bg-gradient-blue">
              <i className={telem.i}></i>
            </div>
            <div>
              <div className="t-title">{telem.name}</div>
              <div className="t-value">
                {telem.value}
                <br />
                {telem.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Telemetry;
