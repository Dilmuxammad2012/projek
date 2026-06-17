import { useState, useEffect } from 'react';

export function useCountdown(initialHours, initialMinutes, initialSeconds) {
  const [timeLeft, setTimeLeft] = useState({
    hours: initialHours,
    minutes: initialMinutes,
    seconds: initialSeconds,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds -= 1;
        } else if (minutes > 0) {
          minutes -= 1;
          seconds = 59;
        } else if (hours > 0) {
          hours -= 1;
          minutes = 59;
          seconds = 59;
        }

        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num) => String(num).padStart(2, '0');

  return {
    hours: formatNumber(timeLeft.hours),
    minutes: formatNumber(timeLeft.minutes),
    seconds: formatNumber(timeLeft.seconds),
    totalSeconds: timeLeft.hours * 3600 + timeLeft.minutes * 60 + timeLeft.seconds,
  };
}
