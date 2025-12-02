import React from "react";
import { Link } from "react-router-dom";
import img1 from "../images/tglogo1.png";
// import img2 from "../images/cm.png";

const Navbar = () => {
  return (
    <>
      <div className="topbar">
        <div className="container-fluid text-right">
          <Link to="/register">Signup</Link>
        </div>
      </div>
      <div className="container-fluid">
        <div className="row head-part">
          <div className="col-md-6 d-flex">
            <img src={img1} alt="img1" />
            <div className="h-txt">
              <h3>Mineral Surveillance System (MSS)</h3>
              <p>Department of Mines and Geology, Govt. Telangana</p>
            </div>
          </div>
          {/* <div className="col-md-6 " style={{ textAlign: "right" }}>
            <div className="d-flex">
              <img src={img2} alt="img2" />
              <div className="h-txt2">
                <h3>
                  Sri. A. Revanth Reddy <br></br>Hon’ble Chief Minister
                </h3>
                <p>Government Of Telangana</p>
              </div>
            </div>
          </div> */}
        </div>
      </div>
      <nav>
        <div className="container-fluid">
          <Link to="/">Home</Link>
          <Link to="/about">About </Link>
          <Link to="/props">GPS Data </Link>
          <Link to="/props">WIM </Link>
          <Link to="/props">CCTV Video Stream </Link>
          <Link to="/props">ANPR @ Highways </Link>
          <Link to="/props">Govt Tender Data </Link>
          <Link to="/props">Municipal Building Permission </Link>
          <Link to="/props">Human Resource Deployment </Link>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
