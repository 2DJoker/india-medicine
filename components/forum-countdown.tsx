"use client";

import { useEffect, useMemo, useState } from "react";

type TimerValues = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function calculateDiff(targetDate: string): TimerValues {
  const target = new Date(targetDate).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

export function ForumCountdown({ targetDate }: { targetDate: string }) {
  const [timer, setTimer] = useState<TimerValues>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const updateTimer = () => {
      setTimer(calculateDiff(targetDate));
    };

    updateTimer();
    const interval = setInterval(() => {
      updateTimer();
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const tiles = useMemo(
    () => [
      { label: "Days", value: timer.days },
      { label: "Hours", value: timer.hours },
      { label: "Minutes", value: timer.minutes },
      { label: "Seconds", value: timer.seconds }
    ],
    [timer]
  );

  return (
    <section className="countdown" aria-label="Forum countdown">
      {tiles.map((tile) => (
        <article key={tile.label} className="countdown-tile">
          <strong>{String(tile.value).padStart(2, "0")}</strong>
          <span>{tile.label}</span>
        </article>
      ))}
    </section>
  );
}
