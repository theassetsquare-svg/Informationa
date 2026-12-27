import type { Metadata } from 'next';
import { SITE_URL, SITE_NAME } from '@/lib/venues';
import MapClient from '@/components/MapClient';

export const metadata: Metadata = {
  title: '우리 동네에는 몇 곳이나 있을까, 종류별로 세어 본 111곳',
  description: '클럽은 어느 동네에 많고 나이트는 어느 도시에 많을까. 111곳을 종류별로 나누고 가장 많은 동네 여덟 곳씩 세었다. 이름을 누르면 그 종류의 목록으로 넘어간다. 멀리 찾기 전에 집에서 가까운 동네부터 세어 보자.',
  alternates: { canonical: SITE_URL + '/map/' },
  openGraph: {
    title: '우리 동네에는 몇 곳이나 있을까, 종류별로 세어 본 111곳',
    description: '클럽은 어느 동네에 많고 나이트는 어느 도시에 많을까. 111곳을 종류별로 나누고 가장 많은 동네 여덟 곳씩 세었다. 이름을 누르면 그 종류의 목록으로 넘어간다. 멀리 찾기 전에 집에서 가까운 동네부터 세어 보자.',
    url: SITE_URL + '/map/',
    siteName: SITE_NAME,
    locale: 'ko_KR',
    type: 'website',
    images: [{ url: SITE_URL + '/og/home.png', width: 1200, height: 1200 }],
  },
};

export default function MapPage() {
  return (
    <>
      <section style={{ padding: '1rem 0 0' }}>
        <div className="container">
          <div className="breadcrumb">
            <a href="/" target="_blank" rel="noopener noreferrer">홈</a>
            <span>&rsaquo;</span> 동네별로 세기
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h1 style={{ marginBottom: '0.5rem' }}>우리 동네에는 몇 곳이나 있을까</h1>
          <p style={{ color: 'var(--text-sub)', marginBottom: '2rem', maxWidth: '600px' }}>
            111곳을 종류별로 나누고 어느 동네에 많은지 세었다. 칸을 누르면 그 종류의 목록이 나온다.
          </p>
          <MapClient />
        </div>
      </section>
    </>
  );
}
