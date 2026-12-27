import type { Metadata } from 'next';
import { getVenuesByCategory, SITE_URL } from '../../lib/venues';
import { SITE_NAME } from '../../lib/gold-content';
import CategoryPage from '../../components/CategoryPage';

const venues = getVenuesByCategory('room');

export const metadata: Metadata = {
  title: '회식 날짜 잡혔다면, 문 닫고 앉는 룸 두 곳', description: '일산과 부산 해운대의 룸 두 곳을 적었다. 가까운 역과 여는 시각, 쉬는 요일이 확인된 것은 그대로 썼다. 몇 명이 가는지, 몇 시에 도착하는지, 돌아갈 차는 어떻게 할지까지 모임을 맡은 사람이 전화 한 통으로 끝낼 수 있게 순서를 정리했다.',
  alternates: { canonical: SITE_URL + '/rooms/' },
  openGraph: { title: '회식 날짜 잡혔다면, 문 닫고 앉는 룸 두 곳', description: '일산과 부산 해운대의 룸 두 곳을 적었다. 가까운 역과 여는 시각, 쉬는 요일이 확인된 것은 그대로 썼다. 몇 명이 가는지, 몇 시에 도착하는지, 돌아갈 차는 어떻게 할지까지 모임을 맡은 사람이 전화 한 통으로 끝낼 수 있게 순서를 정리했다.', url: SITE_URL + '/rooms/', siteName: SITE_NAME, locale: 'ko_KR', type: 'website', images: [{ url: SITE_URL + '/og/rooms.png', width: 1200, height: 1200 }] },
};

export default function RoomsPage() {
  return (
    <CategoryPage
      heading='여럿이 모이는 날, 룸 두 곳'
      intro='문을 닫고 우리끼리 앉는 자리다. 모임을 맡았다면 가게를 고르기 전에 사람 수부터 세자.'
      body={[
        '전화할 때는 날짜, 사람 수, 도착 시각을 차례로 말하면 빠르다. 어른을 모시는 자리인지 친구끼리인지도 알려 주면 자리를 정하기 쉽다. 사람 수가 바뀌면 바로 다시 전화하자.',
        '방을 언제까지 쓸 수 있는지, 계산에 무엇이 들어가는지는 앉기 전에 물어본다. 다 모인 뒤에 함께 들어가면 자리와 계산이 꼬이지 않는다.',
      ]}
      guide={{
        title: '모임을 맡은 사람의 순서',
        items: [
          '사람 수를 끝까지 센다. 늦게 오는 사람도 넣는다',
          '쉬는 요일을 확인하고 날짜를 잡는다',
          '도착 시각을 담당에게 말해 둔다',
          '건물 이름과 층을 일행 모두에게 보낸다',
          '집이 같은 방향인 사람끼리 돌아갈 차를 미리 묶는다',
        ],
      }}
      venues={venues}
      catLabel="룸"
    />
  );
}
