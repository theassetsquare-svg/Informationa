/* 놀쿨 커뮤니티 안내 — 이 사이트에는 글을 저장하는 곳이 없다. 글쓰기는 놀쿨 본사이트에서 한다. */
const BEFORE_ASK = [
  { q: '어디로 갈지 정하지 못했다', a: '사는 동네와 함께 갈 사람 수, 몇 시에 만날지를 적으면 답이 빨리 달린다.' },
  { q: '처음이라 순서를 모르겠다', a: '무엇이 가장 걱정되는지 하나만 적는 편이 낫다. 여러 가지를 한꺼번에 물으면 답이 흩어진다.' },
  { q: '함께 갈 사람을 찾는다', a: '전화번호와 집 주소는 글에 적지 말자. 처음 만나는 자리는 사람이 많은 역 앞이 좋다.' },
  { q: '다녀온 이야기를 남기고 싶다', a: '언제, 몇 명이 갔는지까지 적으면 다음 사람에게 쓸모가 있다. 다른 손님이 나온 사진은 올리지 않는다.' },
];

export default function CommunityBoard() {
  return (
    <div>
      <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>글을 쓰기 전에</h2>
      {BEFORE_ASK.map(x => (
        <div key={x.q} style={{ padding: '1.25rem 0', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text)' }}>{x.q}</h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-sub)', lineHeight: 1.7 }}>{x.a}</p>
        </div>
      ))}
      <div style={{ textAlign: 'center', padding: '2rem 0' }}>
        <p style={{ color: 'var(--text-sub)', fontSize: '0.95rem' }}>글을 읽고 쓰는 곳은 놀쿨 커뮤니티 한 곳이다.</p>
        <a href="https://nolcool.com/community/" target="_blank" rel="noopener noreferrer"
          style={{
            display: 'inline-block', marginTop: '1rem', background: 'var(--purple)', color: '#FFF',
            padding: '0.75rem 2rem', borderRadius: '8px', fontWeight: 700, textDecoration: 'none', fontSize: '0.95rem',
          }}>
          놀쿨 커뮤니티로 가기 →
        </a>
        <p style={{ marginTop: '1rem' }}>
          <a href="/community/guidelines/" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>이용규칙 보기</a>
        </p>
      </div>
    </div>
  );
}
