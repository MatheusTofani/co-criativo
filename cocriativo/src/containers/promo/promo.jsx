"use client";
import React, { useState, useEffect } from "react";

const Promo = () => {
  const twelveHours = 12 * 60 * 60; 
  const [timeLeft, setTimeLeft] = useState(twelveHours);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  return (
    <div className="bg-yellow-300 text-black text-center py-2 font-bold">
      10% de desconto em todos produtos! | Acaba em: {formatTime(timeLeft)}
    </div>
  );
};

export default Promo;
