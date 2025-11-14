'use client';
import { useState, useEffect } from 'react';

type CountdownTimerProps = {
  expiryTimestamp: string;
};

export function CountdownTimer({ expiryTimestamp }: CountdownTimerProps) {
  const calculateTimeLeft = () => {
    const difference = +new Date(expiryTimestamp) - +new Date();
    let timeLeft = { hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        hours: Math.floor(difference / (1000 * 60 * 60)),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });
  
  if (!isClient) {
    return null;
  }

  const formatTime = (time: number) => time.toString().padStart(2, '0');

  const hasTimeLeft = timeLeft.hours > 0 || timeLeft.minutes > 0 || timeLeft.seconds > 0;

  if (!hasTimeLeft) {
    return <div className="text-xs font-bold text-white bg-black/50 px-2 py-1 rounded-full">¡Oferta Terminada!</div>;
  }

  return (
    <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-black/50 px-2 py-1 rounded-fulltabular-nums">
      <span>{formatTime(timeLeft.hours)}:</span>
      <span>{formatTime(timeLeft.minutes)}:</span>
      <span>{formatTime(timeLeft.seconds)}</span>
    </div>
  );
}
