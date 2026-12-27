'use client';
import { useState, useEffect, useRef } from 'react';
import { Venue } from '@/lib/venues';

/* ── 이 업소의 비밀 (80% 스크롤 시 등장) ── */
export function SecretReveal({ name, catSlug }: { name: string; catSlug: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      if (pct > 0.75 && !show) setShow(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [show]);

  /* 가게마다 확인하지 못한 시설·서비스 말은 싣지 않는다 — 어디서나 맞는 말만 */
  const secrets: Record<string, string[]> = {
    club: ['스피커 바로 앞보다 두세 걸음 뒤가 소리도 고르고 귀도 편하다', '사람이 차기 전에 들어가면 안을 한 바퀴 둘러볼 수 있다', '가려는 날에 누가 음악을 트는지 먼저 보면 실망이 적다'],
    night: ['앉고 싶은 쪽은 들어가서가 아니라 전화로 말하는 편이 빠르다', '이야기를 나눌 날은 이른 저녁, 북적이는 홀을 볼 날은 늦은 밤이 맞다', '늦게 오는 일행에게는 가게 이름보다 주소와 층을 보내자'],
    lounge: ['무엇을 마실지 모르겠다면 좋아하는 맛을 말하는 것이 가장 쉽다', '둘이라면 바 자리, 넷이 넘으면 테이블이 편하다', '음악이 커지기 전 이른 시각이 이야기하기 좋다'],
    room: ['인원이 한두 명 늘 수 있다면 그 말까지 미리 해 두자', '계산에 무엇이 들어가는지는 앉기 전에 묻는 것이 맞다', '모시는 분이 돌아갈 차편을 먼저 정해 두면 끝이 매끄럽다'],
    yojeong: ['못 드시는 음식이 있는지 미리 여쭤보면 상을 차리기 쉽다', '어른을 모시는 날은 도착 시각을 조금 이르게 잡자'],
    hoppa: ['처음이라면 처음이라고 먼저 말하는 편이 편하다', '친구와 나올 시각과 쓸 돈을 들어가기 전에 정하자', '계산에 무엇이 들어가는지 앉기 전에 물어보자'],
  };
  const pool = secrets[catSlug] || secrets.club;
  let h = 5381;
  for (let i = 0; i < name.length; i++) h = ((h << 5) + h + name.charCodeAt(i)) | 0;
  const secret = pool[Math.abs(h) % pool.length];

  if (!show) return null;
  return (
    <div style={{ background: 'linear-gradient(135deg, #1E1B4B, #312E81)', borderRadius: '16px', padding: '1.5rem', margin: '2rem 0', textAlign: 'center', animation: 'fadeIn 0.5s ease' }}>
      <p style={{ color: '#FCD34D', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.5rem', letterSpacing: '0.1em' }}>끝까지 읽은 분께 한 가지 더</p>
      <p style={{ color: '#E0E7FF', fontSize: '1rem', fontWeight: 600, lineHeight: 1.6 }}>{secret}</p>
    </div>
  );
}

/* ── VS 투표 ── */
export function VsVote({ a, b }: { a: Venue; b: Venue }) {
  const [vote, setVote] = useState<'a' | 'b' | null>(null);

  return (
    <div style={{ background: '#F7F7F8', borderRadius: '16px', padding: '1.5rem', margin: '2rem 0' }}>
      <h3 style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '1rem' }}>어디가 더 끌려?</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
        {[{ v: a, key: 'a' as const }, { v: b, key: 'b' as const }].map(({ v, key }) => (
          <button key={key} onClick={() => setVote(key)} style={{
            padding: '1rem', borderRadius: '12px', border: vote === key ? '2px solid #4F46E5' : '1px solid #E5E7EB',
            background: vote === key ? '#EEF2FF' : '#FFF', cursor: 'pointer', textAlign: 'center',
          }}>
            <p style={{ fontWeight: 700, fontSize: '0.9rem', color: '#111', marginBottom: '0.25rem' }}>{v.name}</p>
            <p style={{ fontSize: '0.75rem', color: '#666' }}>{v.region}</p>
          </button>
        ))}
      </div>
      {vote && <p style={{ textAlign: 'center', marginTop: '0.75rem', fontSize: '0.8rem', color: '#666' }}>고른 곳이 표시됐습니다</p>}
    </div>
  );
}

/* ── 오늘의 운세 ── */
export function DailyFortune({ catSlug }: { catSlug: string }) {
  const [revealed, setRevealed] = useState(false);
  const fortunes: Record<string, string[]> = {
    club: ['오늘은 먼저 말을 건네면 웃음이 돌아온다.', '편한 신발이 행운을 부른다.', '한 곡만 더 듣고 싶을 때 일어서는 것이 길하다.'],
    night: ['오래 연락 못 한 친구에게 전화하기 좋은 날.', '먼저 도착한 사람이 웃는 날.', '오랜만에 만난 사람과 좋은 이야기가 오갈 날.'],
    lounge: ['평소 안 마시던 것을 시켜 볼 때.', '말을 줄이고 들어 주면 좋은 밤이 된다.', '창가를 바라보다 좋은 생각이 떠오른다.'],
    room: ['먼저 잔을 채워 주는 사람에게 복이 온다.', '칭찬 한마디가 모임을 살린다.'],
    yojeong: ['천천히 먹을수록 좋은 말이 나온다.', '어른 말씀에 답이 있는 날.'],
    hoppa: ['친구와 함께 가면 더 즐거운 날.', '솔직하게 말할수록 편해진다.'],
  };
  const pool = fortunes[catSlug] || fortunes.club;
  const today = new Date().getDate();
  const fortune = pool[today % pool.length];

  return (
    <div style={{ background: '#FFF7ED', border: '1px solid #FDBA74', borderRadius: '16px', padding: '1.25rem', margin: '1.5rem 0', textAlign: 'center' }}>
      <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#C2410C', marginBottom: '0.5rem' }}>오늘의 밤 운세</p>
      {revealed ? (
        <p style={{ fontSize: '0.95rem', color: '#111', lineHeight: 1.6 }}>{fortune}</p>
      ) : (
        <button onClick={() => setRevealed(true)} style={{ background: '#EA580C', color: '#FFF', border: 'none', padding: '0.6rem 1.5rem', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem' }}>
          운세 확인하기
        </button>
      )}
    </div>
  );
}

/* ── 무한스크롤 추천 ── */
export function InfiniteRecommend({ venues }: { venues: Venue[] }) {
  const [shown, setShown] = useState(3);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loaderRef.current) return;
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && shown < venues.length) {
        setShown(prev => Math.min(prev + 3, venues.length));
      }
    }, { threshold: 0.1 });
    obs.observe(loaderRef.current);
    return () => obs.disconnect();
  }, [shown, venues.length]);

  return (
    <div>
      <h3 style={{ marginBottom: '1rem' }}>멈출 수 없는 추천</h3>
      {venues.slice(0, shown).map((v, i) => (
        <a key={v.slug} href={`/${v.cat_slug}/${v.slug}/`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', gap: '0.75rem', padding: '0.75rem 0', borderBottom: '1px solid #E5E7EB', textDecoration: 'none', color: '#111' }}>
          <span style={{ minWidth: '28px', fontWeight: 800, color: '#4F46E5' }}>{i + 1}</span>
          <div>
            <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>{v.name}</p>
            <p style={{ fontSize: '0.8rem', color: '#666' }}>{v.region} · {v.card_hook?.slice(0, 30)}</p>
          </div>
        </a>
      ))}
      {shown < venues.length && <div ref={loaderRef} style={{ padding: '2rem', textAlign: 'center', color: '#999' }}>더 불러오는 중...</div>}
    </div>
  );
}

/* ── 스와이프 갤러리 (사진별 한줄 스토리) ── */
export function SwipeGallery({ images, name }: { images: string[]; name: string; catSlug?: string }) {
  const [idx, setIdx] = useState(0);
  const startX = useRef(0);
  const handleStart = (x: number) => { startX.current = x; };
  const handleEnd = (x: number) => {
    const diff = startX.current - x;
    if (Math.abs(diff) > 50) {
      setIdx(prev => diff > 0 ? Math.min(prev + 1, images.length - 1) : Math.max(prev - 1, 0));
    }
  };

  return (
    <div style={{ margin: '1.5rem 0', position: 'relative', borderRadius: '12px', overflow: 'hidden' }}
      onTouchStart={e => handleStart(e.touches[0].clientX)}
      onTouchEnd={e => handleEnd(e.changedTouches[0].clientX)}
      onMouseDown={e => handleStart(e.clientX)}
      onMouseUp={e => handleEnd(e.clientX)}
    >
      <img src={images[idx]} alt={`${name} ${idx + 1}`} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', background: '#E5E7EB', userSelect: 'none' }} draggable={false} />
      <div style={{ position: 'absolute', bottom: '8px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '6px' }}>
        {images.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} style={{ width: '8px', height: '8px', borderRadius: '50%', border: 'none', background: i === idx ? '#FFF' : 'rgba(255,255,255,0.5)', cursor: 'pointer', padding: 0 }} />
        ))}
      </div>
      <div style={{ position: 'absolute', top: '8px', right: '10px', background: 'rgba(0,0,0,0.5)', color: '#FFF', fontSize: '0.75rem', padding: '2px 8px', borderRadius: '10px' }}>{idx + 1}/{images.length}</div>
    </div>
  );
}

/* ── Before/After: 첫 방문 vs 단골의 차이 ── */
/* strict(확인된 것만 싣는 광고주 쪽 · 일산76-2) — 확인 안 된 방 종류·서비스·복장 규정·예약 조건 줄은 그 쪽에서만 뺀다 */
const BA_STRICT_DROP = ['VIP룸 예약하고 간다', '기념일 세팅을 미리 요청한다', '복장 캐주얼로 갔다가 눈치 본다', '예약 없이 갔다가 입장 거절', '비즈니스 캐주얼 갖춰 입는다', '최소 3일 전에 예약한다'];
export function BeforeAfter({ catSlug, strict }: { catSlug: string; strict?: boolean }) {
  const [tab, setTab] = useState<'before' | 'after'>('before');
  const data: Record<string, { before: string[]; after: string[] }> = {
    club: { before: ['여는 요일을 확인하지 않고 간다', '스피커 바로 앞에 서 있다가 금세 지친다', '큰 가방을 들고 간다'], after: ['여는 날과 시각을 확인하고 간다', '두세 걸음 물러서서 오래 논다', '신분증과 전화기만 챙긴다'] },
    night: { before: ['이름만 말하고 택시를 탄다', '몇 명인지 정하지 않고 전화한다', '나올 시각을 정하지 않는다'], after: ['도로명 주소를 보여 준다', '인원과 도착 시각을 먼저 말한다', '막차나 차편을 미리 찾아 둔다'] },
    lounge: { before: ['여는 날인지 모르고 간다', '무엇을 마실지 몰라 망설인다', '테이블만 찾는다'], after: ['쉬는 날을 먼저 확인한다', '좋아하는 맛을 말하고 추천을 받는다', '둘이면 바 자리에 앉는다'] },
    room: { before: ['인원을 대충 말한다', '계산을 끝날 때 묻는다', '돌아갈 차를 그때 부른다'], after: ['늘어날 수 있는 사람까지 말한다', '무엇이 들어가는지 먼저 묻는다', '차편을 미리 정해 둔다'] },
    yojeong: { before: ['도착 시각을 말하지 않는다', '못 드시는 음식을 그 자리에서 안다'], after: ['시각과 인원을 미리 말한다', '드시지 못하는 것을 먼저 여쭙는다'] },
    hoppa: { before: ['긴장해서 말을 못 한다', '계산을 묻기 어려워한다', '나올 시각을 정하지 않는다'], after: ['처음이라고 먼저 말한다', '앉기 전에 계산부터 묻는다', '친구와 나올 시각을 맞춰 둔다'] },
  };
  const d0 = data[catSlug] || data.club;
  const d = strict ? { before: d0.before.filter(x => !BA_STRICT_DROP.includes(x)), after: d0.after.filter(x => !BA_STRICT_DROP.includes(x)) } : d0;
  return (
    <div style={{ background: '#F7F7F8', borderRadius: '16px', padding: '1.25rem', margin: '1.5rem 0' }}>
      <h3 style={{ fontSize: '1rem', marginBottom: '1rem', textAlign: 'center' }}>그냥 갈 때 vs 알고 갈 때</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
        {(['before', 'after'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: '0.5rem', borderRadius: '8px', border: 'none', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', background: tab === t ? '#4F46E5' : '#E5E7EB', color: tab === t ? '#FFF' : '#666', fontFamily: 'var(--font-sans)', minHeight: '44px' }}>
            {t === 'before' ? '그냥 갈 때' : '알고 갈 때'}
          </button>
        ))}
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {(tab === 'before' ? d.before : d.after).map((item, i) => (
          <li key={i} style={{ padding: '0.6rem 0', borderBottom: '1px solid #E5E7EB', fontSize: '0.9rem', color: '#333', display: 'flex', gap: '0.5rem' }}>
            <span>{tab === 'before' ? '😐' : '😎'}</span> {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Map: 간단한 약도 + 거리 정보 ── */
export function MiniMap({ venue }: { venue: Venue }) {
  const dist = venue.station ? venue.station.match(/(\d+)분/) : null;
  const minutes = dist ? dist[1] : null;
  return (
    <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '16px', padding: '1.25rem', margin: '1.5rem 0' }}>
      <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#166534' }}>📍 찾아가는 길</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {venue.address && <p style={{ fontSize: '0.9rem', color: '#333' }}>{venue.address}</p>}
        {venue.station && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: '#22C55E', color: '#FFF', borderRadius: '6px', padding: '0.2rem 0.5rem', fontSize: '0.75rem', fontWeight: 700 }}>교통</span>
            <span style={{ fontSize: '0.9rem', color: '#333' }}>{venue.station}</span>
          </div>
        )}
        {minutes && (
          <p style={{ fontSize: '0.85rem', color: '#15803D', fontWeight: 700, marginTop: '0.25rem' }}>
            🚶 역에서 약 {minutes}분 거리
          </p>
        )}
        {venue.map_url && (
          <a href={venue.map_url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#22C55E', color: '#FFF', padding: '0.6rem 1.25rem', borderRadius: '8px', fontWeight: 700, textDecoration: 'none', fontSize: '0.9rem', marginTop: '0.5rem', width: 'fit-content', minHeight: '44px' }}>
            지도에서 보기 →
          </a>
        )}
      </div>
    </div>
  );
}
