'use client';
import { useState, useEffect } from 'react';

/* ── 50% 스크롤 시 "가기 전에 한 가지" 스티키 카드 ── */
export default function StickyHighlight({ name, catSlug }: { name: string; catSlug: string }) {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const handler = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 200) {
        const pct = window.scrollY / h;
        if (pct >= 0.5 && !show) setShow(true);
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [show, dismissed]);

  if (!show || dismissed) return null;

  const highlights: Record<string, string[]> = {
    club: ['신분증은 사진 말고 실물로 챙기자', '들어가자마자 일행과 다시 만날 자리를 정해 두자', '겉옷과 가방은 맡길 수 있는지 먼저 물어보자'],
    night: ['택시에서는 가게 이름보다 도로명 주소가 빠르다', '평일과 주말은 닫는 시각이 다를 수 있다', '인원을 정확히 말해야 자리가 알맞게 나온다'],
    lounge: ['라운지는 주말에만 여는 곳이 있으니 요일부터 보자', '옆 건물에도 비슷한 문이 있으니 번지를 끝까지 보자', '둘이 갈지 여럿이 갈지에 따라 자리가 달라진다'],
    room: ['쉬는 요일을 먼저 확인하고 날짜를 잡자', '도착 시각을 담당에게 말해 두면 기다리지 않는다', '돌아갈 차편은 앉기 전에 정하자'],
    yojeong: ['쉬는 요일을 먼저 확인하고 날짜를 잡자', '몇 분을 모시는지 말하면 상을 준비하기 쉽다'],
    hoppa: ['처음이라면 전화할 때 처음이라고 말하자', '계산에 무엇이 들어가는지 먼저 물어보자', '친구와 나올 시각을 맞춰 두자'],
  };

  const pool = highlights[catSlug] || highlights.club;
  let h = 5381;
  for (let i = 0; i < name.length; i++) h = ((h << 5) + h + name.charCodeAt(i)) | 0;
  const highlight = pool[Math.abs(h) % pool.length];

  return (
    <div style={{
      position: 'fixed', bottom: '100px', left: '50%', transform: 'translateX(-50%)',
      zIndex: 170, maxWidth: '420px', width: '90%',
      background: 'linear-gradient(135deg, #1E1B4B, #312E81)',
      borderRadius: '16px', padding: '1rem 1.25rem',
      boxShadow: '0 12px 40px rgba(30,27,75,0.4)',
      animation: 'stickySlideUp 0.5s ease-out',
      color: '#FFF',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
        <div>
          <p style={{ fontSize: '0.7rem', fontWeight: 700, color: '#FCD34D', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>
            가기 전에 한 가지
          </p>
          <p style={{ fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.6, color: '#E0E7FF' }}>
            {highlight}
          </p>
        </div>
        <button onClick={() => setDismissed(true)} style={{
          background: 'none', border: 'none', color: '#A5B4FC', fontSize: '1.2rem',
          cursor: 'pointer', padding: '0', lineHeight: 1, flexShrink: 0,
        }}>×</button>
      </div>
      <style dangerouslySetInnerHTML={{ __html: '@keyframes stickySlideUp{from{opacity:0;transform:translateX(-50%) translateY(20px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}' }} />
    </div>
  );
}
