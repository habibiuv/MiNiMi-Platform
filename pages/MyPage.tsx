
import React from 'react';
import { Heart, Package, Settings, CreditCard, ChevronRight, Users, CheckCircle, ShieldCheck, Star } from 'lucide-react';
import { PRODUCTS, WELFARE_PROGRAMS } from '../constants.tsx';
import { ProductCard } from './Home.tsx';

const MyPage: React.FC<{ favorites: string[], appliedPrograms: string[] }> = ({ favorites, appliedPrograms }) => {
  const favoriteProducts = PRODUCTS.filter(p => favorites.includes(p.id));
  const myPrograms = WELFARE_PROGRAMS.filter(p => appliedPrograms.includes(p.id));

  return (
    <div className="pb-32 bg-[#F8F9FA]">
      {/* Refined Premium Profile Header */}
      <div className="bg-white pt-12 pb-14 px-8 rounded-b-[50px] shadow-[0_15px_40px_rgba(217,144,38,0.08)] mb-10 border-b border-[#D99026]/5">
        <div className="flex flex-col items-center text-center">
          {/* Avatar with Iridescent Najeon Border */}
          <div className="relative mb-6">
            <div className="p-1.5 rounded-full najeon-gradient shadow-[0_8px_25px_rgba(161,196,253,0.4)] animate-pulse">
              <div className="p-1 bg-white rounded-full">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-50">
                  <img 
                    src="https://images.unsplash.com/photo-1556157382-9792697af786?auto=format&fit=crop&q=80&w=300" 
                    className="w-full h-full object-cover" 
                    alt="Profile" 
                  />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-[#D99026] p-2 rounded-full border-4 border-white shadow-lg">
              <Star className="w-3.5 h-3.5 text-white fill-white" />
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-neutral-900 tracking-tight serif">김태호 고객님</h2>
            {/* Gold Bordered Premium Badge */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border-2 border-[#D99026] bg-[#FFF9F0] shadow-sm">
              <span className="text-[10px] font-black text-[#D99026] uppercase tracking-[0.2em]">Premium Member</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6">
        {/* Dashboard Grid - Clean White style */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <div className="bg-white p-6 rounded-[32px] flex flex-col items-center gap-2 border border-gray-100 shadow-sm transition-transform active:scale-95">
            <Package className="w-5 h-5 text-neutral-400" />
            <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">Orders</span>
            <span className="text-xl font-black text-neutral-900">12</span>
          </div>
          <div className="bg-white p-6 rounded-[32px] flex flex-col items-center gap-2 border border-gray-100 shadow-sm transition-transform active:scale-95">
            <Heart className="w-5 h-5 text-rose-400" />
            <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">Wishlist</span>
            <span className="text-xl font-black text-neutral-900">{favorites.length}</span>
          </div>
          <div className="bg-white p-6 rounded-[32px] flex flex-col items-center gap-2 border-2 border-[#D99026]/10 shadow-[0_10px_20px_rgba(217,144,38,0.05)] transition-transform active:scale-95">
            <Users className="w-5 h-5 text-[#D99026]" />
            <span className="text-[9px] font-bold text-[#D99026]/50 uppercase tracking-widest">MPP</span>
            <span className="text-xl font-black text-[#D99026]">{appliedPrograms.length}</span>
          </div>
        </div>

        {/* Menu List */}
        <div className="bg-white rounded-[40px] border border-gray-100 p-2 mb-14 shadow-sm">
          <button className="w-full flex justify-between items-center py-6 px-6 hover:bg-gray-50 rounded-[32px] transition-all">
            <div className="flex items-center gap-5">
              <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-gray-400" />
              </div>
              <span className="font-bold text-sm text-neutral-800">결제 수단 및 영수증</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>
          <div className="h-px bg-gray-50 mx-6"></div>
          <button className="w-full flex justify-between items-center py-6 px-6 hover:bg-gray-50 rounded-[32px] transition-all">
            <div className="flex items-center gap-5">
              <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center">
                <Settings className="w-5 h-5 text-gray-400" />
              </div>
              <span className="font-bold text-sm text-neutral-800">보안 및 알림 설정</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>
        </div>

        {/* MPP Application History */}
        <section className="mb-16">
          <div className="flex justify-between items-end mb-8 px-2">
            <h3 className="text-2xl font-bold serif text-black">MPP 신청 현황</h3>
            <span className="text-[10px] text-[#D99026] font-bold uppercase tracking-[0.2em] bg-[#FFF9F0] px-3 py-1 rounded-full border border-[#D99026]/10">History</span>
          </div>
          {myPrograms.length > 0 ? (
            <div className="space-y-6">
              {myPrograms.map(program => (
                <div key={program.id} className="flex gap-5 bg-white p-6 rounded-[40px] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-[#D99026]/5 transition-all group">
                  <div className="relative w-24 h-24 shrink-0 overflow-hidden rounded-[28px]">
                    <img src={program.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                    <div className="absolute inset-0 bg-black/5"></div>
                  </div>
                  <div className="flex-1 flex flex-col justify-center min-w-0">
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <span className="text-[10px] text-[#D99026] font-black uppercase tracking-widest truncate">{program.partner}</span>
                      <span className="text-[10px] text-emerald-500 flex items-center gap-1 font-black whitespace-nowrap bg-emerald-50 px-2 py-0.5 rounded-md">
                        <CheckCircle className="w-3 h-3" /> 승인완료
                      </span>
                    </div>
                    <h4 className="font-bold text-base text-neutral-900 mb-1 line-clamp-1 tracking-tight serif">{program.title}</h4>
                    <p className="text-[11px] text-neutral-400 font-medium">{program.period}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-24 bg-white rounded-[48px] text-center border border-dashed border-gray-200 flex flex-col items-center gap-5">
               <div className="p-5 bg-gray-50 rounded-full">
                 <Users className="w-10 h-10 text-gray-200" />
               </div>
               <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">참여 중인 프로그램이 없습니다.</p>
            </div>
          )}
        </section>

        {/* Favorite Items */}
        <section className="pb-10">
          <div className="flex justify-between items-end mb-10 px-2">
            <h3 className="text-2xl font-bold serif text-black">찜한 컬렉션</h3>
            <span className="text-[11px] text-neutral-300 font-black tracking-[0.2em]">{favoriteProducts.length} ITEMS</span>
          </div>
          {favoriteProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-6 gap-y-14">
              {favoriteProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-24 bg-white rounded-[48px] text-center border border-dashed border-gray-200 flex flex-col items-center gap-5">
              <div className="p-5 bg-gray-50 rounded-full">
                <Heart className="w-10 h-10 text-gray-200" />
              </div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">관심 상품을 추가해보세요.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default MyPage;
