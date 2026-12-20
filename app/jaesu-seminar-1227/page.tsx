// ═══════════════════════════════════════════════════════════
//  /jaesu-seminar-1227  —  2028 재수선행반 설명회 (1차 12/27 일 · 2차 1/2 토)
//
//  12/5 · 12/12 설명회(/jaesu-seminar)와 같은 화면 틀 · 같은 신청서입니다.
//  보내는 항목과 주소(/api/reserve)가 같아 같은 구글 시트에 쌓이고,
//  eventId(1차 event-jaesu-1227 · 2차 event-jaesu-0102)로 구분됩니다.
//  글 · 일시 · 정원은 전부 seminarData.ts 에 있습니다.
// ═══════════════════════════════════════════════════════════
import Script from "next/script";
import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "../SiteHeader";
import SiteFooter from "../SiteFooter";
import { quickMenuMarkup } from "../quickMenu";
import { reserveModalMarkup } from "../event/reserveModal";
import { winterFinalStyles } from "../winter-final/winterFinalStyles";
import { winterFinalScript } from "../winter-final/winterFinalScript";
import { hero, intro, program, ROUNDS, notice, PLACE, TEL, TARGETS, CAPACITY } from "./seminarData";

export const metadata: Metadata = {
  title: "2028 재수선행반 설명회 (12/27 · 1/2) — 다인에듀 동탄점",
  description:
    "한 번 더, 이번엔 제대로. 1차 2026년 12월 27일(일) 오후 2시 · 2차 2027년 1월 2일(토) 오후 2시 · 다인에듀 동탄 6층 본관 · 2028학년도 수능 재도전 수험생 및 학부모 대상.",
};

/** 한 페이지에 폼이 2개 — 겹치지 않게 id 에만 회차 꼬리표를 붙입니다(name 은 그대로) */
const FORM_IDS = [
  "reserve", "rvHeading", "rvForm", "rvName", "rvPhone", "rvSchool",
  "rvGrade", "rvCompanion", "rvSource", "rvAgreeAll", "rvMsg", "rvSubmit",
  "rvDone", "rvDoneHeading",
];
function withSuffix(html: string, sfx: string) {
  let out = html;
  for (const id of FORM_IDS) {
    out = out.split(`id="${id}"`).join(`id="${id}-${sfx}"`);
    out = out.split(`for="${id}"`).join(`for="${id}-${sfx}"`);
  }
  return out;
}

/** 진행 순서 표를 보여 줄지 */
const SHOW_PROGRAM: boolean = true;

/** 설명회가 끝나면 true 로 — 배지 · 버튼이 "마감" 으로 바뀌고 신청서가 닫힙니다 */
const CLOSED: boolean = false;

export default function JaesuSeminar1227Page() {
  return (
    <main className="dn-body ev-page ev-view wf-page">
      <style dangerouslySetInnerHTML={{ __html: winterFinalStyles }} />
      <SiteHeader />

      {/* ── 상단 키비주얼 ── */}
      <section className="ev-kv">
        <div className="ev-wrap">
          <nav className="ev-crumb ev-crumb-inv" aria-label="현재 위치">
            <Link href="/">홈</Link>
            <span aria-hidden="true">›</span>
            <Link href="/event">이벤트 · 설명회</Link>
            <span aria-hidden="true">›</span>
            <b>설명회</b>
          </nav>

          <div className="ev-kv-badges">
            <span className={`ev-state ev-state-${CLOSED ? "closed" : "open"}`}>{CLOSED ? "마감" : "접수중"}</span>
            <span className="ev-kind ev-kind-inv">설명회</span>
            {TARGETS.map((t) => (
              <span className="ev-badge ev-badge-inv" key={t}>{t}</span>
            ))}
          </div>

          <h1 className="ev-kv-title">{hero.title}</h1>
          <p className="ev-kv-lead">{hero.lead}</p>
        </div>
      </section>

      {/* ── 요약표 ── */}
      <section className="ev-sec ev-sec-tight">
        <div className="ev-wrap">
          <div className="ev-summary">
            <dl className="ev-summary-grid">
              <div>
                <dt>일시</dt>
                <dd>1차 12.27(일) 오후 2시 · 2차 1.2(토) 오후 2시</dd>
              </div>
              <div>
                <dt>대상</dt>
                <dd>2028학년도 수능 재도전 수험생 및 학부모</dd>
              </div>
              <div>
                <dt>장소</dt>
                <dd>{PLACE}</dd>
              </div>
              <div>
                <dt>정원</dt>
                <dd>{CAPACITY}</dd>
              </div>
            </dl>

            <div className="ev-summary-act">
              {CLOSED ? (
                <span className="ev-book-btn is-off">접수 마감</span>
              ) : (
                <a className="ev-book-btn" href="#reserve">예약하기</a>
              )}
              <p className="ev-summary-help">
                {CLOSED
                  ? "다음 일정은 공지사항으로 안내드립니다."
                  : "1차 · 2차 중 편한 날짜를 고르세요 · 정원이 차면 접수가 마감됩니다."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 본문 ── */}
      <section className="ev-sec">
        <div className="ev-wrap ev-body-grid">
          <div className="ev-body-main">
            <figure className="ev-poster">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/poster-jaesu-1227.jpg?v=2" alt={`${hero.short} 안내 포스터 — RE:START · 1차 12.27(일) · 2차 1.2(토) 오후 2시`}
                   loading="lazy" decoding="async" />
            </figure>

            <div className="ev-block">
              <h2 className="ev-h2">설명회 안내</h2>
              {intro.body.map((p, i) => (
                <p className="ev-p" key={i}>{p}</p>
              ))}
              <p className="ev-p">
                {intro.info.map((l, i) => (
                  <span key={i}>{l}{i < intro.info.length - 1 && <br />}</span>
                ))}
              </p>
            </div>

            {/* 진행 순서 — 잠시 숨겨 두었습니다. 다시 보이게 하려면 위 SHOW_PROGRAM 을 true 로 */}
            {SHOW_PROGRAM && (
            <div className="ev-block">
              <h2 className="ev-h2">진행 순서 <small style={{ fontSize: ".62em", fontWeight: 600, color: "#8A8F98" }}>1차 · 2차 동일</small></h2>
              <ol className="ev-program">
                {program.map((p) => (
                  <li key={p.time}>
                    <span className="ev-program-time">{p.time}</span>
                    <span className="ev-program-desc">{p.desc}</span>
                  </li>
                ))}
              </ol>
            </div>
            )}

            <div className="ev-block">
              <h2 className="ev-h2">유의사항</h2>
              <ul className="ev-notice">
                {notice.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── 우측 — 예약 신청서 (회차를 누르면 그 자리에서 펼쳐집니다) ── */}
          <aside className="ev-aside">
            {CLOSED ? (
              <div className="ev-aside-card ev-aside-closed" id="reserve">
                <span className="ev-state ev-state-closed">마감</span>
                <h3 className="ev-aside-title">접수가 마감되었습니다</h3>
                <p className="ev-aside-desc">
                  다음 일정은 공지사항으로 안내드립니다.
                </p>
                <Link className="ev-book-btn ev-book-btn-full" href="/event">다른 일정 보기</Link>
              </div>
            ) : (
            <div className="ev-aside-card wf-pick" id="reserve">
              <span className="ev-state ev-state-open">접수중</span>
              <h3 className="ev-aside-title">예약 신청서</h3>
              <p className="ev-aside-desc wf-warn">
                ※ 1차와 2차는 같은 내용입니다. 편한 날짜를 골라 신청해 주세요.
              </p>

              <div className="wf-rounds">
                {ROUNDS.map((r) => (
                  <div className="wf-item" key={r.key}>
                    <button
                      className="wf-round"
                      type="button"
                      aria-expanded="false"
                      aria-controls={`wfPanel-${r.key}`}
                    >
                      <span className="wf-grade">
                        <b>{r.name}</b>
                      </span>
                      <span className="wf-when">
                        <b>{r.day}</b>
                        <span>{r.time}</span>
                      </span>
                      <span className="wf-go">
                        예약 신청서 열기 <i aria-hidden="true">˅</i>
                      </span>
                    </button>

                    <div className="wf-panel" id={`wfPanel-${r.key}`} hidden>
                      <div
                        dangerouslySetInnerHTML={{
                          __html: withSuffix(
                            reserveModalMarkup({
                              id: r.eventId,
                              title: `${hero.short} — ${r.name}`,
                              date: `${r.year}.${r.day} ${r.time}`,
                              targets: "2028학년도 수능 재도전 수험생 및 학부모",
                              place: PLACE,
                            }),
                            r.key
                          ),
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="wf-tel">
                문의 <a href={`tel:${TEL.replace(/[^0-9]/g, "")}`}>{TEL}</a>
              </p>
            </div>
            )}
          </aside>
        </div>
      </section>

      <SiteFooter />

      {/* 모바일 하단 고정 버튼 */}
      <div className="ev-fixcta">
        <span className="ev-fixcta-info">
          <b>12.27(일) · 1.2(토)</b>
          <em>오후 2시 · 1차 · 2차</em>
        </span>
        {CLOSED ? (
          <span className="ev-book-btn is-off">접수 마감</span>
        ) : (
          <a className="ev-book-btn" href="#reserve">예약하기</a>
        )}
      </div>

      <div dangerouslySetInnerHTML={{ __html: quickMenuMarkup }} />

      <Script
        id="jaesu-seminar-1227-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: winterFinalScript }}
      />
    </main>
  );
}
