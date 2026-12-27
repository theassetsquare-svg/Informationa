import type { Metadata } from 'next';
import { getVenuesByCategory, SITE_URL } from '../../lib/venues';
import { SITE_NAME } from '../../lib/gold-content';
import CategoryPage from '../../components/CategoryPage';

const venues = getVenuesByCategory('yojeong');

export const metadata: Metadata = {
  title: '어른 모시는 저녁, 요정은 무엇이 다를까', description: '요정은 상을 받고 천천히 이야기하는 자리다. 여기에는 일산명월관요정 한 곳을 실었다. 가까운 역과 여는 시각, 쉬는 요일을 확인해 적었고, 처음 가는 사람이 옷을 고르는 법과 예약할 때 말할 것, 자리에서 지킬 것까지 담았다.',
  alternates: { canonical: SITE_URL + '/yojeongs/' },
  openGraph: { title: '어른 모시는 저녁, 요정은 무엇이 다를까', description: '요정은 상을 받고 천천히 이야기하는 자리다. 여기에는 일산명월관요정 한 곳을 실었다. 가까운 역과 여는 시각, 쉬는 요일을 확인해 적었고, 처음 가는 사람이 옷을 고르는 법과 예약할 때 말할 것, 자리에서 지킬 것까지 담았다.', url: SITE_URL + '/yojeongs/', siteName: SITE_NAME, locale: 'ko_KR', type: 'website', images: [{ url: SITE_URL + '/og/yojeongs.png', width: 1200, height: 1200 }] },
};

export default function YojeongsPage() {
  return (
    <CategoryPage
      heading='상을 받고 앉는 저녁, 요정'
      intro='식당처럼 먹고 일어나는 곳이 아니라 한 상을 앞에 두고 길게 앉는 자리다. 그래서 시간을 넉넉히 비워 두어야 한다.'
      body={[
        '예약할 때는 몇 분을 모시는지와 어떤 자리인지를 먼저 말하자. 못 드시는 음식이 있다면 그때 함께 알려야 상을 바꿀 수 있다. 공연이 있는 날인지도 이때 물어보면 된다.',
        '신발을 벗고 앉는 자리일 수 있으니 양말까지 챙기자. 문에서 먼 안쪽이 윗자리다. 어른이 먼저 앉으신 뒤에 앉고, 잔은 두 손으로 받는다.',
      ]}
      guide={{
        title: '예약 전화에서 말할 것',
        items: [
          '날짜와 시각, 모시는 분의 수',
          '어떤 자리인지. 생신인지 손님 맞이인지',
          '못 드시는 음식',
          '주차할 차가 몇 대인지',
          '끝나는 시각과 돌아가는 차편',
        ],
      }}
      venues={venues}
      catLabel="요정"
    />
  );
}
