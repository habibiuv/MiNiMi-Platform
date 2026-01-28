
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { PRODUCTS, ARTISANS, WELFARE_PROGRAMS } from '../constants.tsx';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const bestProducts = PRODUCTS.filter(p => p.isBest);
  const newProducts = PRODUCTS.filter(p => p.isNew);

  return (
    <div className="flex flex-col gap-10 pb-10">
      {/* Hero Section - User Requested Image */}
      <section className="relative h-[480px] overflow-hidden">
        <img 
          src="https://i.pinimg.com/736x/1c/fc/69/1cfc69b98bac4a98593f49e4d6504435.jpg" 
          alt="MOULD Hero" 
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        <div className="absolute bottom-10 left-6 right-6">
          <p className="text-white/80 text-[10px] font-bold tracking-[0.2em] mb-2 uppercase">BRAND CURATION</p>
          <h2 className="text-3xl font-bold leading-tight mb-6 serif">
            빛이 머무는 자리,<br />
            진성공방의 <span className="text-indigo-300">나전칠기</span>
          </h2>
          <button 
            onClick={() => navigate('/artisan/a2')}
            className="px-8 py-3 bg-white text-black font-bold text-sm rounded-full flex items-center gap-2 group"
          >
            기획전 보러가기
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Weekly Best */}
      <section className="px-6">
        <div className="flex justify-between items-end mb-6">
          <h3 className="text-2xl font-bold serif">Weekly Best</h3>
          <button onClick={() => navigate('/shop')} className="text-xs text-white/50 uppercase tracking-widest font-bold">VIEW ALL</button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {bestProducts.map(product => (
            <div key={product.id} className="min-w-[220px]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* MPP Section - Image Updated to the latest requested URL */}
      <section className="bg-neutral-900/40 py-12">
        <div className="px-6 mb-8">
          <p className="text-indigo-400 text-[10px] font-bold tracking-[0.3em] mb-1 uppercase">MPP (* MOULD Partners Program)</p>
          <h3 className="text-2xl font-bold serif">지자체 x 공방 상생 프로젝트</h3>
        </div>
        <div 
          className="mx-6 relative h-[240px] rounded-2xl overflow-hidden cursor-pointer shadow-2xl group"
          onClick={() => navigate('/link')}
        >
          <img 
            src="https://cdn.phototourl.com/uploads/2026-01-28-e3d76a9b-350d-4cd5-b4f5-aeeeeea5f207.png" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            alt="MOULD MPP Video" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
              <Play className="w-6 h-6 text-white fill-white ml-1" />
            </div>
          </div>
          <div className="absolute bottom-6 left-6 right-6">
            <h4 className="text-lg font-bold mb-1 serif">장인의 숨결, 진성공방</h4>
            <p className="text-xs text-white/70 leading-relaxed line-clamp-2">
              전통 나전칠기의 가치를 현대적으로 재해석하는 진성공방과 지자체가 함께하는 시니어 상생 프로그램을 만나보세요.
            </p>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="px-6">
        <h3 className="text-2xl font-bold serif mb-6">New Arrivals</h3>
        <div className="grid grid-cols-2 gap-6">
          {newProducts.map(product => (
            <ProductCard key={product.id} product={product} />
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
      <div className="relative aspect-square overflow-hidden rounded-2xl mb-3">
        <img 
          src={product.imageUrl} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          alt={product.name} 
          referrerPolicy="no-referrer"
        />
        {product.isNew && <span className="absolute top-3 left-3 bg-indigo-600 text-[10px] font-bold text-white px-2 py-1 rounded">NEW</span>}
        {product.discountRate && <span className="absolute top-3 right-3 bg-rose-600 text-[10px] font-bold text-white px-2 py-1 rounded-full">{product.discountRate}%</span>}
      </div>
      <div className="space-y-1">
        <p className="text-[10px] text-white/40 uppercase font-bold">{product.artisanName}</p>
        <h4 className="text-sm font-bold text-white/90 line-clamp-1">{product.name}</h4>
        <p className="text-sm font-bold">{product.price.toLocaleString()}원</p>
      </div>
    </div>
  );
};

export default HomePage;
