import Image from "next/image";
import BackgroundMusic from "./BackgroundMusic";
import styles from "./cover.module.css";

export default function InvitationCover({ guestsEnabled = false, rsvpEnabled = false }: { guestsEnabled?: boolean; rsvpEnabled?: boolean }) {
  return (
    <header className={styles.cover}>
      <div className={styles.scene}>
        <div className={styles.musicControl}><BackgroundMusic /></div>
        <p className={styles.eyebrow}>Wedding Invitation</p>
        <div className={styles.portrait}>
          <Image
            className={styles.photo}
            src="/love/photos/photo-20.webp"
            alt="함께 웃고 있는 신랑 박상혁과 신부 최은정"
            fill
            preload
            unoptimized
          />
          <Image className={styles.blossom} src="/love/spring-blossom.webp" alt="" width={560} height={840} unoptimized loading="eager" />
        </div>

        <div className={styles.caption}>
          <p className={styles.englishNames} aria-hidden="true">
            <span>SangHyeok</span>{" "}
            <span><i>&amp;</i> EunJung</span>
          </p>

          <div className={styles.details}>
            <svg className={styles.floret} width="106" height="22" viewBox="0 0 106 22" fill="none" aria-hidden="true">
              <path d="M0 11h39m28 0h39" stroke="currentColor" strokeWidth=".65" />
              <path d="M42 11q-7 0-11-5 7 .5 11 5Zm22 0q7 0 11-5-7 .5-11 5ZM38 11q-6 0-9 4.5 6 0 9-4.5Zm30 0q6 0 9 4.5-6 0-9-4.5Z" fill="currentColor" />
              <path d="M53 2c3-2 5 2 3 6 4-3 8-1 7 2 1 3-3 5-7 3 4 3 3 7 0 7-2 2-4-1-3-6 0 5-2 8-4 6-3 0-4-4 0-7-4 2-8 0-7-3-1-3 3-5 7-2-2-4 0-8 4-6Z" fill="#f4dcda" stroke="currentColor" strokeWidth=".8" />
              <circle cx="52.5" cy="11" r="1.8" fill="currentColor" />
            </svg>
            <h1 className={styles.koreanNames}>박상혁 <span aria-hidden="true">&amp;</span><span className={styles.srOnly}>그리고</span> 최은정<span className={styles.srOnly}>, 결혼합니다</span></h1>
            <p className={styles.date}><time dateTime="2027-03-06T11:00:00+09:00">2027년 3월 6일 토요일 · 오전 11시</time></p>
            <p className={styles.venue}>기흥 ICT밸리 컨벤션<span>A동 B1 그랑데홀</span></p>
            <a className={styles.scrollLink} href="#invitation" aria-label="초대의 글로 내려가기">
              <svg width="16" height="24" viewBox="0 0 16 24" fill="none" aria-hidden="true">
                <path d="M8 1v21m-6-7 6 7 6-7" stroke="currentColor" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <nav className={styles.navigation} aria-label="청첩장 바로가기">
        <a href="#invitation">초대의 글</a>
        <a href="#gallery">사진</a>
        <a href="#location">오시는 길</a>
        <a href="#gifts">마음 전하기</a>
        {rsvpEnabled && <a href="#rsvp">참석 여부</a>}
        {guestsEnabled && <a href="#guestbook">방명록</a>}
      </nav>
    </header>
  );
}
