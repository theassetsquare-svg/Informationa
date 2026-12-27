'use client';

import { useState, useEffect, useRef } from 'react';

/* 둘러보기 도우미 — 구글 스팸 정책(뒤로가기 가로채기 금지 · 2026-04 공지)에 걸리는 것과 지어낸 후기 · 순위 · 마감 시계는 싣지 않는다 */

export default function RetentionCore() {
  return (
    <>
      <MicroRewardParticles />
      <DopamineCombo />
      <AchievementSystem />
      <ContentDripReveal />
      <ReturnVisitWelcome />
      <ScrollVelocityReward />
      <EndlessLoopTrigger />
    </>
  );
}

/* ── [R4] Micro-Reward Particles — 클릭마다 도파민 파티클 ──
   슬롯머신 원리: 모든 인터랙션에 시각적 보상 → 반복 행동 강화 */
function MicroRewardParticles() {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; text: string }[]>([]);
  const nextId = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  useEffect(() => {
    const texts = ['+1', '+1', '+1', '+2', '+3', '+5', '★', '♥'];
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // 인터랙티브 요소 클릭 시에만
      if (target.closest('a, button, [role="button"]')) {
        const id = nextId.current++;
        const text = texts[Math.floor(Math.random() * texts.length)];
        setParticles(prev => [...prev, { id, x: e.clientX, y: e.clientY, text }]);
        setTimeout(() => {
          if (mountedRef.current) {
            setParticles(prev => prev.filter(p => p.id !== id));
          }
        }, 1200);
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  if (particles.length === 0) return null;

  return (
    <>
      {particles.map(p => (
        <div key={p.id} style={{
          position: 'fixed', left: p.x, top: p.y,
          zIndex: 9999, pointerEvents: 'none',
          color: '#8B5CF6', fontWeight: 800, fontSize: '1rem',
          animation: 'rc-float 1.2s ease-out forwards',
          textShadow: '0 1px 4px rgba(139,92,246,0.3)',
        }}>{p.text}</div>
      ))}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes rc-float{
          0%{opacity:1;transform:translateY(0) scale(1)}
          50%{opacity:0.8;transform:translateY(-30px) scale(1.3)}
          100%{opacity:0;transform:translateY(-60px) scale(0.8)}
        }
      `}} />
    </>
  );
}

/* ── [R5] Dopamine Combo — 연속 클릭 콤보 시스템 ──
   틱톡 원리: 빠른 연속 행동 시 보상 증폭 → "한 번 더" 심리 */
function DopamineCombo() {
  const [combo, setCombo] = useState(0);
  const [showCombo, setShowCombo] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const handler = () => {
      setCombo(c => {
        const next = c + 1;
        if (next >= 3) {
          setShowCombo(true);
          clearTimeout(timerRef.current);
          timerRef.current = setTimeout(() => setShowCombo(false), 2000);
          const s = parseInt(sessionStorage.getItem('engagement_score') || '0');
          sessionStorage.setItem('engagement_score', String(s + next));
        }
        return next;
      });
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => { setCombo(0); setShowCombo(false); }, 3000);
    };
    document.addEventListener('click', handler);
    return () => { document.removeEventListener('click', handler); clearTimeout(timerRef.current); };
  }, []);

  if (!showCombo || combo < 3) return null;

  const label = combo >= 20 ? 'LEGENDARY!' : combo >= 10 ? 'UNSTOPPABLE!' : combo >= 5 ? 'COMBO!' : 'NICE!';
  const color = combo >= 20 ? '#F59E0B' : combo >= 10 ? '#EC4899' : combo >= 5 ? '#8B5CF6' : '#6D28D9';

  return (
    <div style={{
      position: 'fixed', top: '80px', left: '50%', transform: 'translateX(-50%)',
      zIndex: 300, background: color, color: '#FFF',
      padding: '0.4rem 1.25rem', borderRadius: '50px',
      fontWeight: 800, fontSize: '0.85rem',
      boxShadow: `0 4px 20px ${color}66`,
      animation: 'rc-comboIn 0.3s ease-out',
      pointerEvents: 'none',
    }}>
      {combo}x {label}
      <style dangerouslySetInnerHTML={{ __html: '@keyframes rc-comboIn{from{opacity:0;transform:translateX(-50%) scale(0.5)}to{opacity:1;transform:translateX(-50%) scale(1)}}' }} />
    </div>
  );
}

/* ── [R7] Achievement Badge System — 뱃지 수집 ──
   넷플릭스 원리: 완료 욕구 + 수집 욕구 → "하나만 더 모으면..." */
function AchievementSystem() {
  const [newBadge, setNewBadge] = useState<string | null>(null);
  const [badgeCount, setBadgeCount] = useState(0);

  useEffect(() => {
    const earned = JSON.parse(localStorage.getItem('earned_badges') || '[]');
    setBadgeCount(earned.length);

    const badges = [
      { id: 'first_visit', name: '첫 발걸음', condition: () => true },
      { id: 'night_owl', name: '올빼미', condition: () => { const h = new Date().getHours(); return h >= 22 || h < 5; } },
      { id: 'explorer_3', name: '탐험가', condition: () => {
        const recent = JSON.parse(localStorage.getItem('recent_venues') || '[]');
        return recent.length >= 3;
      }},
      { id: 'streak_3', name: '3일 연속', condition: () => {
        return parseInt(localStorage.getItem('streak_count') || '0') >= 3;
      }},
      { id: 'scroll_master', name: '스크롤 마스터', condition: () => {
        return parseInt(sessionStorage.getItem('engagement_score') || '0') >= 100;
      }},
      { id: 'weekend_warrior', name: '주말 전사', condition: () => {
        const day = new Date().getDay();
        return day === 5 || day === 6;
      }},
    ];

    let badgeTimer: ReturnType<typeof setTimeout>;
    for (const badge of badges) {
      if (!earned.includes(badge.id) && badge.condition()) {
        earned.push(badge.id);
        localStorage.setItem('earned_badges', JSON.stringify(earned));
        setBadgeCount(earned.length);
        setNewBadge(badge.name);
        badgeTimer = setTimeout(() => setNewBadge(null), 3500);
        break; // 한 번에 하나씩만
      }
    }
    return () => clearTimeout(badgeTimer);
  }, []);

  if (!newBadge) return null;

  return (
    <div style={{
      position: 'fixed', top: '50%', left: '50%',
      transform: 'translate(-50%, -50%)', zIndex: 350,
      background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
      color: '#FFF', padding: '2rem 2.5rem', borderRadius: '24px',
      textAlign: 'center', boxShadow: '0 20px 60px rgba(139,92,246,0.4)',
      animation: 'rc-badgePop 0.5s ease-out',
    }}>
      <p style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🏆</p>
      <p style={{ fontSize: '0.75rem', color: '#C4B5FD', fontWeight: 600, marginBottom: '0.25rem' }}>뱃지 획득!</p>
      <p style={{ fontSize: '1.2rem', fontWeight: 800 }}>{newBadge}</p>
      <p style={{ fontSize: '0.75rem', color: '#C4B5FD', marginTop: '0.5rem' }}>
        총 {badgeCount}개 수집 완료
      </p>
      <style dangerouslySetInnerHTML={{ __html: '@keyframes rc-badgePop{from{opacity:0;transform:translate(-50%,-50%) scale(0.3) rotate(-10deg)}to{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(0deg)}}' }} />
    </div>
  );
}

/* ── [R11] Content Drip Reveal — 시간 경과 콘텐츠 해금 ──
   넷플릭스 원리: "다음 에피소드가 곧 열립니다" → 기다리게 만듦 */
function ContentDripReveal() {
  const [unlocked, setUnlocked] = useState(0);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const gates = [
      { sec: 30, msg: '추천 알고리즘 활성화!' },
      { sec: 90, msg: '다음 추천 해금!' },
      { sec: 180, msg: '핵심 추천 해금!' },
      { sec: 360, msg: '시크릿 콘텐츠 해금!' },
    ];

    let elapsed = 0;
    const iv = setInterval(() => {
      elapsed++;
      const gate = gates.find(g => g.sec === elapsed);
      if (gate) {
        setUnlocked(u => u + 1);
        setToast(gate.msg);
        clearTimeout(toastTimerRef.current);
        toastTimerRef.current = setTimeout(() => setToast(''), 3000);
      }
    }, 1000);
    return () => { clearInterval(iv); clearTimeout(toastTimerRef.current); };
  }, []);

  if (!toast) return null;

  return (
    <div style={{
      position: 'fixed', top: '100px', left: '50%',
      transform: 'translateX(-50%)', zIndex: 200,
      background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
      color: '#FFF', padding: '0.75rem 1.5rem', borderRadius: '50px',
      fontWeight: 700, fontSize: '0.85rem',
      boxShadow: '0 8px 24px rgba(139,92,246,0.3)',
      animation: 'rc-unlockPop 0.5s ease-out',
      display: 'flex', alignItems: 'center', gap: '0.5rem',
    }}>
      <span style={{ fontSize: '1.1rem' }}>🔓</span>
      {toast}
      <span style={{ fontSize: '0.7rem', opacity: 0.8, marginLeft: '0.25rem' }}>({unlocked}/4)</span>
      <style dangerouslySetInnerHTML={{ __html: '@keyframes rc-unlockPop{from{opacity:0;transform:translateX(-50%) translateY(-10px) scale(0.9)}to{opacity:1;transform:translateX(-50%) translateY(0) scale(1)}}' }} />
    </div>
  );
}

/* ── [R12] Return Visit Welcome — 재방문 환영 ──
   넷플릭스 원리: "지난번에 여기까지 봤죠" → 연속성 → 재방문 동기 */
function ReturnVisitWelcome() {
  const [show, setShow] = useState(false);
  const [lastVisit, setLastVisit] = useState('');
  const [venueCount, setVenueCount] = useState(0);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>;
    const last = localStorage.getItem('last_visit_date');
    const today = new Date().toDateString();

    if (last && last !== today) {
      const recent = JSON.parse(localStorage.getItem('recent_venues') || '[]');
      setVenueCount(recent.length);

      const lastDate = new Date(last);
      const diff = Math.floor((Date.now() - lastDate.getTime()) / 86400000);
      setLastVisit(diff === 1 ? '어제' : `${diff}일 전`);

      setShow(true);
      hideTimer = setTimeout(() => setShow(false), 5000);
    }
    localStorage.setItem('last_visit_date', today);
    return () => clearTimeout(hideTimer);
  }, []);

  if (!show) return null;

  return (
    <div style={{
      position: 'fixed', top: '50%', left: '50%',
      transform: 'translate(-50%, -50%)', zIndex: 280,
      background: '#FFF', borderRadius: '24px', padding: '2rem',
      textAlign: 'center', boxShadow: '0 24px 64px rgba(0,0,0,0.15)',
      animation: 'rc-pop 0.5s ease-out', maxWidth: '320px', width: '85%',
    }}>
      <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👋</p>
      <h3 style={{ fontWeight: 800, color: '#111', marginBottom: '0.5rem' }}>다시 왔군요!</h3>
      <p style={{ fontSize: '0.85rem', color: '#666', lineHeight: 1.6, marginBottom: '0.75rem' }}>
        {lastVisit} 방문 이후 {venueCount > 0 ? `${venueCount}곳을 둘러봤어요.` : '새로운 추천이 준비되었어요.'}
      </p>
      <p style={{ fontSize: '0.8rem', color: '#8B5CF6', fontWeight: 700 }}>
        오늘은 어디를 탐험할까요?
      </p>
    </div>
  );
}

/* ── [R13] Scroll Velocity Reward — 스크롤 속도 보상 ──
   틱톡 원리: 빠르게 스와이프할수록 보상 → 스크롤 습관 강화 */
function ScrollVelocityReward() {
  const [reward, setReward] = useState('');
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = Date.now();
    let shown = new Set<string>();

    const handler = () => {
      const now = Date.now();
      const dt = now - lastT;
      if (dt > 0 && dt < 500) {
        const speed = Math.abs(window.scrollY - lastY) / dt;
        if (speed > 3 && !shown.has('fast')) {
          shown.add('fast');
          setReward('⚡ 고속 스크롤! +3P');
          const s = parseInt(sessionStorage.getItem('engagement_score') || '0');
          sessionStorage.setItem('engagement_score', String(s + 3));
          setTimeout(() => {
            if (mountedRef.current) {
              setReward('');
            }
          }, 2000);
        }
      }
      lastY = window.scrollY;
      lastT = now;
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  if (!reward) return null;

  return (
    <div style={{
      position: 'fixed', bottom: '60px', left: '50%',
      transform: 'translateX(-50%)', zIndex: 190,
      background: '#111', color: '#FFF',
      padding: '0.5rem 1.25rem', borderRadius: '50px',
      fontSize: '0.8rem', fontWeight: 700,
      animation: 'rc-teaserIn 0.3s ease-out',
      pointerEvents: 'none',
    }}>
      {reward}
    </div>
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
    { name: '퀴즈', url: '/quiz/', desc: '취향 테스트 해보세요' },
    { name: 'VS 대결', url: '/vs/', desc: '어디가 더 좋을까?' },
    { name: '룰렛', url: '/roulette/', desc: '운명의 장소, 돌려보자' },
    { name: '먼저 볼 곳', url: '/ranking/', desc: '종류별 다섯 곳' },
    { name: '갤러리', url: '/gallery/', desc: '분위기 미리보기' },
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
          여기가 끝이 아니에요!
        </p>
        <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '1rem' }}>
          아직 안 해본 것들이 있다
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
