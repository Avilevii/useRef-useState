import React, { useState, useRef } from "react";

export default function SetInterval() {
  const [second, setSecond] = useState(0);
  const id = useRef<number | null>(null);
  const startTime = () => {
    if (!id.current) {
      id.current = setInterval(() => {
        setSecond((prev) => prev + 1);
      }, 1000);
    }
  };
  const stopTime = () => {
    clearInterval(id.current);
    id.current = null;
  };
  return (
    <div>
      <p>{second}</p>
      <button onClick={() => startTime()}>Start</button>
      <button onClick={() => stopTime()}>Stop</button>
    </div>
  );
}
