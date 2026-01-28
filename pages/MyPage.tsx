
import React from 'react';
import { Heart, Package, Settings, CreditCard, ChevronRight, Users, CheckCircle } from 'lucide-react';
import { PRODUCTS, WELFARE_PROGRAMS } from '../constants.tsx';
import { ProductCard } from './Home.tsx';

const MyPage: React.FC<{ favorites: string[], appliedPrograms: string[] }> = ({ favorites, appliedPrograms }) => {
  const favoriteProducts = PRODUCTS.filter(p => favorites.includes(p.id));
  const myPrograms = WELFARE_PROGRAMS.filter(p => appliedPrograms.includes(p.id));

  return (
    <div className="p-6 pb-20">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-20 h-20 rounded-full najeon-gradient p-1">
          <img 
            src="https://images.unsplash.com/photo-1556157382-9792697af786?auto=format&fit=crop&q=80&w=300" 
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
      <div className="grid grid-cols-3 gap-2 mb-10 text-center">
        <div className="bg-white/5 p-3 py-4 rounded-2xl flex flex-col items-center gap-1 border border-white/5">
          <Package className="w-5 h-5 text-indigo-400 mb-1" />
          <span className="text-[10px] text-white/40">주문 내역</span>
          <span className="text-lg font-bold">12건</span>
        </div>
        <div className="bg-white/5 p-3 py-4 rounded-2xl flex flex-col items-center gap-1 border border-white/5">
          <Heart className="w-5 h-5 text-rose-500 mb-1" />
          <span className="text-[10px] text-white/40">관심 상품</span>
          <span className="text-lg font-bold">{favorites.length}건</span>
        </div>
        <div className="bg-white/5 p-3 py-4 rounded-2xl flex flex-col items-center gap-1 border border-white/5">
          <Users className="w-5 h-5 text-emerald-400 mb-1" />
          <span className="text-[10px] text-white/40">MPP 신청</span>
          <span className="text-lg font-bold">{appliedPrograms.length}건</span>
        </div>
      </div>

      {/* Menu List */}
      <div className="space-y-2 mb-12">
        <button className="w-full flex justify-between items-center py-4 px-2 hover:bg-white/5 rounded-xl transition-all border-b border-white/5">
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-white/40" />
            <span className="font-semibold text-sm">결제 수단 관리</span>
          </div>
          <ChevronRight className="w-4 h-4 text-white/20" />
        </button>
        <button className="w-full flex justify-between items-center py-4 px-2 hover:bg-white/5 rounded-xl transition-all border-b border-white/5">
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-white/40" />
            <span className="font-semibold text-sm">설정</span>
          </div>
          <ChevronRight className="w-4 h-4 text-white/20" />
        </button>
      </div>

      {/* MPP Application History */}
      <section className="mb-12">
        <div className="flex justify-between items-end mb-6 px-1">
          <h3 className="text-lg font-bold serif">MPP 신청 내역</h3>
          <span className="text-[10px] text-white/30 font-bold uppercase tracking-widest">View All</span>
        </div>
        {myPrograms.length > 0 ? (
          <div className="space-y-4">
            {myPrograms.map(program => (
              <div key={program.id} className="flex gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                <img src={program.imageUrl} className="w-20 h-20 object-cover rounded-xl" alt="" />
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-tighter">{program.partner}</span>
                    <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-bold">
                      <CheckCircle className="w-3 h-3" /> 신청완료
                    </span>
                  </div>
                  <h4 className="font-bold text-sm mb-1 line-clamp-1">{program.title}</h4>
                  <p className="text-[10px] text-white/40">{program.period}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 bg-white/5 rounded-3xl text-center border border-dashed border-white/10 flex flex-col items-center gap-3">
             <Users className="w-8 h-8 text-white/10" />
             <p className="text-xs text-white/20">아직 신청하신 프로그램이 없습니다.</p>
          </div>
        )}
      </section>

      {/* Favorite Items */}
      <section>
        <h3 className="text-lg font-bold serif mb-6 px-1">찜한 상품</h3>
        {favoriteProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {favoriteProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-12 bg-white/5 rounded-3xl text-center border border-dashed border-white/10 flex flex-col items-center gap-3">
            <Heart className="w-8 h-8 text-white/10" />
            <p className="text-xs text-white/20">아직 찜한 상품이 없습니다.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default MyPage;
