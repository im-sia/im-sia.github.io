"use client";

import { useEffect, useState } from "react";
import styles from "../styles/event.module.css";

const dayMs = 86_400_000;
const koreaOffsetMs = 9 * 3_600_000;

export function EventCountdown({ date }: { date: string }) {
  const [countdown, setCountdown] = useState<{ date: string; days: number }>();

  useEffect(() => {
    let timer: number;
    const eventDay = Date.parse(date) / dayMs;

    function refresh() {
      const koreaTime = Date.now() + koreaOffsetMs;
      const today = Math.floor(koreaTime / dayMs);

      setCountdown({ date, days: eventDay - today });
      timer = window.setTimeout(refresh, (today + 1) * dayMs - koreaTime);
    }

    refresh();
    return () => window.clearTimeout(timer);
  }, [date]);

  const days = countdown?.date === date ? countdown.days : undefined;

  return (
    <p className={styles.countdown} role="status">
      {days === undefined
        ? null
        : days < 0
          ? "시아의 백일잔치를 함께해 주셔서 감사합니다"
          : <>시아의 백일잔치까지 <strong>{days === 0 ? "D-DAY" : `D-${days}`}</strong></>}
    </p>
  );
}
