import type { Metadata } from 'next';
import { SITE_URL, SITE_NAME, getAllVenues } from '@/lib/venues';
import RankingClient from '@/components/RankingClient';
import FeaturePageEngagement from '@/components/FeaturePageEngagement';

export const metadata: Metadata = {
  title: '어디부터 볼지 모를 때, 종류별로 먼저 볼 다섯 곳',
  description: '클럽 · 나이트 · 라운지 · 룸 · 요정 · 호빠에서 다섯 곳씩만 추렸다. 백 곳 넘는 목록을 다 넘기지 않아도 오늘 갈 곳의 윤곽이 잡힌다.',
  alternates: { canonical: SITE_URL + '/ranking/' },
  openGraph: {
    title: '어디부터 볼지 모를 때, 종류별로 먼저 볼 다섯 곳',
    description: '클럽부터 호빠까지 종류별로 다섯 곳씩. 다 넘기지 않아도 오늘 갈 곳의 윤곽이 잡힌다.',
    url: SITE_URL + '/ranking/',
    siteName: SITE_NAME,
    locale: 'ko_KR',
    type: 'website',
    images: [{ url: SITE_URL + '/og/home.png', width: 1200, height: 1200 }],
  },
};

export default function RankingPage() {
  return (
    <>
      <section style={{ padding: '1rem 0 0' }}>
        <div className="container">
          <div className="breadcrumb">
            <a href="/" target="_blank" rel="noopener noreferrer">홈</a>
            <span>&rsaquo;</span> 먼저 볼 곳
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h1 style={{ marginBottom: '0.5rem' }}>종류별로 먼저 볼 다섯 곳</h1>
          <p style={{ color: 'var(--text-sub)', marginBottom: '2rem', maxWidth: '600px' }}>
            종류를 누르면 그 종류의 다섯 곳이 나온다. 인기 순서가 아니라 목록에 실린 순서다.
          </p>
          <RankingClient />
        </div>
      </section>

      <FeaturePageEngagement venues={getAllVenues()} />
    </>
  );
}
