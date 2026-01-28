
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ChevronLeft, Share2 } from 'lucide-react';
import { PRODUCTS, ARTISANS } from '../constants.tsx';
import { Product } from '../types.ts';

interface Props {
  onAddToCart: (p: Product) => void;
  onToggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

const ProductDetailPage: React.FC<Props> = ({ onAddToCart, onToggleFavorite, isFavorite }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const found = PRODUCTS.find(p => p.id === id);
    if (found) setProduct(found);
  }, [id]);

  if (!product) return <div className="p-20 text-center">Loading...</div>;

  return (
    <div className="pb-32 bg-black">
      {/* Header Buttons */}
      <div className="absolute top-4 left-0 right-0 z-10 px-6 flex justify-between items-center">
        <button onClick={() => navigate(-1)} className="p-2 bg-black/20 backdrop-blur-md rounded-full">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button className="p-2 bg-black/20 backdrop-blur-md rounded-full">
          <Share2 className="w-5 h-5" />
        </button>
      </div>

      <div className="relative aspect-[4/5]">
        <img 
          src={product.imageUrl} 
          className="w-full h-full object-cover" 
          alt={product.name} 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black"></div>
      </div>

      <div className="px-6 -mt-10 relative z-10">
        <p className="text-white/40 text-xs font-bold tracking-widest mb-1 uppercase">OBJECT COLLECTION</p>
        <h2 className="text-3xl font-bold serif mb-3 leading-tight">{product.name}</h2>
        <div className="text-xl font-bold mb-8">{product.price.toLocaleString()}원</div>

        <div className="h-px bg-white/5 w-full mb-8"></div>

        {/* Artisan Info Card */}
        <div className="flex items-center justify-between bg-neutral-900/40 p-4 rounded-2xl border border-white/5 mb-10">
          <div className="flex items-center gap-4">
            <img 
              src="https://images.unsplash.com/photo-1556157382-9792697af786?q=80&w=200&auto=format&fit=crop" 
              className="w-12 h-12 rounded-full object-cover" 
              alt="Artisan" 
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-[10px] text-white/40 font-bold uppercase">ARTISAN</p>
              <p className="font-bold text-sm">{product.artisanName}</p>
            </div>
          </div>
          <button className="text-[10px] font-bold px-4 py-2 bg-white text-black rounded-full uppercase tracking-widest">
            Visit Workshop
          </button>
        </div>

        <div className="space-y-6 text-white/60 text-sm leading-relaxed mb-12">
          <p>{product.description}</p>
          <div className="grid grid-cols-2 gap-3">
             <img src="https://images.unsplash.com/photo-1590424753062-32517f3544f1?auto=format&fit=crop&q=80&w=400" className="rounded-xl aspect-square object-cover" alt="" referrerPolicy="no-referrer" />
             <img src="https://images.unsplash.com/photo-1579541591970-e5780dc6b31f?auto=format&fit=crop&q=80&w=400" className="rounded-xl aspect-square object-cover" alt="" referrerPolicy="no-referrer" />
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-white/5">
          <h4 className="text-xs font-bold tracking-widest border-l-4 border-white pl-3 mb-4">상세 정보</h4>
          <div className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-white/40">재질</span>
              <span>고령토, 투명유</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-white/40">크기</span>
              <span>280 x 280 x 300 mm</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-white/40">제조국</span>
              <span>대한민국</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-md px-6 py-4 flex gap-3 bg-black/80 backdrop-blur-lg border-t border-white/5">
        <button 
          onClick={() => onToggleFavorite(product.id)}
          className="p-4 bg-white/5 rounded-2xl border border-white/10"
        >
          <Heart className={`w-6 h-6 ${isFavorite(product.id) ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
        </button>
        <button 
          onClick={() => {
            onAddToCart(product);
            navigate('/cart');
          }}
          className="flex-1 py-4 bg-white text-black font-bold text-lg rounded-2xl active:scale-[0.98] transition-all"
        >
          구매하기
        </button>
      </div>
    </div>
  );
};

export default ProductDetailPage;
