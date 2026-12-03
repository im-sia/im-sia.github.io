import Image from "next/image";
import { EventCountdown } from "../components/event-countdown";
import styles from "../styles/event.module.css";
import scrapbook from "../styles/scrapbook.module.css";
import type { InvitationContent } from "../types/invitation";

const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "full",
  timeZone: "Asia/Seoul",
});

function EventCalendar({ date, displayDate }: { date: string; displayDate: string }) {
  const [year, month, eventDay] = date.split("-").map(Number);
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const weekCount = Math.ceil((firstWeekday + lastDay) / weekdays.length);

  return (
    <div className={`${styles.paper} ${styles.calendar}`}>
      <Image className={styles.clip} src="/100days/stickers/profile-clip.svg" width={54} height={88} alt="" unoptimized />
      <table>
        <caption>{year}년 {month}월</caption>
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
                      <time className={styles.eventDay} dateTime={date} aria-label={`${displayDate} 행사`}>
                        {day}
                        <Image className={styles.rays} src="/100days/stickers/cake-rays.svg" width={65} height={52} alt="" unoptimized />
                      </time>
                    ) : day >= 1 && day <= lastDay ? day : null}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const icons = {
  calendar: { width: 30, height: 28 },
  clock: { width: 30, height: 29 },
  pin: { width: 29, height: 32 },
};

const hundredDaysFormatter = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "long",
  timeZone: "Asia/Seoul",
});

function InfoIcon({ name }: { name: keyof typeof icons }) {
  return <Image className={styles.icon} src={`/100days/event/${name}-symbol.webp`} {...icons[name]} alt="" unoptimized />;
}

export function EventSection({ eventDate, hundredDaysDate, time, venue, address }: InvitationContent["event"]) {
  const displayDate = dateFormatter.format(new Date(eventDate));
  const displayHundredDays = hundredDaysFormatter.format(new Date(hundredDaysDate));

  return (
    <section id="event" className={`${styles.event} ${scrapbook.gingham}`} aria-labelledby="event-heading">
      <h2 id="event-heading" className={`${scrapbook.sectionTitle} ${styles.heading}`}>행사 일시 및 장소</h2>
      <div className={styles.spread}>
        <EventCalendar date={eventDate} displayDate={displayDate} />
        <div className={styles.information}>
          <div className={`${styles.paper} ${styles.details}`}>
            <Image className={styles.star} src="/100days/event/event-star.webp" width={49} height={51} alt="" unoptimized />
            <p><InfoIcon name="calendar" /><time dateTime={eventDate}>{displayDate}</time></p>
            <p><InfoIcon name="clock" /><span><strong>{time ?? "시간 추후 안내"}</strong></span></p>
            <p><InfoIcon name="pin" /><span><strong>{venue ?? "장소 추후 안내"}</strong><br />{address ?? "주소 추후 안내"}</span></p>
          </div>
          <div className={styles.actions}>
            <button type="button" disabled>지도 보기 <b aria-hidden="true">›</b></button>
            <button type="button" disabled>일정에 저장 <b aria-hidden="true">›</b></button>
          </div>
        </div>
      </div>
      <EventCountdown date={eventDate} />
      <p className={styles.hundredDaysNote}>
        시아가 태어난 지 100일이 되는 날은<br />
        <time dateTime={hundredDaysDate}>{displayHundredDays}</time>이에요 ♡
      </p>
    </section>
  );
}
