"use client";

import Script from "next/script";
import { useState } from "react";
import { invitationShare } from "../data/share";
import styles from "../styles/share.module.css";

const kakaoKey = process.env.NEXT_PUBLIC_KAKAO_JAVASCRIPT_KEY;
const { url, title, description, image } = invitationShare;
const link = { mobileWebUrl: url, webUrl: url };
const feed = {
  objectType: "feed" as const,
  content: { title, description, imageUrl: image.url, imageWidth: image.width, imageHeight: image.height, link },
  buttons: [{ title: "초대장 보기", link }],
};

type KakaoSdk = {
  init(key: string): void;
  isInitialized(): boolean;
  Share: { sendDefault(settings: typeof feed): void };
};

export function ShareActions() {
  const [feedback, setFeedback] = useState("");
  const [showLink, setShowLink] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setShowLink(false);
      setFeedback("초대장 링크가 복사되었어요 ♡");
    } catch {
      setShowLink(true);
      setFeedback("자동 복사가 어려워요. 아래 주소를 직접 복사해 주세요.");
    }
  }

  async function shareInvitation() {
    setFeedback("");
    const kakao = (window as Window & { Kakao?: KakaoSdk }).Kakao;
    if (kakaoKey && kakao) {
      try {
        if (!kakao.isInitialized()) kakao.init(kakaoKey);
        await kakao.Share.sendDefault(feed);
        return;
      } catch {
        // The system share sheet or clipboard can still share the invitation.
      }
    }
    if (navigator.share) {
      try {
        await navigator.share({ title, text: description, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    await copyLink();
  }

  return (
    <>
      {kakaoKey && (
        <Script
          src="https://t1.kakaocdn.net/kakao_js_sdk/2.8.5/kakao.min.js"
          integrity="sha384-v6JKY3z4FUkWq21oZDHZe74YvuPk/WUrVLrDHTBojHXClOSa3iXy7sCXPY1jkFbj"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      )}
      <div className={styles.actions}>
        <button type="button" onClick={shareInvitation}>카카오톡 공유하기</button>
        <button type="button" onClick={copyLink}>초대장 링크 복사하기</button>
      </div>
      <p className={styles.feedback} role="status">{feedback}</p>
      {showLink && <input className={styles.manualLink} aria-label="초대장 링크" readOnly value={url} onFocus={(event) => event.currentTarget.select()} />}
    </>
  );
}
