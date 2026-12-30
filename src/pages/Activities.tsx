import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const activities = [
  {
    dates: ['2026-11-22', '2026-11-29'],
    category: '프로젝트',
    title: 'GitHub 프로젝트 코드 리뷰',
    summary: '부원들이 GitHub 저장소를 공유하고 코드 변경 이력과 개발 결과를 함께 검토했습니다. 프로젝트 경험을 포트폴리오에 담는 방법도 논의했습니다.',
  },
  {
    dates: ['2026-10-17'],
    category: '웹 개발 특강 3회차',
    title: '웹 서비스 배포와 운영',
    summary: '테스트와 배포를 자동화하는 방법을 배우고, 배포 후 문제가 생겼을 때 이전 버전으로 되돌리는 절차를 살펴봤습니다.',
  },
  {
    dates: ['2026-09-19'],
    category: '웹 개발 특강 2회차',
    title: '서버와 데이터베이스 연동',
    summary: '온라인 주문과 결제를 예로 들어 사용자의 요청이 API를 거쳐 서버에 도착하고 데이터베이스에 저장되는 과정을 따라갔습니다.',
  },
  {
    dates: ['2026-09-18'],
    category: '팀 회의',
    title: '웹 프로젝트 역할 분담',
    summary: '첫 특강에서 배운 설계 방법을 팀 프로젝트에 적용해 필요한 기능을 정리했습니다. 화면과 서버 개발을 어떻게 나누고 작업 과정을 어디에 기록할지 논의했습니다.',
  },
  {
    dates: ['2026-08-29'],
    category: '웹 개발 특강 1회차',
    title: '웹 개발 프로젝트 설계',
    summary: '사용자가 원하는 기능을 화면별로 정리하고 개발부터 테스트, 배포까지의 순서를 배웠습니다.',
  },
  {
    dates: ['2026-05-20'],
    category: '지역 연계 교육',
    title: '전주솔내고등학교 파이썬 특강',
    summary: '자비스 부원들이 전주솔내고등학교를 방문해 학생들에게 파이썬을 소개했습니다. 학생들이 직접 코드를 작성하고 실행 결과를 확인할 수 있도록 예제를 준비했습니다.',
  },
];

function ActivityDates({ dates }: { dates: string[] }) {
  return (
    <span className="text-sm font-medium tabular-nums text-blue-200 whitespace-nowrap">
      {dates.map((date, i) => (
        <time key={date} dateTime={date}>
          {i === 0 ? date.replace(/-/g, '.') : ' · ' + date.slice(5).replace('-', '.')}
        </time>
      ))}
    </span>
  );
}

export function RecentActivities() {
  return (
    <section className="bg-gray-900 border-t border-gray-800" aria-labelledby="recent-title">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <div className="flex items-center justify-between gap-2 mb-5">
          <h2 id="recent-title" className="text-2xl sm:text-3xl font-bold">최근 활동</h2>
          <Link to="/activities" className="text-blue-200 py-2 text-sm sm:text-base hover:underline">
            활동 전체 보기 <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="border-y border-gray-700 divide-y divide-gray-700">
          {activities.slice(0, 3).map(({ dates, title }) => (
            <li key={dates[0]} className="py-3.5 flex flex-col sm:grid sm:grid-cols-[12rem_1fr] gap-1 sm:items-center">
              <ActivityDates dates={dates} />
              <span className="font-medium sm:text-lg">{title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Activities() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-16" style={{ wordBreak: 'keep-all' }}>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-7 sm:mb-10">최근 활동</h1>
        <ol className="divide-y divide-gray-700 border-t border-gray-600">
          {activities.map(({ dates, category, title, summary }) => (
            <li key={dates[0]} className="py-6 sm:py-7 md:grid md:grid-cols-[12rem_1fr] gap-5">
              <div className="flex items-baseline gap-3 md:gap-1 md:flex-col mb-2 md:mb-0 md:pt-1">
                <ActivityDates dates={dates} />
                <span className="text-sm text-gray-400">{category}</span>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mb-2">{title}</h2>
                <p className="leading-relaxed text-gray-300">{summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
