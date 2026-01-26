
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, ARTISANS } from '../constants.tsx';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const bestProducts = PRODUCTS.filter(p => p.isBest);
  const newProducts = PRODUCTS.filter(p => p.isNew);
  const discounted = PRODUCTS.filter(p => p.discountRate);

  return (
    <div className="flex flex-col gap-10 pb-10">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0 najeon-gradient opacity-20 animate-pulse"></div>
        <img 
          src="https://images.unsplash.com/photo-1590424753062-32517f3544f1?auto=format&fit=crop&q=80&w=1200" 
          alt="Main Hero" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        <div className="absolute bottom-10 left-6 right-6">
          <p className="text-indigo-300 text-xs font-bold tracking-[0.2em] mb-2 uppercase">Brand Curation</p>
          <h2 className="text-3xl font-bold leading-tight mb-4 serif">
            빛이 머무는 자리,<br />
            진성공방의 <span className="najeon-text">나전칠기</span>
          </h2>
          <button 
            onClick={() => navigate('/artisan/a2')}
            className="px-6 py-3 bg-white text-black font-bold text-sm rounded-full flex items-center gap-2 group"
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
          <button onClick={() => navigate('/shop')} className="text-xs text-white/50 underline uppercase tracking-widest">View All</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {bestProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Featured Artisan */}
      <section className="bg-neutral-900/50 py-10">
        <div className="px-6 mb-6">
          <p className="text-indigo-400 text-[10px] font-bold tracking-[0.3em] mb-1">THIS WEEK'S ARTISAN</p>
          <h3 className="text-2xl font-bold serif">공예의 현대적 재해석</h3>
        </div>
        <div 
          className="mx-6 relative h-[300px] rounded-2xl overflow-hidden cursor-pointer shadow-2xl"
          onClick={() => navigate('/artisan/a1')}
        >
          <img src={ARTISANS[0].bannerImageUrl} className="w-full h-full object-cover" alt="Artisan" />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute bottom-6 left-6 right-6">
            <h4 className="text-xl font-bold mb-1">{ARTISANS[0].name}</h4>
            <p className="text-sm text-white/80 line-clamp-1">{ARTISANS[0].title}</p>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="px-6">
        <h3 className="text-2xl font-bold serif mb-6">New Arrivals</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          {newProducts.map(product => (
            <div key={product.id} className="min-w-[240px] snap-center">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Special Offer */}
      <section className="px-6">
        <h3 className="text-2xl font-bold serif mb-6">Special Offer</h3>
        <div className="space-y-4">
          {discounted.map(product => (
            <div 
              key={product.id} 
              className="flex gap-4 bg-white/5 p-3 rounded-xl items-center cursor-pointer active:scale-[0.98] transition-all"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <img src={product.imageUrl} className="w-24 h-24 object-cover rounded-lg" alt={product.name} />
              <div className="flex-1">
                <p className="text-xs text-indigo-400 font-bold mb-1">{product.discountRate}% OFF</p>
                <h4 className="font-bold text-sm mb-1">{product.name}</h4>
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">{((product.price * (100 - (product.discountRate || 0))) / 100).toLocaleString()}원</span>
                  <span className="text-xs text-white/30 line-through">{product.price.toLocaleString()}원</span>
                </div>
              </div>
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
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl mb-3">
        <img 
          src={product.imageUrl} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          alt={product.name} 
        />
        {product.isNew && <span className="absolute top-3 left-3 bg-indigo-500 text-[10px] font-bold text-white px-2 py-0.5 rounded">NEW</span>}
        {product.discountRate && <span className="absolute top-3 right-3 bg-rose-500 text-[10px] font-bold text-white px-2 py-0.5 rounded">{product.discountRate}%</span>}
      </div>
      <p className="text-[10px] text-white/50 mb-1">{product.artisanName}</p>
      <h4 className="text-sm font-semibold text-white/90 line-clamp-1 mb-1">{product.name}</h4>
      <p className="text-sm font-bold">{product.price.toLocaleString()}원</p>
    </div>
  );
};

export default HomePage;
