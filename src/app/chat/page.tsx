import type { Metadata } from 'next';
import { SITE_URL, SITE_NAME } from '@/lib/venues';

const T = '오늘 어디 가지? 네 가지만 정하면 금방 좁혀진다';
const D = '누구와 가는지, 어느 동네인지, 앉을지 설지, 몇 시에 나올지. 이 네 가지만 정하면 갈 곳이 몇 개로 줄어든다. 답마다 바로 볼 목록을 이어 두었고, 처음 가는 사람이 자주 묻는 여섯 가지에도 짧게 답했다. 일행과 돌려 보며 하나씩 고르자.';

export const metadata: Metadata = {
  title: T,
  description: D,
  alternates: { canonical: SITE_URL + '/chat/' },
  openGraph: { title: T, description: D, url: SITE_URL + '/chat/', siteName: SITE_NAME, locale: 'ko_KR', type: 'website', images: [{ url: SITE_URL + '/og/home.png', width: 1200, height: 1200 }] },
};

const STEPS = [
  { q: '누구와 가나', a: [['친구 여럿', '/nights/', '나이트부터 보기'], ['둘이서', '/lounges/', '라운지부터 보기'], ['회사 사람들', '/rooms/', '룸부터 보기'], ['어른을 모시고', '/yojeongs/', '요정부터 보기']] },
  { q: '어느 동네인가', a: [['집에서 가까운 곳', '/map/', '동네별로 세어 보기'], ['아직 모르겠다', '/roulette/', '한 곳 뽑아 보기']] },
  { q: '앉을까 설까', a: [['서서 음악을 듣고 싶다', '/clubs/', '클럽 보기'], ['앉아서 이야기하고 싶다', '/lounges/', '라운지 보기'], ['말을 걸어 주면 좋겠다', '/hoppas/', '호빠 보기']] },
  { q: '몇 시에 나올까', a: [['막차 전에', '/safety/', '돌아오는 길 보기'], ['늦게까지', '/events/', '늦게 여는 날 보기']] },
];

const FAQ = [
  ['처음인데 혼자 가도 괜찮을까?', '괜찮다. 문을 연 직후에 가서 벽을 등지는 가장자리 자리에 앉으면 편하다. 집에 도착했다고 알릴 사람을 한 명 정해 두자.'],
  ['얼마를 챙겨야 하나?', '가게마다 달라서 전화로 묻는 것이 맞다. 무엇이 기본으로 들어가는지, 더 시키면 얼마가 붙는지 두 가지를 물어보자.'],
  ['무엇을 입어야 하나?', '슬리퍼와 운동복만 피하면 대부분 무난하다. 헷갈리면 옷차림 쪽을 보고, 그래도 모르겠으면 가게에 묻자.'],
  ['신분증을 두고 왔다면?', '사진으로는 안 받는 곳이 많다. 가까우면 다녀오고, 멀면 오늘은 밥집으로 바꾸는 편이 낫다.'],
  ['예약을 꼭 해야 하나?', '다섯 명이 넘거나 금요일, 토요일이라면 하는 편이 낫다. 날짜, 사람 수, 도착 시각을 차례로 말하면 된다.'],
  ['차를 가져가도 되나?', '한 잔이라도 마실 거라면 두고 가자. 주차할 자리가 있는지는 가게에 따로 물어야 한다.'],
];

export default function ChatPage() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return (
    <section className="section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="container narrow">
        <div className="breadcrumb">
          <a href="/" target="_blank" rel="noopener noreferrer">홈</a>
          <span>&rsaquo;</span> 네 가지로 고르기
        </div>
        <h1 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>오늘 어디 가지, 네 가지만 정하자</h1>
        <p style={{ color: 'var(--text-sub)', marginBottom: '2rem' }}>위에서부터 하나씩 골라 누르면 된다.</p>
        {STEPS.map((s, i) => (
          <div key={s.q} style={{ marginBottom: '1.5rem', padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '12px', background: 'var(--bg-card)' }}>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>{i + 1}. {s.q}</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {s.a.map(([w, u, l]) => (
                <li key={w} style={{ marginBottom: '0.4rem' }}>{w}: <a href={u} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--purple)', fontWeight: 700 }}>{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
        <h2 style={{ marginTop: '2.5rem', marginBottom: '1rem' }}>처음 가는 사람이 자주 묻는 것</h2>
        {FAQ.map(([q, a]) => (
          <div key={q} style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{q}</h3>
            <p style={{ lineHeight: 1.7 }}>{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
