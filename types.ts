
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
  products: string[]; // Product IDs
}

export interface CartItem extends Product {
  quantity: number;
}
