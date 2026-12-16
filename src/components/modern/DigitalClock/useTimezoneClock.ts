import { useState, useEffect } from "react";

const getFormattedTime = (timeZone: string): string => {
  try {
    return new Date().toLocaleTimeString("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return "00:00:00";
  }
};

export const useTimezoneClock = (timeZone: string): string => {
  const [time, setTime] = useState(() => getFormattedTime(timeZone));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getFormattedTime(timeZone));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeZone]);

  return time;
};
