
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { PRODUCTS } from '../constants.tsx';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const bestProducts = PRODUCTS.filter(p => p.isBest);
  const newProducts = PRODUCTS.filter(p => p.isNew);

  return (
    <div className="flex flex-col gap-12 pb-24 bg-[#F8F9FA]">
      {/* Hero Section */}
      <section className="relative h-[520px] overflow-hidden">
        <img 
          src="https://i.pinimg.com/736x/1c/fc/69/1cfc69b98bac4a98593f49e4d6504435.jpg" 
          alt="MOULD Hero" 
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute bottom-12 left-8 right-8">
          <p className="text-white/70 text-[10px] font-bold tracking-[0.3em] mb-3 uppercase">PREMIUM CURATION</p>
          <h2 className="text-4xl font-bold leading-tight mb-8 serif text-white tracking-tight">
            빛이 머무는 자리,<br />
            진성공방의 <span className="najeon-gradient bg-clip-text text-transparent font-black">나전칠기</span>
          </h2>
          <button 
            onClick={() => navigate('/artisan/a2')}
            className="px-10 py-4 bg-white text-neutral-900 font-bold text-sm rounded-full flex items-center gap-2 group shadow-2xl transition-all active:scale-95"
          >
            기획전 보러가기
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#D99026]" />
          </button>
        </div>
      </section>

      {/* Weekly Best */}
      <section className="px-6">
        <div className="flex justify-between items-end mb-8 px-1">
          <div>
            <p className="text-[10px] text-[#D99026] font-bold tracking-widest uppercase mb-1">MOST LOVED</p>
            <h3 className="text-2xl font-bold serif text-neutral-900">Weekly Best</h3>
          </div>
          <button onClick={() => navigate('/shop')} className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold border-b border-neutral-200 pb-1">VIEW ALL</button>
        </div>
        <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
          {bestProducts.map(product => (
            <div key={product.id} className="min-w-[260px]">
              <div className="bg-white p-4 rounded-[32px] shadow-sm border border-gray-100">
                <ProductCard product={product} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MPP Section - Distinct Background */}
      <section className="bg-white py-20 border-y border-gray-100 shadow-inner">
        <div className="px-8 mb-10 text-center">
          <p className="text-[#D99026] text-[10px] font-bold tracking-[0.4em] mb-3 uppercase">SOCIAL VALUE</p>
          <h3 className="text-3xl font-bold serif text-neutral-900 leading-tight">지자체 x 공방<br />상생 프로젝트 MPP</h3>
          <div className="w-12 h-1 bg-[#D99026] mx-auto mt-6 rounded-full opacity-30"></div>
        </div>
        <div 
          className="mx-6 relative h-[260px] rounded-[40px] overflow-hidden cursor-pointer shadow-2xl shadow-[#D99026]/10 group"
          onClick={() => navigate('/link')}
        >
          <img 
            src="https://cdn.phototourl.com/uploads/2026-01-28-e3d76a9b-350d-4cd5-b4f5-aeeeeea5f207.png" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
            alt="MOULD MPP Video" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/40 group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-white fill-white ml-1" />
            </div>
          </div>
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <h4 className="text-xl font-bold mb-2 serif">장인의 숨결, 진성공방</h4>
            <p className="text-xs text-white/80 leading-relaxed line-clamp-2 font-medium">
              전통 나전칠기의 가치를 현대적으로 재해석하는 진성공방과 지자체가 함께하는 시니어 상생 프로그램.
            </p>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="px-6 mb-16">
        <div className="mb-8 px-1">
          <p className="text-[10px] text-[#D99026] font-bold tracking-widest uppercase mb-1">JUST LANDED</p>
          <h3 className="text-2xl font-bold serif text-neutral-900">New Arrivals</h3>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-12">
          {newProducts.map(product => (
            <div key={product.id} className="bg-white p-3 rounded-[28px] shadow-sm border border-gray-100">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const ProductCard: React.FC<{ product: any }> = ({ product }) => {
  const navigate = useNavigate();
  return (
    <div className="cursor-pointer group" onClick={() => navigate(`/product/${product.id}`)}>
      <div className="relative aspect-square overflow-hidden rounded-[24px] mb-4 bg-gray-50">
        <img 
          src={product.imageUrl} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          alt={product.name} 
          referrerPolicy="no-referrer"
        />
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-neutral-900 text-[9px] font-bold text-white px-2.5 py-1 rounded-full tracking-widest shadow-lg">NEW</span>
        )}
        {product.discountRate && (
          <span className="absolute top-3 right-3 bg-rose-500 text-[10px] font-bold text-white px-2.5 py-1 rounded-full shadow-lg">{product.discountRate}%</span>
        )}
      </div>
      <div className="space-y-1.5 px-2 pb-1">
        <p className="text-[10px] text-[#D99026] uppercase font-bold tracking-wider">{product.artisanName}</p>
        <h4 className="text-sm font-bold text-neutral-800 line-clamp-1 tracking-tight">{product.name}</h4>
        <p className="text-sm font-black text-neutral-900">{product.price.toLocaleString()}원</p>
      </div>
    </div>
  );
};

export default HomePage;
