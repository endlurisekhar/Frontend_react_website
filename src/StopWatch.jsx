import React, { useState, useRef } from "react";

function StopWatch() {
  const [time, setTime] = useState(0);
  const timerRef = useRef(null); // store interval id

  // Start stopwatch
  const startTimer = () => {
    if (timerRef.current !== null) return; // prevent multiple intervals
    timerRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  // Stop stopwatch
  const stopTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  // Reset stopwatch
  const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
    setTime(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>⏱ Stopwatch: {time}s</h2>
      <button onClick={startTimer}>▶ Start</button>
      <button onClick={stopTimer}>⏸ Stop</button>
      <button onClick={resetTimer}>🔄 Reset</button>
    </div>
  );
}

export default StopWatch;
