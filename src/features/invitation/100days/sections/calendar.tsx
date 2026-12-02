import { Sticker } from "../components/sticker";
import styles from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

type CalendarProps = InvitationContent["calendar"] & { venue: string };

export function CalendarSection({ heading, dateTime, displayDateTime, venue }: CalendarProps) {
  const [year, month, eventDay] = dateTime.slice(0, 10).split("-").map(Number);
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const weekCount = Math.ceil((firstWeekday + lastDay) / weekdays.length);

  return (
    <section className={`${styles.section} ${styles.calendar}`}>
      <h2 className={styles.heading}>{heading}</h2>
      <div className={styles.calendarPage}>
        <span className={styles.clip} aria-hidden="true" />
        <table className={styles.calendarTable}>
          <caption className={styles.month}>{year}년 {month}월</caption>
          <thead>
            <tr>{weekdays.map((day) => <th scope="col" key={day}>{day}</th>)}</tr>
          </thead>
          <tbody>
            {Array.from({ length: weekCount }, (_, week) => (
              <tr key={week}>
                {weekdays.map((weekday, index) => {
                  const day = week * weekdays.length + index - firstWeekday + 1;
                  return (
                    <td key={weekday}>
                      {day === eventDay ? (
                        <time className={styles.eventDay} dateTime={dateTime} aria-label={displayDateTime}>{day}</time>
                      ) : day >= 1 && day <= lastDay ? day : null}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <Sticker name="star" className={styles.calendarStar} />
      </div>
      <p className={styles.eventDetails}><time dateTime={dateTime}>{displayDateTime}</time></p>
      <p>{venue}</p>
    </section>
  );
}
