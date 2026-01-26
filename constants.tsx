
import { Product, Artisan } from './types.ts';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: '청자 달항아리 오브제',
    artisanName: '김민수 명인',
    price: 320000,
    discountRate: 15,
    imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800',
    category: 'Ceramics',
    description: '고려청자의 비색을 현대적으로 재해석한 달항아리입니다. 부드러운 곡선미가 돋보입니다.',
    isBest: true
  },
  {
    id: 'p2',
    name: '나전칠기 트레이 M',
    artisanName: '진성공방',
    price: 185000,
    imageUrl: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=800',
    category: 'Decor',
    description: '전통 나전 기법을 사용하여 영롱한 자개 빛깔이 매력적인 트레이입니다.',
    isNew: true
  },
  {
    id: 'p3',
    name: '천연 염색 리넨 베딩 세트',
    artisanName: '소향 한복',
    price: 450000,
    discountRate: 10,
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
    category: 'Fabric',
    description: '쪽빛으로 물들인 천연 리넨 소재로 통기성과 항균성이 뛰어난 프리미엄 베딩입니다.',
    isBest: true
  },
  {
    id: 'p4',
    name: '소반 사이드 테이블',
    artisanName: '목공소 숲',
    price: 780000,
    imageUrl: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800',
    category: 'Furniture',
    description: '전통 소반의 다리 라인을 살려 현대적인 거실에 어울리도록 디자인된 테이블입니다.',
    isNew: true
  }
];

export const ARTISANS: Artisan[] = [
  {
    id: 'a1',
    name: '김민수 명인',
    title: '흙에 생명을 불어넣는 도예가',
    profileImageUrl: 'https://picsum.photos/seed/artisan1/300/300',
    bannerImageUrl: 'https://images.unsplash.com/photo-1493106641515-6b563ad35f1f?auto=format&fit=crop&q=80&w=1200',
    story: '30년 넘게 도자기를 빚어온 김민수 명인은 전통적인 방식에 현대적인 미감을 더합니다.',
    philosophy: '가장 한국적인 것이 가장 세계적이라는 믿음으로 작업에 임합니다.',
    products: ['p1']
  },
  {
    id: 'a2',
    name: '진성공방',
    title: '자개의 영롱함을 잇는 사람들',
    profileImageUrl: 'https://picsum.photos/seed/artisan2/300/300',
    bannerImageUrl: 'https://images.unsplash.com/photo-1565193298357-bb09772c6762?auto=format&fit=crop&q=80&w=1200',
    story: '나전칠기의 전통을 3대째 이어오고 있는 공방입니다.',
    philosophy: '시간이 흘러도 변치 않는 빛깔을 선사합니다.',
    products: ['p2']
  }
];
