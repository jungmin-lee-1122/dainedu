// ═══════════════════════════════════════════════════════════
//  강사 상세페이지 — 연간 계획서 영상
//
//  프로필과 연간 계획서 사이에 남색 띠로 들어갑니다.
//  재생 버튼을 누르면 그 자리에서 소리와 함께 바로 재생됩니다.
//
//  【영상 추가 방법】
//   1) 웹용으로 압축한 mp4 와 썸네일 jpg 를 public/teachers/film/ 에 넣습니다.
//      (파일 하나는 50MB 를 넘기지 않는 것이 좋습니다)
//   2) 아래 FILM_BY_NAME 에 선생님 이름으로 한 줄 추가합니다.
// ═══════════════════════════════════════════════════════════
export type TeacherFilm = {
  /** 영상 주소 */
  src: string;
  /** 재생 전 보이는 썸네일 */
  poster: string;
  /** 영상 길이 — 제목 줄 끝에 붙습니다 */
  length: string;
  /** 띠 왼쪽 제목 아래에 들어가는 한 줄 */
  title: string;
};

const FILM_BY_NAME: Record<string, TeacherFilm> = {
  송지승: {
    src: "/teachers/film/songjiseung.mp4",
    poster: "/teachers/film/songjiseung.jpg",
    length: "9분 33초",
    title: "송지승 영어 · 2028 연간 계획서",
  },
};

function key(name?: string) {
  return name ? name.replace(/\s+/g, "") : "";
}

/** 연간 계획서 영상 — 없으면 null (띠가 통째로 빠집니다) */
export function teacherFilm(name?: string): TeacherFilm | null {
  return FILM_BY_NAME[key(name)] ?? null;
}
