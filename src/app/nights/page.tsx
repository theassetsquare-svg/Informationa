import type { Metadata } from 'next';
import { getVenuesByCategory, SITE_URL } from '../../lib/venues';
import { SITE_NAME } from '../../lib/gold-content';
import CategoryPage from '../../components/CategoryPage';

const venues = getVenuesByCategory('night');

export const metadata: Metadata = {
  title: '나이트 55곳, 우리 동네에도 있을까', description: '서울, 수원, 성남, 대전, 대구, 광주, 부산까지 나이트 55곳을 동네별로 묶었다. 여는 시각이 확인된 서른다섯 곳은 몇 시부터 몇 시까지인지 바로 보인다. 처음 가서 앉는 순서와 여럿이 갈 때 전화로 말할 것도 함께 적었다.',
  alternates: { canonical: SITE_URL + '/nights/' },
  openGraph: { title: '나이트 55곳, 우리 동네에도 있을까', description: '서울, 수원, 성남, 대전, 대구, 광주, 부산까지 나이트 55곳을 동네별로 묶었다. 여는 시각이 확인된 서른다섯 곳은 몇 시부터 몇 시까지인지 바로 보인다. 처음 가서 앉는 순서와 여럿이 갈 때 전화로 말할 것도 함께 적었다.', url: SITE_URL + '/nights/', siteName: SITE_NAME, locale: 'ko_KR', type: 'website', images: [{ url: SITE_URL + '/og/nights.png', width: 1200, height: 1200 }] },
};

export default function NightsPage() {
  return (
    <CategoryPage
      heading='나이트 55곳, 우리 동네부터 찾기'
      intro='나이트는 앉아서 쉬다가 아는 노래가 나오면 일어나는 곳이다. 그래서 멀리 유명한 데보다 집에 돌아가기 쉬운 동네가 먼저다.'
      body={[
        '들어가면 자리를 안내받고 앉아서 주문한다. 처음이라면 무엇이 얼마인지, 자리는 언제까지 쓸 수 있는지 앉기 전에 물어보자. 모르는 채로 고개만 끄덕이면 계산할 때 당황한다.',
        '여는 시각은 저녁 6시에서 8시 사이가 많다. 문을 연 직후에 가면 자리를 고를 수 있고 이야기도 들린다. 밤 10시가 지나면 고를 수 있는 자리가 줄어든다.',
      ]}
      guide={{
        title: '처음 가서 앉기까지',
        items: [
          '몇 명인지 끝까지 세고 전화한다. 한 명만 늘어도 자리가 바뀐다',
          '신분증은 모두 실물로 챙긴다',
          '셔츠나 니트에 단정한 바지면 무난하다',
          '자리에 앉기 전에 무엇이 얼마인지 물어본다',
          '빈속에 마시지 않는다. 밥을 먼저 먹는다',
          '차를 가져왔다면 한 잔이라도 마신 뒤에는 대리운전을 부른다',
        ],
      }}
      venues={venues}
      catLabel="나이트"
    />
  );
}
