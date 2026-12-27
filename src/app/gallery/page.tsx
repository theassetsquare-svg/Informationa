import type { Metadata } from 'next';
import { getVenueImage } from '@/lib/venue-images';
import { SITE_URL, SITE_NAME, getAllVenues } from '@/lib/venues';
import FeaturePageEngagement from '@/components/FeaturePageEngagement';

export const metadata: Metadata = {
  title: '이름만 들어 본 가게, 카드 열두 장으로 동네 맞춰 보기',
  description: '가게 이름은 들어 봤는데 어느 동네인지 헷갈릴 때가 있다. 열두 곳의 이름과 종류, 동네를 카드로 늘어놓았다. 카드를 누르면 주소와 여는 시각, 가까운 역이 나온다. 일행에게 보여 주며 어디로 갈지 고르기 좋다.',
  alternates: { canonical: SITE_URL + '/gallery/' },
  openGraph: {
    title: '이름만 들어 본 가게, 카드 열두 장으로 동네 맞춰 보기',
    description: '가게 이름은 들어 봤는데 어느 동네인지 헷갈릴 때가 있다. 열두 곳의 이름과 종류, 동네를 카드로 늘어놓았다. 카드를 누르면 주소와 여는 시각, 가까운 역이 나온다. 일행에게 보여 주며 어디로 갈지 고르기 좋다.',
    url: SITE_URL + '/gallery/',
    siteName: SITE_NAME,
    locale: 'ko_KR',
    type: 'website',
    images: [{ url: SITE_URL + '/og/home.png', width: 1200, height: 1200 }],
  },
};

const CAT_COLORS: Record<string, string> = {
  club: '#8B5CF6',
  night: '#8B5CF6',
  lounge: '#8B5CF6',
  room: '#F59E0B',
  yojeong: '#EF4444',
  hoppa: '#F472B6',
};

const CAT_LABELS: Record<string, string> = {
  club: '클럽',
  night: '나이트',
  lounge: '라운지',
  room: '룸',
  yojeong: '요정',
  hoppa: '호빠',
};

/* 해시 기반 결정적 셔플로 12개 선택 */
function selectShowcaseVenues(allVenues: ReturnType<typeof getAllVenues>) {
  const seed = 42;
  const indexed = allVenues.map((v, i) => ({
    venue: v,
    score: Math.abs(((seed * 2654435761 + i * 2246822519) | 0)) % 100000,
  }));
  indexed.sort((a, b) => a.score - b.score);
  return indexed.slice(0, 12).map((x) => x.venue);
}

export default function GalleryPage() {
  const allVenues = getAllVenues();
  const venues = selectShowcaseVenues(allVenues);

  return (
    <>
      <section style={{ padding: '1rem 0 0' }}>
        <div className="container">
          <div className="breadcrumb">
            <a href="/" target="_blank" rel="noopener noreferrer">홈</a>
            <span>&rsaquo;</span> 이름 카드
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h1 style={{ marginBottom: '0.5rem' }}>이름만 들어 본 가게, 동네 맞춰 보기</h1>
          <p style={{ color: 'var(--text-sub)', marginBottom: '2rem', maxWidth: '600px' }}>
            열두 곳의 이름과 동네를 카드로 늘어놓았다. 누르면 주소와 여는 시각이 나온다.
          </p>

          {/* 대표 12곳 그리드 */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '1rem',
            }}
          >
            {venues.map((venue) => {
              const color = CAT_COLORS[venue.cat_slug] || '#8B5CF6';

              return (
                <a
                  key={venue.slug}
                  href={`/${venue.cat_slug}/${venue.slug}/`}
                  target="_blank" rel="noopener noreferrer"
                  style={{
                    display: 'block',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid var(--border)',
                    background: 'var(--bg-card)',
                    textDecoration: 'none',
                    color: 'inherit',
                    transition: 'box-shadow 0.2s, transform 0.2s',
                  }}
                >
                  <img src={getVenueImage(venue.cat_slug, venue.slug)} alt={venue.name} width={260} height={260} loading="lazy"
                    style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'cover', background: `${color}20` }} />

                  {/* 하단 정보: 업소명 + 카테고리 */}
                  <div style={{ padding: '0.875rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.25rem' }}>
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: color,
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        {CAT_LABELS[venue.cat_slug] || venue.cat_slug}
                      </span>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text)' }}>
                      {venue.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                      {venue.region} {venue.district}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* 사진 제보 안내 */}
          <div
            style={{
              marginTop: '2.5rem',
              padding: '1.5rem',
              textAlign: 'center',
              background: 'var(--bg-alt)',
              borderRadius: '12px',
              border: '1px solid var(--border)',
            }}
          >
            <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--text)' }}>
              적힌 것과 다른 점을 보았다면
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-sub)', marginBottom: '1rem' }}>
              가게 이름과 무엇이 다른지 커뮤니티에 한 줄 남겨 주세요.
            </p>
            <a
              href="/community/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                background: 'var(--purple)',
                color: '#FFF',
                padding: '0.6rem 1.5rem',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.9rem',
                textDecoration: 'none',
              }}
            >
              커뮤니티 보기
            </a>
          </div>
        </div>
      </section>

      <FeaturePageEngagement venues={allVenues} />
    </>
  );
}
