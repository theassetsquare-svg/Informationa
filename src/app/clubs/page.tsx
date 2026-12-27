import type { Metadata } from 'next';
import { getVenuesByCategory, SITE_URL } from '../../lib/venues';
import { SITE_NAME } from '../../lib/gold-content';
import CategoryPage from '../../components/CategoryPage';

const venues = getVenuesByCategory('club');

export const metadata: Metadata = {
  title: '클럽 35곳, 홍대와 강남 가운데 어디로 갈까', description: '홍대, 이태원, 강남, 압구정부터 인천과 부천까지 클럽 35곳을 동네별로 묶었다. 어느 동네에 몇 곳이 있는지 세어 보고, 번지가 확인된 곳은 주소까지 적었다. 처음 가는 밤에 챙길 것과 막차 뒤에 돌아올 길도 함께 본다.',
  alternates: { canonical: SITE_URL + '/clubs/' },
  openGraph: { title: '클럽 35곳, 홍대와 강남 가운데 어디로 갈까', description: '홍대, 이태원, 강남, 압구정부터 인천과 부천까지 클럽 35곳을 동네별로 묶었다. 어느 동네에 몇 곳이 있는지 세어 보고, 번지가 확인된 곳은 주소까지 적었다. 처음 가는 밤에 챙길 것과 막차 뒤에 돌아올 길도 함께 본다.', url: SITE_URL + '/clubs/', siteName: SITE_NAME, locale: 'ko_KR', type: 'website', images: [{ url: SITE_URL + '/og/clubs.png', width: 1200, height: 1200 }] },
};

export default function ClubsPage() {
  return (
    <CategoryPage
      heading='클럽 35곳, 어느 동네로 갈까'
      intro='같은 클럽이라도 동네가 다르면 하룻밤이 달라진다. 먼저 동네를 고르고 가게는 그다음에 고르자.'
      body={[
        '홍대는 지하철역에서 가까운 골목에 가게가 모여 있어 여럿이 걸어서 만나기 좋다. 강남과 압구정은 큰길에서 택시를 잡기 쉬워 늦게 나오는 날에 편하다. 이태원은 언덕과 계단이 많으니 굽 높은 신발은 다시 생각하자.',
        '클럽은 서서 보내는 시간이 길다. 가방은 작은 것 하나로 줄이고 겉옷은 맡길 곳이 있는지 문 앞에서 물어보자. 음악이 무엇인지는 날마다 달라서 가게가 올리는 그날 소식을 보는 편이 정확하다.',
      ]}
      guide={{
        title: '처음 가는 밤에 챙길 것',
        items: [
          '신분증은 사진 말고 실물로 가져간다',
          '슬리퍼와 운동복은 피하고, 오래 서 있어도 편한 신발을 신는다',
          '여는 날인지 전화로 먼저 물어본다. 주말에만 여는 곳도 있다',
          '일행과 흩어질 때를 대비해 다시 만날 자리를 정해 둔다',
          '음악 소리가 크면 스피커에서 두어 걸음 물러난다',
          '막차 시각을 알람으로 맞추고, 놓쳤을 때 탈 택시 앱도 켜 둔다',
        ],
      }}
      venues={venues}
      catLabel="클럽"
    />
  );
}
