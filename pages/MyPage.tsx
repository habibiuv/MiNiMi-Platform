
import React from 'react';
import { Heart, Package, Settings, CreditCard, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { ProductCard } from './Home';

const MyPage: React.FC<{ favorites: string[] }> = ({ favorites }) => {
  const favoriteProducts = PRODUCTS.filter(p => favorites.includes(p.id));

  return (
    <div className="p-6 pb-20">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-20 h-20 rounded-full najeon-gradient p-1">
          <img 
            src="https://picsum.photos/200" 
            className="w-full h-full object-cover rounded-full border-2 border-black" 
            alt="Profile" 
          />
        </div>
        <div>
          <h2 className="text-xl font-bold mb-1">김태호 고객님</h2>
          <p className="text-xs text-white/40">Premium Member</p>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-2 gap-3 mb-10">
        <div className="bg-white/5 p-4 rounded-2xl flex flex-col gap-2">
          <Package className="w-5 h-5 text-indigo-400" />
          <span className="text-xs text-white/40">주문 내역</span>
          <span className="font-bold">12건</span>
        </div>
        <div className="bg-white/5 p-4 rounded-2xl flex flex-col gap-2">
          <Heart className="w-5 h-5 text-rose-500" />
          <span className="text-xs text-white/40">관심 상품</span>
          <span className="font-bold">{favorites.length}건</span>
        </div>
      </div>

      {/* Menu List */}
      <div className="space-y-4 mb-12">
        <button className="w-full flex justify-between items-center py-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-white/40" />
            <span className="font-semibold text-sm">결제 수단 관리</span>
          </div>
          <ChevronRight className="w-4 h-4 text-white/20" />
        </button>
        <button className="w-full flex justify-between items-center py-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-white/40" />
            <span className="font-semibold text-sm">설정</span>
          </div>
          <ChevronRight className="w-4 h-4 text-white/20" />
        </button>
      </div>

      {/* Favorite Items */}
      <section>
        <h3 className="text-lg font-bold serif mb-6">찜한 상품</h3>
        {favoriteProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {favoriteProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-12 bg-white/5 rounded-2xl text-center">
            <p className="text-sm text-white/20">아직 찜한 상품이 없습니다.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default MyPage;
