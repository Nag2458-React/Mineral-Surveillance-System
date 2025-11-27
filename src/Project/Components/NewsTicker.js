import React, { useRef, useState } from "react";

const Ticker = () => {
  const tickerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const tickers = [
    { tickName: "Active Alerts :", count: 4, bg: { backgroundColor: "red" } },
    {
      tickName: "Cameras Online :",
      count: 46,
      bg: { backgroundColor: "#850606ff" },
    },
    {
      tickName: "Sensors Healthy :",
      count: "92%",
      bg: { backgroundColor: "#2965d4ff" },
    },
    { tickName: "Dumpers :", count: 4, bg: { backgroundColor: "#DB3069" } },
    { tickName: "Excavators :", count: 3, bg: { backgroundColor: "#F5D547" } },
    { tickName: "Jeeps :", count: 2, bg: { backgroundColor: "#2FBF71" } },
    { tickName: "Conveyor :", count: 3, bg: { backgroundColor: "#F26419" } },
    {
      tickName: "Air Quality :",
      count: 125,
      bg: { backgroundColor: "#7E57C2" },
    },
    {
      tickName: "Temperature :",
      count: "42°C",
      bg: { backgroundColor: "#29B6F6" },
    },
    {
      tickName: "Biast Status :",
      count: "ON",
      bg: { backgroundColor: "#66BB6A" },
    },
    { tickName: "Dust :", count: 72, bg: { backgroundColor: "#FFA726" } },
    { tickName: "Gas :", count: 480, bg: { backgroundColor: "#EF5350" } },
  ];

  const handleToggle = () => {
    const ticker = tickerRef.current;

    if (!isPaused) {
      ticker.style.animationPlayState = "paused";
    } else {
      ticker.style.animationPlayState = "running";
    }

    setIsPaused(!isPaused);
  };

  return (
    <div className="ticker-wrapper">
      <div className="ticker" ref={tickerRef}>
        <div className="ticker-content">
          {tickers.map((tick, index) => (
            <a href="#" key={index}>
              <div className="ticker-item" style={tick.bg}>
                <span className="left-text">{tick.tickName}</span>
                <span className="right-text">{tick.count}</span>
              </div>
            </a>
          ))}
        </div>
      </div>

      <button className="toggle-btn" onClick={handleToggle}>
        {isPaused ? "▶" : "⏸"}
      </button>
    </div>
  );
};

export default Ticker;
