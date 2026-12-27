import type { Metadata } from 'next';
import { getVenuesByCategory, SITE_URL } from '../../lib/venues';
import { SITE_NAME } from '../../lib/gold-content';
import CategoryPage from '../../components/CategoryPage';

const venues = getVenuesByCategory('hoppa');

export const metadata: Metadata = {
  title: '호빠 처음이라 떨린다면, 15곳 동네부터 보기', description: '강남, 장안동, 건대, 신림, 수원, 부산까지 호빠 15곳을 동네별로 묶었다. 처음 가는 사람이 가장 걱정하는 계산, 자리, 나올 시각을 먼저 풀었다. 앉기 전에 무엇을 물어야 하는지 다섯 줄로 적었으니 전화하기 전에 한 번 읽고 가자.',
  alternates: { canonical: SITE_URL + '/hoppas/' },
  openGraph: { title: '호빠 처음이라 떨린다면, 15곳 동네부터 보기', description: '강남, 장안동, 건대, 신림, 수원, 부산까지 호빠 15곳을 동네별로 묶었다. 처음 가는 사람이 가장 걱정하는 계산, 자리, 나올 시각을 먼저 풀었다. 앉기 전에 무엇을 물어야 하는지 다섯 줄로 적었으니 전화하기 전에 한 번 읽고 가자.', url: SITE_URL + '/hoppas/', siteName: SITE_NAME, locale: 'ko_KR', type: 'website', images: [{ url: SITE_URL + '/og/hoppas.png', width: 1200, height: 1200 }] },
};

export default function HoppasPage() {
  return (
    <CategoryPage
      heading='호빠 15곳, 처음이라면 여기부터'
      intro='처음 가는 날 떨리는 까닭은 대개 하나다. 계산이 어떻게 되는지 모르기 때문이다. 그것부터 물어보면 마음이 놓인다.'
      body={[
        '전화를 걸면 처음이라고 먼저 말하자. 무엇이 기본으로 들어가고 무엇을 더하면 값이 오르는지 물어보면 된다. 대답이 흐리면 다른 곳을 고르는 편이 낫다.',
        '친구와 함께라면 나올 시각을 문 앞에서 정하자. 혼자라면 집에 도착했다는 연락을 받을 사람을 한 명 정해 두자. 싫은 것은 싫다고 말해도 된다. 그 한마디를 듣고도 권하면 일어나면 된다.',
      ]}
      guide={{
        title: '앉기 전에 물을 다섯 가지',
        items: [
          '기본으로 무엇이 들어가나',
          '더 시키면 얼마가 붙나',
          '시간은 언제까지인가',
          '늘리려면 어떻게 하나',
          '카드와 현금 가운데 무엇을 받나',
        ],
      }}
      venues={venues}
      catLabel="호빠"
      isHoppa
    />
  );
}
