import type { Metadata } from 'next';
import { getAllVenues, SITE_URL } from '../../lib/venues';

export const metadata: Metadata = {
  title: '이 사이트에는 몇 곳이 실려 있나',
  description: '클럽, 나이트, 라운지, 룸, 요정, 호빠가 몇 곳씩 실려 있는지 세어 놓은 쪽이다. 주소와 여는 시각을 어떤 기준으로 적는지, 틀린 것을 보았을 때 어디에 남기면 되는지도 적었다. 확인하지 못한 것은 비워 두고 그렇다고 쓴다.',
  alternates: { canonical: SITE_URL + '/status/' },
};

export default function StatusPage() {
  const venues = getAllVenues();
  const cats: Record<string, number> = {};
  venues.forEach(v => { cats[v.cat_slug] = (cats[v.cat_slug] || 0) + 1; });

  return (
    <section className="section">
      <div className="container narrow">
        <h1>이 사이트에 실린 가게 수</h1>
        <p style={{ marginBottom: '1.5rem' }}>목록에 있는 가게를 종류별로 센 숫자다.</p>
        <table className="info-table">
          <tbody>
              <tr><th>모두</th><td>{venues.length}곳</td></tr>
              <tr><th>클럽</th><td>{cats.club || 0}곳</td></tr>
              <tr><th>나이트</th><td>{cats.night || 0}곳</td></tr>
              <tr><th>라운지</th><td>{cats.lounge || 0}곳</td></tr>
              <tr><th>룸</th><td>{cats.room || 0}곳</td></tr>
              <tr><th>요정</th><td>{cats.yojeong || 0}곳</td></tr>
              <tr><th>호빠</th><td>{cats.hoppa || 0}곳</td></tr>
          </tbody>
        </table>
        <h2 style={{ marginTop: '2rem' }}>적는 기준</h2>
        <p>주소와 여는 시각은 확인된 것만 적는다. 확인하지 못한 칸은 비워 두고 전화로 물어보라고 쓴다. 가게 사정으로 바뀔 수 있으니 나서기 전에 한 번 더 확인하는 것이 좋다.</p>
        <h2 style={{ marginTop: '2rem' }}>틀린 것을 보았다면</h2>
        <p>가게 이름과 무엇이 다른지 한 줄이면 된다. <a href="/community/" target="_blank" rel="noopener noreferrer">커뮤니티 보기</a></p>
      </div>
    </section>
  );
}
