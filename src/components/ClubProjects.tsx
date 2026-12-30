import React from 'react';

const groups = [
  { title: '부원 프로젝트', items: [
    ['일정·출석 관리 웹 앱', '동아리 일정을 등록하고 출석을 확인하는 웹 앱입니다. 부원들이 화면 설계부터 API 연동과 테스트까지 함께했습니다.'],
    ['이음', '집중 시간과 휴식 시간을 나눠 공부할 수 있는 포모도로 학습 앱입니다.'],
    ['소모임 운영 웹 앱', '참가 신청부터 타이머 사용과 포인트 정산까지 한곳에서 처리합니다.'],
  ] },
];

export default function ClubProjects() {
  return (
    <div className="bg-gray-900 text-white py-14">
      <div className="max-w-5xl mx-auto px-6 space-y-14" style={{ wordBreak: 'keep-all' }}>
        <h1 className="text-4xl font-bold">자비스 부원들의 프로젝트</h1>
        {groups.map(({ title, items }) => (
          <section key={title}>
            <h2 className="text-xl text-blue-300 font-bold mb-4">{title}</h2>
            <dl className="border-t border-gray-500 divide-y divide-gray-700">
              {items.map(([name, description]) => (
                <div key={name} className="grid md:grid-cols-3 gap-2 md:gap-6 py-5">
                  <dt className="font-semibold text-lg">{name}</dt>
                  <dd className="md:col-span-2 text-gray-300 leading-relaxed">{description}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
