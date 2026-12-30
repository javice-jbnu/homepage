interface AwardGroup {
  label: string;
  entries: { event: string; detail?: string }[];
}

// One record per individual or team award, including separate wins at the same event.
export const awardGroups: AwardGroup[] = [
  {
    label: '최우수상',
    entries: [
      { event: '제27회 아이디어 유니버시아드 대회' },
      { event: '전주ICT이노베이션스퀘어 디지털 신기술 아이디어 공모전' },
      { event: 'SW 캡스톤', detail: '도지사 표창' },
      { event: '산업현장여성공학인대회' },
    ],
  },
  {
    label: '금상',
    entries: [{ event: '컴퓨터인공지능학부 작품경진대회' }],
  },
  {
    label: '우수상',
    entries: [
      { event: '제12회 대한민국 SW융합 해커톤 대회' },
      { event: '해운 항만 물류 AX 혁신 아이디어 공모전' },
      { event: '전북특별자치도 공공데이터 활용 창업경진대회' },
      { event: '도전! 생활혁신 아이디어 리그', detail: '딥투딥' },
      { event: 'SW캡스톤디자인 경진대회', detail: '트리플메이저' },
      { event: 'SW캡스톤디자인 경진대회', detail: '새로고침' },
    ],
  },
  {
    label: '기타 수상·입상',
    entries: [
      { event: '제3회 전북 청년 빅데이터 경진대회', detail: '한국탄소산업진흥원장상 · 딥투딥' },
      { event: '제4회 대학 연합 아주 소중한 딥러닝 챌린지', detail: '3등상 (전체 7위)' },
      { event: 'AI 바이브코딩 챌린지 공모전', detail: '입상' },
    ],
  },
];

export const awardCount = awardGroups.reduce((sum, group) => sum + group.entries.length, 0);
