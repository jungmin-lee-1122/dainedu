// ═══════════════════════════════════════════════════════════
//  강사 상세 — 약력 정리 (EDUCATION / CAREER / PREVIOUS)
//
//  관리자(강사 정보)의 "약력" 칸은 선생님마다
//    "현) 다인에듀, 메가스터디 러셀, 평촌 이안학원"
//    "전) 목동 이투스앤써 강사, 강남하이퍼 강사"
//  처럼 한 줄에 여러 곳을 쉼표로 적어 두었습니다.
//  상세페이지에서는 송문용 선생님 카드처럼 한 곳씩 나눠
//    EDUCATION  학력 줄 + 약력 중 학교 · 학위 줄
//    CAREER     현) 줄
//    PREVIOUS   전) 줄
//  로 보여 줍니다. 관리자에 적힌 글은 바꾸지 않고, 보여 주는 방식만 바꿉니다.
// ═══════════════════════════════════════════════════════════

export type SplitCareer = { edu: string[]; now: string[]; past: string[] };

const NOW_RE = /^\(?\s*(현|現)\s*\)\s*/;
const PAST_RE = /^\(?\s*(전|前)\s*\)\s*/;
/* 접두어가 없는 줄 중 학교 · 학위로 보이는 것 */
const EDU_RE = /(대학교|대학원|대학|대\s|대$|석사|박사|학사|졸업|전문사|주립대|학과)/;

function clean(line: string) {
  return line
    .replace(/\\/g, "")
    .replace(/^[\s\-–·•]+/, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** "수지 , 평촌 대치메이드, 중계 명인 학원" → ["수지 · 평촌 대치메이드", "중계 명인 학원"] */
function splitPlaces(text: string) {
  /* 쉼표 뒤에 띄어쓰기가 있을 때만 나눕니다 — "서초,신촌,송파" 처럼 붙여 쓴 것은 한 곳으로 둡니다 */
  const parts = text.split(/\s*,\s+/).map((p) => p.trim()).filter(Boolean);
  const out: string[] = [];
  let carry = "";
  for (const p of parts) {
    if (p.length <= 2) {
      carry = carry ? `${carry} · ${p}` : p;
      continue;
    }
    out.push(carry ? `${carry} · ${p}` : p);
    carry = "";
  }
  if (carry) out.push(carry);
  return out;
}

function uniq(list: string[]) {
  const seen = new Set<string>();
  return list.filter((v) => {
    const k = v.replace(/\s+/g, "");
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

export function splitCareer(career: string[], school?: string): SplitCareer {
  const edu: string[] = [];
  const now: string[] = [];
  const past: string[] = [];

  if (school) {
    for (const s of school.split(/\s+·\s+/)) {
      const v = clean(s);
      if (v) edu.push(v);
    }
  }

  for (const raw of career) {
    const line = clean(raw);
    if (!line) continue;
    if (NOW_RE.test(line)) now.push(...splitPlaces(line.replace(NOW_RE, "")));
    else if (PAST_RE.test(line)) past.push(...splitPlaces(line.replace(PAST_RE, "")));
    else if (EDU_RE.test(line) && line.length <= 40) edu.push(line);
    else now.push(line);
  }

  return { edu: uniq(edu), now: uniq(now), past: uniq(past) };
}
