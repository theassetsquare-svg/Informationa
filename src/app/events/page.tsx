import type { Metadata } from 'next';
import { getAllVenues, SITE_URL, SITE_NAME } from '@/lib/venues';

const T = '금요일이 좋을까 토요일이 좋을까, 요일로 정하는 밤 약속';
const D = '같은 가게도 요일이 다르면 닫는 시각이 다르다. 금요일과 토요일에 더 늦게까지 여는 곳, 일요일에 쉬는 곳을 이름과 함께 적었다. 요일마다 무엇이 편하고 무엇이 불편한지도 짧게 견주었다. 날짜를 정하기 전에 일행과 함께 보자.';

export const metadata: Metadata = {
  title: T,
  description: D,
  alternates: { canonical: SITE_URL + '/events/' },
  openGraph: { title: T, description: D, url: SITE_URL + '/events/', siteName: SITE_NAME, locale: 'ko_KR', type: 'website', images: [{ url: SITE_URL + '/og/home.png', width: 1200, height: 1200 }] },
};

const DAYS = [
  { day: '월요일부터 목요일', good: '자리를 고를 수 있고 택시도 잘 잡힌다. 이야기가 목적이라면 이때가 낫다.', care: '문을 닫는 곳이 있다. 가기 전에 여는지 물어보자.' },
  { day: '금요일', good: '퇴근하고 바로 모이기 쉽다. 다음 날 쉬니 마음이 가볍다.', care: '밤 10시가 지나면 자리를 고르기 어렵다. 한 시간 일찍 만나자.' },
  { day: '토요일', good: '멀리 사는 친구도 부를 수 있다. 저녁부터 천천히 시작할 수 있다.', care: '가장 붐빈다. 사람 수를 정해 두고 미리 전화하자.' },
  { day: '일요일', good: '조용하다. 일찍 만나 일찍 헤어지기 좋다.', care: '쉬는 곳이 많다. 지하철 막차도 평일보다 이르다.' },
];

export default function EventsPage() {
  const all = getAllVenues().filter(v => v.hours);
  const late = all.filter(v => /금·토는/.test(v.hours));
  const rest = all.filter(v => /일요일 쉼/.test(v.hours));
  const list = (vs: typeof all) => (
    <ul className="checklist">
      {vs.map(v => (
        <li key={v.slug}><a href={`/${v.cat_slug}/${v.slug}/`} target="_blank" rel="noopener noreferrer">{v.name}</a> {v.hours}</li>
      ))}
    </ul>
  );
  return (
    <section className="section">
      <div className="container">
        <div className="breadcrumb">
          <a href="/" target="_blank" rel="noopener noreferrer">홈</a>
          <span>&rsaquo;</span> 요일로 정하기
        </div>
        <h1 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>금요일과 토요일, 어느 날이 나을까</h1>
        <p style={{ color: 'var(--text-sub)', marginBottom: '2rem', maxWidth: '600px' }}>
          사람 많은 날이 좋은지 조용한 날이 좋은지부터 정하면 요일은 저절로 정해진다.
        </p>
        <div style={{ display: 'grid', gap: '1rem', marginBottom: '2.5rem' }}>
          {DAYS.map(x => (
            <div key={x.day} style={{ padding: '1.25rem 1.5rem', border: '1px solid var(--border)', borderRadius: '12px', background: 'var(--bg-card)' }}>
              <h2 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>{x.day}</h2>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.7 }}>{x.good}</p>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.7, color: 'var(--text-sub)' }}>{x.care}</p>
            </div>
          ))}
        </div>
        {late.length > 0 && (
          <div className="narrow" style={{ marginBottom: '2rem' }}>
            <h2>금요일과 토요일에 더 늦게까지 여는 곳</h2>
            {list(late)}
          </div>
        )}
        {rest.length > 0 && (
          <div className="narrow" style={{ marginBottom: '2rem' }}>
            <h2>일요일에 쉬는 곳</h2>
            {list(rest)}
          </div>
        )}
        <div className="narrow">
          <h2>공연이나 행사가 있는 날</h2>
          <p>그날 소식은 가게에 직접 묻는 것이 가장 정확하다. 정말 하는지, 몇 시에 시작하는지, 못 하게 되면 어디에 알리는지 세 가지만 물어보자. 돌아다니는 그림은 지난해 것일 때가 있으니 올린 날짜부터 본다.</p>
          <p style={{ marginTop: '1rem' }}>
            <a href="https://nolcool.com/" target="_blank" rel="noopener noreferrer" className="btn">놀쿨에서 동네 고르기</a>
          </p>
        </div>
      </div>
    </section>
  );
}
