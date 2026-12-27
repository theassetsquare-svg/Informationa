import type { Metadata } from 'next';
import { SITE_URL } from '../../lib/venues';
import { SITE_NAME } from '../../lib/gold-content';
import CommunityBoard from '../../components/CommunityBoard';

export const metadata: Metadata = {
  title: '밤 약속 앞두고 물어볼 때, 이렇게 적으면 답이 빨리 온다',
  description: '어디로 갈지 못 정했을 때, 처음이라 순서를 모를 때 무엇을 적으면 되는지 정리했다. 글은 놀쿨 커뮤니티에서 읽고 쓴다.',
  alternates: { canonical: SITE_URL + '/community/' },
  openGraph: {
    title: '밤 약속 앞두고 물어볼 때, 이렇게 적으면 답이 빨리 온다',
    description: '글을 쓰기 전에 볼 네 가지와 놀쿨 커뮤니티로 가는 길.',
    url: SITE_URL + '/community/', siteName: SITE_NAME, locale: 'ko_KR', type: 'website',
    images: [{ url: SITE_URL + '/og/home.png', width: 1200, height: 1200 }],
  },
};

export default function CommunityPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="breadcrumb">
          <a href="/" target="_blank" rel="noopener noreferrer">홈</a>
          <span>&rsaquo;</span> 커뮤니티
        </div>
        <h1 style={{ marginTop: '1rem' }}>커뮤니티</h1>
        <p style={{ maxWidth: '600px', marginBottom: '2rem', color: 'var(--text-sub)' }}>
          물어볼 것이 있을 때 무엇을 적으면 답이 빨리 오는지 모았다.
        </p>
        <CommunityBoard />
      </div>
    </section>
  );
}
