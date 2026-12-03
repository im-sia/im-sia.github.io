"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../styles/main.module.css";

const links = [
  ["#cover", "메인 표지"],
  ["#greeting", "초대합니다"],
  ["#profile", "아기 소개"],
  ["#event", "행사 일시 및 장소"],
  ["#growth", "성장 기록"],
  ["#gift", "마음 전하실 곳"],
  ["#share", "초대장 공유"],
  ["#footer", "감사 인사"],
];

export function MainMenu() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }

    function onOutsideClick(event: MouseEvent) {
      const target = event.target;
      if (target instanceof Node && !menu.current?.contains(target) && !toggle.current?.contains(target)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onOutsideClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onOutsideClick);
    };
  }, [open]);

  return (
    <>
      <button
        ref={toggle}
        className={styles["menu-toggle"]}
        type="button"
        aria-expanded={open}
        aria-controls="invitation-menu"
        aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
        onClick={() => setOpen((previous) => !previous)}
      >
        <span />
      </button>
      <nav
        ref={menu}
        id="invitation-menu"
        className={`${styles.menu} ${styles.paper}`}
        aria-label="초대장 메뉴"
        hidden={!open}
      >
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
    </>
  );
}
