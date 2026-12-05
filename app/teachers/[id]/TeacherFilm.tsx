"use client";

// ═══════════════════════════════════════════════════════════
//  연간 계획서 영상 띠 — 프로필과 연간 계획서 사이
//
//  · 재생 버튼을 누르기 전에는 영상을 내려받지 않습니다(썸네일만 보입니다).
//  · 누르면 그 자리에서 소리와 함께 바로 재생됩니다.
//    (버튼을 누른 순간에 재생을 걸어야 아이폰에서도 한 번에 재생됩니다)
//  · 영상 목록은 lib/teacherFilm.ts 에 있습니다.
// ═══════════════════════════════════════════════════════════
import { useRef, useState } from "react";
import type { TeacherFilm as Film } from "@/lib/teacherFilm";

export default function TeacherFilm({
  film,
  name,
  hasPlan,
}: {
  film: Film;
  name: string;
  /** 아래에 연간 계획서가 있으면 "계획서 자세히 보기" 링크를 보여 줍니다 */
  hasPlan: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  };

  return (
    <section className="tv-band" aria-label={`${name} 선생님 연간 계획서 영상`}>
      <div className="tv-band-copy">
        <p className="tv-kicker">ANNUAL PLAN FILM</p>
        <h3>
          1년의 계획,<br /> 영상으로 먼저 보세요
        </h3>
        <p className="tv-band-sub">
          {film.title} <span aria-hidden="true">·</span> {film.length}
        </p>
        {hasPlan && (
          <a className="tv-band-link" href="#plan">
            계획서 자세히 보기 <span aria-hidden="true">↓</span>
          </a>
        )}
      </div>

      <div className="tv-band-video">
        <div className="tv-frame">
          <video
            ref={video}
            src={film.src}
            poster={film.poster}
            preload="none"
            playsInline
            controls={started}
            controlsList="nodownload"
            onEnded={() => setStarted(false)}
          />
          {!started && (
            <button
              className="tv-cover"
              type="button"
              onClick={play}
              aria-label={`${name} 선생님 연간 계획서 영상 재생 (${film.length})`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={film.poster} alt="" loading="lazy" decoding="async" />
              <span className="tv-play" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M8 5.2v13.6a.9.9 0 0 0 1.37.77l11-6.8a.9.9 0 0 0 0-1.54l-11-6.8A.9.9 0 0 0 8 5.2z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
