
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Share2, Info } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface Props {
  onAddToCart: (p: Product) => void;
  onToggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

const ProductDetailPage: React.FC<Props> = ({ onAddToCart, onToggleFavorite, isFavorite }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    const found = PRODUCTS.find(p => p.id === id);
    if (found) setProduct(found);
  }, [id]);

  if (!product) return <div className="p-20 text-center">Loading...</div>;

  const discountedPrice = product.discountRate 
    ? (product.price * (100 - product.discountRate)) / 100 
    : product.price;

  return (
    <div className="pb-32 bg-black">
      <div className="relative aspect-square">
        <img src={product.imageUrl} className="w-full h-full object-cover" alt={product.name} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent"></div>
        <button 
          onClick={() => onToggleFavorite(product.id)}
          className="absolute top-4 right-4 p-3 bg-black/20 backdrop-blur-md rounded-full active:scale-90 transition-all"
        >
          <Heart className={`w-6 h-6 ${isFavorite(product.id) ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
        </button>
      </div>

      <div className="px-6 pt-8">
        <p className="text-indigo-400 text-sm font-bold tracking-widest mb-2 uppercase">{product.artisanName}</p>
        <h2 className="text-3xl font-bold serif mb-4 leading-tight">{product.name}</h2>
        
        <div className="flex items-end gap-3 mb-8">
          <span className="text-2xl font-bold">{discountedPrice.toLocaleString()}원</span>
          {product.discountRate && (
            <>
              <span className="text-lg text-rose-500 font-bold">{product.discountRate}%</span>
              <span className="text-sm text-white/30 line-through mb-1">{product.price.toLocaleString()}원</span>
            </>
          )}
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-white/10 mb-8">
          {['details', 'shipping', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-xs font-bold tracking-widest uppercase transition-all ${
                activeTab === tab ? 'text-white border-b-2 border-white' : 'text-white/40'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'details' && (
          <div className="animate-fadeIn">
            <p className="text-white/70 leading-relaxed text-sm mb-6 whitespace-pre-wrap">
              {product.description}
            </p>
            <div className="bg-white/5 rounded-xl p-5 border border-white/5 flex gap-4 items-start">
              <Info className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-white/60 space-y-1">
                <p>• 수작업 특성상 제품마다 미세한 차이가 있을 수 있습니다.</p>
                <p>• 천연 소재를 사용한 경우 결이나 색감이 다를 수 있습니다.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-md px-6 py-4 flex gap-3 bg-gradient-to-t from-black via-black to-transparent">
        <button 
          onClick={() => {
            onAddToCart(product);
            navigate('/cart');
          }}
          className="flex-1 py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
        >
          <ShoppingBag className="w-5 h-5" />
          장바구니 담기
        </button>
        <button 
          onClick={() => navigate('/checkout')}
          className="flex-1 py-4 najeon-gradient text-black font-extrabold rounded-xl shadow-lg active:scale-[0.98] transition-all"
        >
          바로 구매하기
        </button>
      </div>
    </div>
  );
};

export default ProductDetailPage;
