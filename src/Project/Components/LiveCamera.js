import React from "react";
import CC1 from "../images/cctv1.png";
import CC2 from "../images/cctv2.png";
const LiveCamera = () => {
  const CCTV = [
    {
      img: CC1,
      name: "PIT",
      bg: {
        backgroundColor: "rgb(95 73 209)",
        color: "#fff",
        textAlign: "center",
        padding: "7px",
      },
    },
    {
      img: CC2,
      name: "Haul Road",
      bg: {
        backgroundColor: "rgb(95 73 209)",
        color: "#fff",
        textAlign: "center",
        padding: "7px",
      },
    },
  ];
  return (
    <div>
      <h5>Live Camera Wall</h5>
      <div className="row">
        {CCTV.map((tv) => (
          <div className="col-md-6">
            <div className="cctv">
              <img src={tv.img} style={{ width: "100%" }} alt="nameWSS" />
              <h6 style={tv.bg}>{tv.name}</h6>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveCamera;
