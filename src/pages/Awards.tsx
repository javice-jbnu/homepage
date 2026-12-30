import React, { useEffect, useState } from 'react';
import { awardCount, awardGroups } from '../data/awards';

const filters = [
  { label: '전체', count: awardCount },
  ...awardGroups.map(({ label, entries }) => ({ label, count: entries.length })),
];

function AwardMark() {
  return (
    <svg viewBox="0 0 130 96" aria-hidden="true" className="shrink-0 w-20 sm:w-32 text-amber-200">
      <g fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M47 25h36c0 17-5 29-18 29S47 42 47 25ZM47 29H36q0 16 15 17m32-17h11q0 16-15 17M65 54v12m-10 1h20" />
        <path d="M65 32l1.9 4 4.5.6-3.2 3.2.8 4.3-4-2.1-4 2.1.8-4.3-3.2-3.2 4.5-.6Z" fill="currentColor" strokeWidth="1" />
      </g>
      {[false, true].map(right => (
        <g key={String(right)} transform={right ? 'translate(130 0) scale(-1 1)' : undefined} fill="currentColor">
          <path d="M58 85C19 76 9 41 28 15" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M26 19Q26 6 39 3Q36 15 26 19M20 32Q10 22 19 12Q23 20 20 32M18 47Q6 43 5 29Q16 34 18 47M23 62Q9 61 5 49Q16 50 23 62M34 75Q20 79 11 68Q22 66 34 75M51 83Q40 91 26 85Q36 78 51 83M19 40Q29 37 31 24Q21 27 19 40M21 55Q31 49 29 37Q20 44 21 55M30 68Q37 58 32 50Q26 58 30 68M44 79Q49 67 39 60Q36 72 44 79" />
        </g>
      ))}
    </svg>
  );
}

export default function Awards() {
  const [selected, setSelected] = useState('전체');
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-20" style={{ wordBreak: 'keep-all' }}>
        <div className="flex items-center justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">수상 내역</h1>
            <p className="text-gray-300 mt-4 leading-relaxed sm:text-lg">
              자비스 부원들이 공유한 <span className="whitespace-nowrap">개인·팀</span> 수상 및 입상 기록 <span className="whitespace-nowrap"><strong className="text-white">{awardCount}건</strong>입니다.</span>
            </p>
          </div>
          <AwardMark />
        </div>
        <div role="group" aria-label="수상 내역 필터" className="flex flex-wrap justify-between sm:justify-start sm:gap-6 border-b border-gray-600">
          {filters.map(({ label, count }) => (
            <button
              key={label}
              type="button"
              aria-pressed={selected === label}
              className={`flex items-center gap-1 sm:gap-1.5 px-0.5 sm:px-2 py-3 text-[13px] min-[360px]:text-sm sm:text-base font-medium border-b-2 transition-colors ${selected === label
                ? 'border-blue-300 text-blue-200'
                : 'border-transparent text-gray-300 hover:text-white'}`}
              onClick={() => setSelected(label)}
            >
              {label === '기타 수상·입상' ? '기타' : label}
              <span className="text-xs sm:text-sm tabular-nums opacity-80">{count}</span>
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {awardGroups.filter(group => selected === '전체' || group.label === selected).map(({ label, entries }) => (
            <section key={label} className="md:grid md:grid-cols-4 md:gap-3 py-5 md:py-6 border-b border-gray-600">
              <h2 className="text-lg sm:text-xl font-bold text-blue-200 md:pt-3">{label}</h2>
              <ul className="md:col-span-3 divide-y divide-gray-700">
                {entries.map(({ event, detail }) => (
                  <li key={event + (detail || '')} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 py-3.5">
                    <span className="font-medium leading-relaxed">{event}</span>
                    {detail && <span className="text-sm text-gray-300 sm:text-right">{detail}</span>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        {(selected === '전체' || selected === '우수상') && (
          <p className="mt-6 text-sm text-gray-400 leading-relaxed">SW캡스톤디자인 경진대회에서는 두 팀이 각각 우수상을 받아 2건으로 집계했습니다.</p>
        )}
      </div>
    </div>
  );
}
