import React, { useEffect, useRef, useState } from "react";

const dataCards = [
  {
    title: "Total Mines Monitored",
    value: "128",
    bg: { backgroundColor: "red" },
  },
  { title: "Active CCTV Feeds", value: "345" },
  { title: "Blast Area Monitoring", value: "12" },
  { title: "Illegal Mining Alerts", value: "03" },
  { title: "Drone Surveillance", value: "9 Active" },
  { title: "Communication Status", value: "Stable" },
  { title: "Patrolling Vehicles", value: "18" },
];

const CarouselSlider = () => {
  const sliderRef = useRef(null);
  const trackRef = useRef(null);
  const interval = 3000;
  const visible = 4;
  const [index, setIndex] = useState(0);
  const autoTimer = useRef(null);

  // Clone cards for loop
  const extendedCards = [...dataCards, ...dataCards.slice(0, visible)];

  useEffect(() => {
    updateSlide();
  }, [index]);

  // -----------------------------------------
  // FIXED: Prevent blank space sliding
  // -----------------------------------------
  const updateSlide = () => {
    const track = trackRef.current;
    const card = track.children[0];
    if (!card) return;

    const style = getComputedStyle(track);
    const gap = parseInt(style.gap || 0);
    const cardWidth = card.offsetWidth + gap;

    const maxMove = (extendedCards.length - visible) * cardWidth; // stop before blank area

    const currentMove = Math.min(index * cardWidth, maxMove);

    track.style.transform = `translateX(-${currentMove}px)`;
  };

  // -----------------------------------------
  // FIXED NEXT LOGIC (prevents blank gap)
  // -----------------------------------------
  const next = () => {
    setIndex((prev) => {
      if (prev + 1 >= dataCards.length + visible) {
        resetTransition();
        return 1;
      }
      return prev + 1;
    });
  };

  const prev = () => {
    setIndex((prev) => {
      if (prev <= 0) {
        resetTransition();
        return dataCards.length - 1;
      }
      return prev - 1;
    });
  };

  const resetTransition = () => {
    const track = trackRef.current;
    track.style.transition = "none";
    updateSlide();
    void track.offsetWidth; // force reflow
    track.style.transition = "";
  };

  const startAuto = () => {
    autoTimer.current = setInterval(next, interval);
  };

  const stopAuto = () => {
    clearInterval(autoTimer.current);
  };

  useEffect(() => {
    startAuto();
    window.addEventListener("resize", updateSlide);

    return () => {
      stopAuto();
      window.removeEventListener("resize", updateSlide);
    };
  }, []);

  return (
    <div
      className="data-slider"
      ref={sliderRef}
      onMouseEnter={stopAuto}
      onMouseLeave={startAuto}
    >
      <button className="data-arrow data-prev" onClick={prev}>
        ❮
      </button>

      <div className="data-track" ref={trackRef}>
        {extendedCards.map((c, i) => (
          <div className={`data-card dc-${(i % 4) + 1}`} key={i}>
            <h4>{c.title}</h4>
            <p>{c.value}</p>
          </div>
        ))}
      </div>

      <button className="data-arrow data-next" onClick={next}>
        ❯
      </button>
    </div>
  );
};

export default CarouselSlider;
