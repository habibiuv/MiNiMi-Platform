
import { Product, Artisan, WelfareProgram, Story } from './types.ts';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: '청자 달항아리 오브제',
    artisanName: '김민수 명인',
    price: 320000,
    discountRate: 15,
    imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=800&auto=format&fit=crop',
    category: 'Ceramics',
    description: '백자 달항아리는 보름달처럼 넉넉하고 둥근 형태에서 오는 풍요로움과 순백의 절제미가 어우러진 한국 공예의 정수입니다.',
    isBest: true
  },
  {
    id: 'p2',
    name: '나전칠기 트레이 M',
    artisanName: '진성공방',
    price: 185000,
    imageUrl: 'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800&auto=format&fit=crop',
    category: 'Decor',
    description: '전통 나전 기법을 사용하여 영롱한 자개 빛깔이 매력적인 트레이입니다.',
    isNew: true
  },
  {
    id: 'p4',
    name: '월넛 우드 벽시계',
    artisanName: '목운 공예',
    price: 980000,
    imageUrl: 'https://cdn.phototourl.com/uploads/2026-01-28-b81a6ef7-c2f7-42d6-bd91-222b5eb4f0d0.png',
    category: 'Furniture',
    description: '엄선된 월넛 원목을 사용하여 나무 본연의 결을 살린 벽시계입니다.',
    isNew: true
  },
  {
    id: 'p3',
    name: '천연 염색 리넨 베딩 세트',
    artisanName: '소향 한복',
    price: 450000,
    discountRate: 10,
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800&auto=format&fit=crop',
    category: 'Fabric',
    description: '쪽빛으로 물들인 천연 리넨 소재의 프리미엄 베딩입니다.',
    isBest: true
  }
];

export const STORIES: Story[] = [
  {
    id: 's1',
    category: 'INTERVIEWS',
    date: '2024.05.24',
    title: '진성공방의 새로운 숨결: 현대 나전의 미학',
    summary: '전통의 틀을 깨고 일상 속에 스며드는 나전칠기를 만드는 진성공방. 빛의 조각들이 현대적인 미니멀리즘과 ...',
    imageUrl: 'https://cdn.phototourl.com/uploads/2026-01-28-e3d76a9b-350d-4cd5-b4f5-aeeeeea5f207.png',
    isNew: true
  },
  {
    id: 's2',
    category: 'EXHIBITION',
    date: '2024.05.18',
    title: '시간이 머무는 항아리, 달항아리 특별전',
    summary: '비어있음으로 채워지는 미학. 국내 5인의 명장들이 선보이는 각기 다른 표정의 달항아리를 MOULD 한정 ...',
    imageUrl: 'https://cdn.phototourl.com/uploads/2026-01-28-625d4f2e-129e-4c63-9e31-4099b0a9de8d.png'
  },
  {
    id: 's3',
    category: 'WORKSHOP NEWS',
    date: '2024.05.10',
    title: '김민수 작가의 푸른빛, 청자 오브제의 탄생',
    summary: '천 년의 색을 담아내기 위한 고뇌의 과정. 김민수 작가의 작업실에서 직접 들은 흙과 불, 그리고 기다림에 ...',
    imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 's4',
    category: 'CRAFT NOTE',
    date: '2024.05.02',
    title: '목우 공방, 나무의 시간을 기록하다',
    summary: '결을 따라 흐르는 세월의 무늬. 오크 나무가 지닌 고유한 온기를 담아내는 목우 공방의 제작 노트를 공개합...',
    imageUrl: 'https://cdn.phototourl.com/uploads/2026-01-28-b81a6ef7-c2f7-42d6-bd91-222b5eb4f0d0.png'
  }
];

export const ARTISANS: Artisan[] = [
  {
    id: 'a1',
    name: '김민수 명인',
    title: '흙에 생명을 불어넣는 도예가',
    profileImageUrl: 'https://images.unsplash.com/photo-1556157382-9792697af786?q=80&w=400&auto=format&fit=crop',
    bannerImageUrl: 'https://images.unsplash.com/photo-1525974367500-609148560f72?q=80&w=1200&auto=format&fit=crop',
    story: '30년 넘게 도자기를 빚어온 김민수 명인은 전통적인 방식에 현대적인 미감을 더합니다.',
    philosophy: '가장 한국적인 것이 가장 세계적이라는 믿음으로 작업에 임합니다.',
    products: ['p1']
  },
  {
    id: 'a2',
    name: '진성공방',
    title: '자개의 영롱함을 잇는 사람들',
    profileImageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=400&auto=format&fit=crop',
    bannerImageUrl: 'https://images.unsplash.com/photo-1565193298357-bb09772c6762?q=80&w=1200&auto=format&fit=crop',
    story: '나전칠기의 전통을 3대째 이어오고 있는 공방입니다.',
    philosophy: '시간이 흘러도 변치 않는 빛깔을 선사합니다.',
    products: ['p2']
  },
  {
    id: 'a3',
    name: '목운 공예',
    title: '나무에 숨결을 불어넣는 조각가',
    profileImageUrl: 'https://images.unsplash.com/photo-1595213648515-3df73e3ef991?q=80&w=400&auto=format&fit=crop',
    bannerImageUrl: 'https://cdn.phototourl.com/uploads/2026-01-28-b81a6ef7-c2f7-42d6-bd91-222b5eb4f0d0.png',
    story: '나무의 결을 따라 세월을 조각하는 목운 공예입니다.',
    philosophy: '자연이 준 선물에 감사를 담아 깎습니다.',
    products: ['p4']
  }
];

export const WELFARE_PROGRAMS: WelfareProgram[] = [
  {
    id: 'w1',
    title: '시니어 달항아리 빚기 클래스',
    partner: '서울시 종로구',
    location: '종로구 북촌 한옥마을 공방',
    period: '2023.11.12 - 11.24',
    target: '종로구 거주 시니어',
    imageUrl: 'https://images.unsplash.com/photo-1565193298357-bb09772c6762?q=80&w=800&auto=format&fit=crop',
    description: '장인의 지도로 달항아리를 직접 만들어보며 자존감을 높이는 상생 프로그램입니다.',
    status: 'available',
    category: '도자기',
    badge: 'RECRUITING'
  },
  {
    id: 'w2',
    title: '전통 자수 보자기 제작 워크숍',
    partner: '서울시 종로구',
    location: '인사동 전통문화 지원센터',
    period: '2023.11.05 - 11.10',
    target: '전통 자수에 관심 있는 시니어',
    imageUrl: 'https://images.unsplash.com/photo-1582213726893-edc4446bbda3?q=80&w=800&auto=format&fit=crop',
    description: '한 땀 한 땀 정성을 담아 나만의 보자기를 완성하는 힐링 워크숍입니다.',
    status: 'available',
    category: '전통자수',
    badge: 'CLOSING SOON'
  },
  {
    id: 'w3',
    title: '소반 만들기 시니어 목공 기초',
    partner: '서울시 성북구',
    location: '성북동 목공예 체험관',
    period: '2023.12.01 - 12.15',
    target: '목공예를 배우고 싶은 성북구 주민',
    imageUrl: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800&auto=format&fit=crop',
    description: '나무를 만지며 소반을 직접 조립하고 마감해보는 기초 목공예 과정입니다.',
    status: 'available',
    category: '목공예',
    badge: 'RECRUITING'
  }
];
