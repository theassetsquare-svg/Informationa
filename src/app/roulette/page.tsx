import type { Metadata } from 'next';
import { SITE_URL, SITE_NAME, getAllVenues } from '../../lib/venues';
import RoulettePageClient from '../../components/RoulettePageClient';
import FeaturePageEngagement from '../../components/FeaturePageEngagement';

export const metadata: Metadata = {
  title: '삼십 분째 못 정했다면, 오늘 갈 곳 하나 뽑아 주는 룰렛',
  description: '어디로 갈지 말만 길어질 때 단추를 누르면 111곳 가운데 한 곳이 나온다. 클럽만, 나이트만처럼 종류를 정해 놓고 돌릴 수도 있다. 나온 곳이 마음에 안 들면 다시 돌리면 된다. 대신 여는 날인지는 꼭 확인하고 나서자.',
  alternates: { canonical: SITE_URL + '/roulette/' },
  openGraph: {
    title: '삼십 분째 못 정했다면, 오늘 갈 곳 하나 뽑아 주는 룰렛',
    description: '어디로 갈지 말만 길어질 때 단추를 누르면 111곳 가운데 한 곳이 나온다. 클럽만, 나이트만처럼 종류를 정해 놓고 돌릴 수도 있다. 나온 곳이 마음에 안 들면 다시 돌리면 된다. 대신 여는 날인지는 꼭 확인하고 나서자.',
    url: SITE_URL + '/roulette/', siteName: SITE_NAME, locale: 'ko_KR', type: 'website',
    images: [{ url: SITE_URL + '/og/home.png', width: 1200, height: 1200 }],
  },
};

export default function RoulettePage() {
  return (
    <>
      <section style={{ padding: '1rem 0 0' }}>
        <div className="container">
          <div className="breadcrumb">
            <a href="/" target="_blank" rel="noopener noreferrer">홈</a>
            <span>&rsaquo;</span> 룰렛
          </div>
        </div>
      </section>

      <section style={{ padding: '2rem 0 3rem' }}>
        <div className="container narrow">
          <h1 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>못 정하겠다면, 한 곳 뽑기</h1>
          <p style={{ textAlign: 'center', color: 'var(--text-sub)', marginBottom: '2.5rem' }}>
            단추를 누르면 한 곳이 나온다. 마음에 안 들면 다시 돌리면 된다.
          </p>
          <RoulettePageClient />
        </div>
      </section>

      {/* 사용법 안내 */}
      <section style={{ padding: '2.5rem 0', background: 'var(--bg-alt)' }}>
        <div className="container narrow">
          <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>이렇게 활용하자</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {[
              { title: '우유부단한 밤', desc: '말만 길어질 때 한 번 돌려 보자. 나온 곳이 싫다면 그때 진짜 가고 싶은 곳이 떠오른다.' },
              { title: '새로운 도전', desc: '늘 가던 동네를 벗어나 보고 싶을 때, 종류만 정하고 돌린다.' },
              { title: '친구와 내기', desc: '한 사람씩 돌려 보고 가장 가까운 곳으로 정한다.' },
            ].map(item => (
              <div key={item.title} style={{
                padding: '1.25rem', background: 'var(--bg-card)',
                border: '1px solid var(--border)', borderRadius: '12px',
              }}>
                <h3 style={{ fontSize: '1rem', color: 'var(--text)', marginBottom: '0.25rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-sub)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturePageEngagement venues={getAllVenues()} />
    </>
  );
}
