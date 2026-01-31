
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ChevronLeft, Share2 } from 'lucide-react';
import { PRODUCTS, ARTISANS } from '../constants.tsx';
import { Product, Artisan } from '../types.ts';

interface Props {
  onAddToCart: (p: Product) => void;
  onToggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

const ProductDetailPage: React.FC<Props> = ({ onAddToCart, onToggleFavorite, isFavorite }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [artisan, setArtisan] = useState<Artisan | null>(null);

  useEffect(() => {
    const foundProduct = PRODUCTS.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      const foundArtisan = ARTISANS.find(a => a.name === foundProduct.artisanName);
      setArtisan(foundArtisan || null);
    }
  }, [id]);

  if (!product) return <div className="p-20 text-center text-gray-300 font-serif">Loading...</div>;

  return (
    <div className="pb-40 bg-white min-h-screen relative overflow-x-hidden">
      {/* Header Buttons */}
      <div className="absolute top-4 left-0 right-0 z-10 px-6 flex justify-between items-center">
        <button onClick={() => navigate(-1)} className="p-2 bg-white/60 backdrop-blur-md rounded-full border border-gray-100 shadow-sm">
          <ChevronLeft className="w-6 h-6 text-black" />
        </button>
        <button className="p-2 bg-white/60 backdrop-blur-md rounded-full border border-gray-100 shadow-sm">
          <Share2 className="w-5 h-5 text-black" />
        </button>
      </div>

      <div className="relative aspect-[4/5]">
        <img 
          src={product.imageUrl} 
          className="w-full h-full object-cover" 
          alt={product.name} 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-white/20"></div>
      </div>

      <div className="px-6 -mt-10 relative z-10">
        <div className="bg-white rounded-t-[40px] px-6 pt-10 pb-6 -mx-6 shadow-[-10px_-10px_30px_rgba(0,0,0,0.02)]">
          <p className="text-[#D99026] text-[10px] font-bold tracking-[0.3em] mb-1 uppercase">OBJECT COLLECTION</p>
          <h2 className="text-3xl font-bold serif mb-3 leading-tight text-black">{product.name}</h2>
          <div className="text-2xl font-bold text-black mb-8">{product.price.toLocaleString()}원</div>

          <div className="h-px bg-gray-100 w-full mb-8"></div>

          {/* Artisan Info Card */}
          <div className="flex items-center justify-between bg-gray-50 p-5 rounded-3xl border border-gray-100 mb-10">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-white flex-shrink-0 shadow-sm">
                <img 
                  src={artisan?.profileImageUrl || "https://images.unsplash.com/photo-1556157382-9792697af786?q=80&w=200&auto=format&fit=crop"} 
                  className="w-full h-full object-cover" 
                  alt="Artisan" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[9px] text-[#D99026] font-bold uppercase tracking-[0.2em] mb-0.5">ARTISAN</p>
                <p className="font-bold text-sm text-black truncate">{product.artisanName}</p>
              </div>
            </div>
            <button 
              onClick={() => artisan && navigate(`/artisan/${artisan.id}`)}
              className="text-[10px] font-extrabold px-4 py-2 bg-neutral-900 text-white rounded-full uppercase tracking-widest hover:bg-black transition-all whitespace-nowrap ml-4 active:scale-95 shadow-md"
            >
              Visit Workshop
            </button>
          </div>

          <div className="space-y-6 text-gray-500 text-sm leading-relaxed mb-12 font-light">
            <p>{product.description}</p>
            <div className="grid grid-cols-2 gap-4">
               <img src="https://images.unsplash.com/photo-1590424753062-32517f3544f1?auto=format&fit=crop&q=80&w=400" className="rounded-2xl aspect-square object-cover" alt="" referrerPolicy="no-referrer" />
               <img src="https://images.unsplash.com/photo-1579541591970-e5780dc6b31f?auto=format&fit=crop&q=80&w=400" className="rounded-2xl aspect-square object-cover" alt="" referrerPolicy="no-referrer" />
            </div>
          </div>

          <div className="space-y-6 pt-6 border-t border-gray-100">
            <h4 className="text-[10px] font-bold tracking-[0.3em] border-l-2 border-[#D99026] pl-4 mb-4 uppercase text-gray-400">Spec Detail</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-400 font-bold uppercase tracking-widest">재질</span>
                <span className="text-black/80">천연 원목 및 전통 공예 기법</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-400 font-bold uppercase tracking-widest">배송</span>
                <span className="text-black/80">전용 패키지 & 무료 배송</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-400 font-bold uppercase tracking-widest">제조</span>
                <span className="text-black/80">대한민국 (Handmade)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md px-6 py-8 flex gap-3 bg-white/90 backdrop-blur-xl border-t border-gray-100 z-50">
        <button 
          onClick={() => onToggleFavorite(product.id)}
          className="p-5 bg-gray-50 rounded-2xl border border-gray-100 active:scale-95 transition-all group"
        >
          <Heart className={`w-6 h-6 transition-all ${isFavorite(product.id) ? 'fill-rose-500 text-rose-500 scale-110' : 'text-gray-300 group-hover:text-gray-400'}`} />
        </button>
        <button 
          onClick={() => {
            onAddToCart(product);
            navigate('/cart');
          }}
          className="flex-1 py-5 bg-neutral-900 text-white font-extrabold text-lg rounded-2xl active:scale-[0.98] transition-all shadow-xl"
        >
          구매하기
        </button>
      </div>
    </div>
  );
};

export default ProductDetailPage;
