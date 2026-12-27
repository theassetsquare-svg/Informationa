import VenueCard from './VenueCard';

interface CatPageProps {
  heading: string;
  intro: string;
  body: string[];
  guide: { title: string; items: string[] };
  venues: any[];
  catLabel: string;
  isHoppa?: boolean;
}

export default function CategoryPage({ heading, intro, body, guide, venues, catLabel, isHoppa }: CatPageProps) {
  const accent = isHoppa ? '#F43F5E' : '#8B5CF6';
  const bgAccent = isHoppa ? '#FFF1F2' : '#FFFFFF';
  const borderAccent = isHoppa ? '#FDA4AF' : '#8B5CF6';
  const textAccent = isHoppa ? '#E11D48' : '#8B5CF6';

  // 동네별로 센 수 — 목록 자료를 그대로 센다
  const count: Record<string, number> = {};
  for (const v of venues) { const r = String(v.region).replace(/^(서울|부산)(?=.)/, ''); count[r] = (count[r] || 0) + 1; }
  const areas = Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const open = venues.filter(v => v.hours).slice(0, 12);

  return (
    <section className="section">
      <div className="container">
        <div className="breadcrumb">
          <a href="/" target="_blank" rel="noopener noreferrer">홈</a>
          <span>&rsaquo;</span> {catLabel}
        </div>

        {/* ① 소개글 500자+ */}
        <h1 style={{ marginTop: '1rem' }}>{heading}</h1>
        <p style={{ maxWidth: '480px', marginBottom: '1.5rem', color: '#333333' }}>{intro}</p>
        <div className="narrow" style={{ marginBottom: '2.5rem' }}>
          {body.map((x, i) => (
            <p key={i} style={{ color: '#111111', marginTop: i ? '1rem' : 0 }}>{x}</p>
          ))}
        </div>

        {/* ② 업소 리스트 */}
        <div className="venue-grid">
          {venues.map(v => <VenueCard key={v.slug} venue={v} />)}
        </div>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#444444', textAlign: 'center' }}>
          전체 {venues.length}곳 — 각 카드를 눌러 상세 확인
        </p>

        {areas.length > 1 && (
          <div className="narrow" style={{ marginTop: '2rem' }}>
            <h2>동네별로 세어 보니</h2>
            <p style={{ color: '#111111' }}>
              {areas.map(([r, n]) => `${r} ${n}곳`).join(', ')}{Object.keys(count).length > areas.length ? '. 나머지 동네는 한두 곳씩이다.' : '이다.'}
            </p>
          </div>
        )}

        {open.length > 0 && (
          <div className="narrow" style={{ marginTop: '2rem' }}>
            <h2>여는 시각이 확인된 곳</h2>
            <ul className="checklist">
              {open.map(v => (
                <li key={v.slug}><a href={`/${v.cat_slug}/${v.slug}/`} target="_blank" rel="noopener noreferrer">{v.name}</a> {v.hours}</li>
              ))}
            </ul>
            <p style={{ color: '#444444', fontSize: '0.9rem' }}>쉬는 날과 시각은 바뀔 수 있다. 나서기 전에 전화로 한 번 확인하자.</p>
          </div>
        )}

        {/* ③ 처음 가는 사람을 위한 순서 */}
        <div className="narrow" style={{ marginTop: '2rem', padding: '2rem',
          background: bgAccent, borderRadius: '16px', border: `1px solid ${borderAccent}` }}>
          <h2 style={{ color: textAccent }}>{guide.title}</h2>
          <ul className="checklist">
            {guide.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        {/* ⑤ 놀쿨 CTA */}
        <div style={{ marginTop: '2.5rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #EEF2FF, #E0E7FF)', border: '2px solid rgba(79,70,229,0.3)', borderRadius: '16px', padding: '2rem 1.5rem', textAlign: 'center' }}>
            <h3 style={{ color: '#4F46E5', fontSize: '1.2rem', marginBottom: '0.5rem' }}>더 자세한 정보가 궁금하다면</h3>
            <p style={{ color: '#555', marginBottom: '1rem', fontSize: '0.9rem' }}>다른 동네의 위치와 여는 시각, 가기 전에 볼 것까지</p>
            <a href="https://nolcool.com/" target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-block', background: '#4F46E5', color: '#FFF', padding: '0.85rem 2.5rem', borderRadius: '10px', fontWeight: 700, textDecoration: 'none', fontSize: '1rem' }}>
              놀쿨에서 확인 →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
