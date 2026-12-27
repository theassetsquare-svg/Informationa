import type { Metadata } from 'next';
import { getVenuesByCategory, SITE_URL } from '../../lib/venues';
import { SITE_NAME } from '../../lib/gold-content';
import CategoryPage from '../../components/CategoryPage';

const venues = getVenuesByCategory('lounge');

export const metadata: Metadata = {
  title: '시끄러운 곳이 싫은 날, 압구정 라운지 세 곳', description: '옆 사람 말이 들리는 자리를 찾는다면 라운지부터 보자. 압구정에 있는 세 곳의 위치와 여는 시각을 적었다. 확인되지 않은 시각은 비워 두고 전화로 물어보라고 썼다. 둘이 앉기 좋은 자리를 고르는 법과 주문 순서도 짧게 담았다.',
  alternates: { canonical: SITE_URL + '/lounges/' },
  openGraph: { title: '시끄러운 곳이 싫은 날, 압구정 라운지 세 곳', description: '옆 사람 말이 들리는 자리를 찾는다면 라운지부터 보자. 압구정에 있는 세 곳의 위치와 여는 시각을 적었다. 확인되지 않은 시각은 비워 두고 전화로 물어보라고 썼다. 둘이 앉기 좋은 자리를 고르는 법과 주문 순서도 짧게 담았다.', url: SITE_URL + '/lounges/', siteName: SITE_NAME, locale: 'ko_KR', type: 'website', images: [{ url: SITE_URL + '/og/lounges.png', width: 1200, height: 1200 }] },
};

export default function LoungesPage() {
  return (
    <CategoryPage
      heading='이야기하러 가는 날, 라운지 세 곳'
      intro='음악보다 말이 먼저인 날이 있다. 그런 날에는 라운지가 맞다. 세 곳 모두 압구정에 있어 걸어서 옮겨 다닐 수 있다.'
      body={[
        '라운지는 문을 연 직후가 가장 조용하다. 둘이 앉을 거라면 벽을 등지는 자리나 모서리 자리를 부탁하자. 스피커 바로 아래는 피하는 편이 낫다.',
        '무엇을 마실지 모르겠다면 단 것과 쌉쌀한 것 가운데 하나만 정해서 말하면 된다. 나머지는 골라 준다. 술을 못 마시는 일행이 있다면 술이 들어가지 않은 것도 있는지 물어보자.',
      ]}
      guide={{
        title: '둘이 가는 날 순서',
        items: [
          '여는 요일부터 확인한다. 주말에만 여는 곳이 있다',
          '둘이라고 말하고 조용한 자리를 부탁한다',
          '옷은 셔츠에 단정한 신발이면 무난하다',
          '첫 잔은 천천히 마신다. 이야기하러 온 날이다',
          '계산은 자리에서 하는지 나가면서 하는지 물어본다',
        ],
      }}
      venues={venues}
      catLabel="라운지"
    />
  );
}
