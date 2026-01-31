
export interface Product {
  id: string;
  name: string;
  artisanName: string;
  price: number;
  discountRate?: number;
  imageUrl: string;
  category: 'Ceramics' | 'Furniture' | 'Fabric' | 'Decor';
  description: string;
  isNew?: boolean;
  isBest?: boolean;
}

export interface Artisan {
  id: string;
  name: string;
  title: string;
  profileImageUrl: string;
  bannerImageUrl: string;
  story: string;
  philosophy: string;
  products: string[];
}

export interface Story {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  imageUrl: string;
  isNew?: boolean;
}

export interface WelfareProgram {
  id: string;
  title: string;
  partner: string; // 지자체 명칭
  location: string;
  period: string;
  target: string; // 참여 대상
  imageUrl: string;
  description: string;
  status: 'available' | 'closed' | 'upcoming';
  category: '도자기' | '전통자수' | '목공예' | '기타';
  badge?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
