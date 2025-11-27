import React from "react";
import NewsTicker from "../Components/NewsTicker";
import SliderCarousel from "../Components/SliderCarousel";
import LiveCamera from "../Components/LiveCamera";
import Incidents from "../Components/Incidents";
import Events from "../Components/Events";
import Telemetry from "../Components/Telemetry";
import VehicleTracking from "../Components/VehicleTracking";
import UserPieChart from "../Components/PieChart";
import UserCharts from "../Components/PieChart1";
import BarChart1 from "../Components/BarChart1";

const Home = () => {
  return (
    <div className="home">
      <div className="container-fluid">
        <NewsTicker />
        <div className="row">
          <div className="col-md-6">
            <SliderCarousel />
            <LiveCamera />
          </div>
          <div className="col-md-6">
            <Incidents />
          </div>
        </div>
        <div className="event">
          <div className="row">
            <div className="col-md-6">
              <Events />
            </div>
            <div className="col-md-6">
              <Telemetry />
            </div>
          </div>
        </div>
        <div className="tracking">
          <VehicleTracking />
        </div>
        <div className="charts">
          <h5>Users Chart By City , Gender and University</h5>
          <div className="row">
            <div className="col-md-4 text-center">
              <UserCharts />
            </div>
            <div className="col-md-4 text-center">
              <UserPieChart />
            </div>
            <div className="col-md-4">
              <BarChart1 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
