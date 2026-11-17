'use client';

import { useEffect, useState } from 'react';
import { NEXA_CONFIG } from '@/config/nexa';

export default function IndiaClock() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);
      setTime(formatted);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const city = NEXA_CONFIG.CITY?.trim();

  return (
    <span id="india-clock" className="inline-flex items-center gap-1.5 font-mono">
      {city ? `${city} · ` : ''}
      {time || '--:--:--'} IST
    </span>
  );
}
