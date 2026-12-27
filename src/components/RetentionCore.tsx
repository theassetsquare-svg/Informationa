'use client';

import { useState, useEffect } from 'react';

/* 둘러보기 도우미 — 구글 스팸 정책(뒤로가기 가로채기 금지 · 2026-04 공지)에 걸리는 것과 지어낸 후기 · 순위 · 마감 시계는 싣지 않는다.
   글 위에 뜨는 창과 점수도 싣지 않는다(구글 avoid-intrusive-interstitials 문서) */

export default function RetentionCore() {
  return (
    <>
      <EndlessLoopTrigger />
    </>
  );
}

/* ── [R14] Endless Loop Trigger — 끝 도달 시 자동 순환 ──
   틱톡 원리: 피드가 끝나지 않는다 → 다른 페이지로 자동 유도 */
function EndlessLoopTrigger() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 300 && window.scrollY / h >= 0.95) {
        setShow(true);
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  if (!show) return null;

  const loopPages = [
    { name: '퀴즈', url: '/quiz/', desc: '몇 가지만 고르면 끝' },
    { name: 'VS 대결', url: '/vs/', desc: '두 곳을 나란히 보기' },
    { name: '룰렛', url: '/roulette/', desc: '못 정했을 때 돌려 보기' },
    { name: '먼저 볼 곳', url: '/ranking/', desc: '종류별 다섯 곳' },
    { name: '갤러리', url: '/gallery/', desc: '가게 그림 모아 보기' },
    { name: '매거진', url: '/magazine/', desc: '읽을거리' },
  ];
  const picks = loopPages.sort(() => Math.random() - 0.5).slice(0, 3);

  return (
    <div style={{
      margin: '2rem auto', maxWidth: '460px', padding: '0 1rem',
      animation: 'rc-fade 0.5s',
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #F5F3FF, #EDE9FE)',
        border: '2px solid #8B5CF6', borderRadius: '24px',
        padding: '1.5rem', textAlign: 'center',
      }}>
        <p style={{ fontSize: '1rem', fontWeight: 700, color: '#111', marginBottom: '0.25rem' }}>
          이어서 볼 것
        </p>
        <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '1rem' }}>
          셋 가운데 하나만 눌러 보세요
        </p>
        <div style={{ display: 'grid', gap: '0.5rem' }}>
          {picks.map(p => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" style={{
              display: 'block', padding: '0.75rem 1rem',
              background: '#FFF', border: '1px solid #E5E7EB', borderRadius: '12px',
              textDecoration: 'none', textAlign: 'left',
            }}>
              <span style={{ fontWeight: 700, color: '#6D28D9', fontSize: '0.9rem' }}>{p.name}</span>
              <span style={{ fontSize: '0.8rem', color: '#666', marginLeft: '0.5rem' }}>{p.desc}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
