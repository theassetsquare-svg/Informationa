import type { Metadata } from 'next';
import { SITE_URL, SITE_NAME } from '../../lib/venues';
import DressCodeClient from '../../components/DressCodeClient';

export const metadata: Metadata = {
  title: '신발 하나 때문에 문 앞에서 돌아선다? 나서기 전 옷차림',
  description: '슬리퍼와 운동복은 어디서든 위험하다. 클럽, 나이트, 라운지, 룸, 요정, 호빠마다 무난한 옷과 피할 옷을 나누어 적었다. 비 오는 날과 추운 날 옷 고르는 법, 나서기 전에 하나씩 눌러 보는 확인표도 있다. 정확한 기준은 가게에 전화로 묻자.',
  alternates: { canonical: SITE_URL + '/dress-code/' },
  openGraph: {
    title: '신발 하나 때문에 문 앞에서 돌아선다? 나서기 전 옷차림',
    description: '슬리퍼와 운동복은 어디서든 위험하다. 클럽, 나이트, 라운지, 룸, 요정, 호빠마다 무난한 옷과 피할 옷을 나누어 적었다. 비 오는 날과 추운 날 옷 고르는 법, 나서기 전에 하나씩 눌러 보는 확인표도 있다. 정확한 기준은 가게에 전화로 묻자.',
    url: SITE_URL + '/dress-code/', siteName: SITE_NAME, locale: 'ko_KR', type: 'website',
    images: [{ url: SITE_URL + '/og/home.png', width: 1200, height: 1200 }],
  },
};

export default function DressCodePage() {
  return (
    <>
      <section style={{ padding: '1rem 0 0' }}>
        <div className="container">
          <div className="breadcrumb">
            <a href="/" target="_blank" rel="noopener noreferrer">홈</a>
            <span>&rsaquo;</span> 옷차림
          </div>
        </div>
      </section>

      <section style={{ padding: '2rem 0 3rem' }}>
        <div className="container narrow">
          <h1 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>나서기 전 옷차림, 종류별로 보기</h1>
          <p style={{ textAlign: 'center', color: 'var(--text-sub)', marginBottom: '2.5rem' }}>
            무난한 옷과 피할 옷을 종류별로 나누었다. 기준은 가게마다 다르니 헷갈리면 전화로 물어보자.
          </p>
          <DressCodeClient />
        </div>
      </section>

      {/* 오늘 날씨 */}
      <section style={{ padding: '2.5rem 0', background: 'var(--bg-alt)' }}>
        <div className="container narrow">
          <h2 style={{ marginBottom: '1rem' }}>날씨에 맞춰 고르기</h2>
          <div style={{
            padding: '2rem', background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '16px', textAlign: 'center',
          }}>
            <p style={{ fontSize: '1rem', color: 'var(--text-sub)', marginBottom: '1rem' }}>
              안은 덥고 밖은 춥다. 벗어서 들 수 있는 겉옷이 편하다.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'var(--bg-alt)', borderRadius: '12px' }}>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>비 올 때</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>바짓단이 젖지 않는 길이로. 접는 우산은 가방에 넣는다.</p>
              </div>
              <div style={{ padding: '1rem', background: 'var(--bg-alt)', borderRadius: '12px' }}>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>추울 때</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>겉옷은 두껍게, 안은 얇게. 맡길 곳이 있는지 물어본다.</p>
              </div>
              <div style={{ padding: '1rem', background: 'var(--bg-alt)', borderRadius: '12px' }}>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>더울 때</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>땀이 비치지 않는 색을 고른다. 갈아입을 윗옷이 있으면 좋다.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
