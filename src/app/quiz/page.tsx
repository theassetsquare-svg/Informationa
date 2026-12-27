import type { Metadata } from 'next';
import { SITE_URL, SITE_NAME, getAllVenues } from '../../lib/venues';
import QuizClient from '../../components/QuizClient';
import FeaturePageEngagement from '../../components/FeaturePageEngagement';

export const metadata: Metadata = {
  title: '클럽일까 라운지일까, 열 번 고르면 나오는 내 밤 취향',
  description: '음악, 자리, 함께 갈 사람을 열 번만 고르면 클럽, 나이트, 라운지, 룸, 요정, 호빠 가운데 나와 가까운 하나가 나온다. 맞고 틀린 답은 없다. 일행과 따로 풀어 보고 답을 견줘 보면 어디로 갈지 이야기하기 쉽다.',
  alternates: { canonical: SITE_URL + '/quiz/' },
  openGraph: {
    title: '클럽일까 라운지일까, 열 번 고르면 나오는 내 밤 취향',
    description: '음악, 자리, 함께 갈 사람을 열 번만 고르면 클럽, 나이트, 라운지, 룸, 요정, 호빠 가운데 나와 가까운 하나가 나온다. 맞고 틀린 답은 없다. 일행과 따로 풀어 보고 답을 견줘 보면 어디로 갈지 이야기하기 쉽다.',
    url: SITE_URL + '/quiz/', siteName: SITE_NAME, locale: 'ko_KR', type: 'website',
    images: [{ url: SITE_URL + '/og/home.png', width: 1200, height: 1200 }],
  },
};

export default function QuizPage() {
  return (
    <>
      <section style={{ padding: '1rem 0 0' }}>
        <div className="container">
          <div className="breadcrumb">
            <a href="/" target="_blank" rel="noopener noreferrer">홈</a>
            <span>&rsaquo;</span> 내 밤 취향
          </div>
        </div>
      </section>

      <section style={{ padding: '2rem 0 3rem' }}>
        <div className="container narrow" style={{ textAlign: 'center' }}>
          <h1 style={{ marginBottom: '0.5rem' }}>열 번 고르면 나오는 내 밤 취향</h1>
          <p style={{ color: 'var(--text-sub)', marginBottom: '2rem' }}>
            맞고 틀린 답은 없다. 마음이 가는 쪽을 누르면 된다.
          </p>
          <QuizClient />
        </div>
      </section>

      <FeaturePageEngagement venues={getAllVenues()} />
    </>
  );
}
