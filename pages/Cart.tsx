
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, X, Trash2 } from 'lucide-react';
import { CartItem } from '../types';

interface Props {
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

const CartPage: React.FC<Props> = ({ cart, onUpdateQuantity, onRemove }) => {
  const navigate = useNavigate();
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalDiscount = cart.reduce((acc, item) => acc + (item.price * (item.discountRate || 0) / 100) * item.quantity, 0);
  const deliveryFee = totalPrice > 100000 ? 0 : 3000;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-40 px-6 gap-6 text-center">
        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center">
          <X className="w-10 h-10 text-white/20" />
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2 serif">장바구니가 비어있습니다</h3>
          <p className="text-white/40 text-sm">Najeon의 특별한 컬렉션을 채워보세요.</p>
        </div>
        <button 
          onClick={() => navigate('/shop')}
          className="px-8 py-3 bg-white text-black font-bold rounded-full"
        >
          쇼핑하러 가기
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 pb-40 space-y-8">
      <h2 className="text-2xl font-bold serif flex items-center gap-2">
        장바구니 <span className="text-sm text-white/40 font-normal">({cart.length})</span>
      </h2>

      <div className="space-y-6">
        {cart.map((item) => (
          <div key={item.id} className="flex gap-4 group">
            <img 
              src={item.imageUrl} 
              className="w-28 h-28 object-cover rounded-xl border border-white/10" 
              alt={item.name} 
              onClick={() => navigate(`/product/${item.id}`)}
            />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-1">
                <p className="text-[10px] text-indigo-400 font-bold tracking-tighter uppercase">{item.artisanName}</p>
                <button onClick={() => onRemove(item.id)} className="p-1 text-white/30 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h4 
                className="font-bold text-sm mb-1 line-clamp-1 cursor-pointer"
                onClick={() => navigate(`/product/${item.id}`)}
              >
                {item.name}
              </h4>
              <p className="text-xs text-white/40 mb-3">{item.category}</p>
              
              <div className="flex justify-between items-end">
                <div className="flex items-center gap-3 bg-white/5 px-2 py-1 rounded-lg border border-white/10">
                  <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-1"><Minus className="w-3 h-3" /></button>
                  <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-1"><Plus className="w-3 h-3" /></button>
                </div>
                <div className="text-right">
                  {item.discountRate && <p className="text-[10px] text-rose-500 font-bold">-{item.discountRate}%</p>}
                  <p className="font-bold">{(item.price * item.quantity).toLocaleString()}원</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white/5 rounded-2xl p-6 border border-white/5 space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-white/60">상품 금액</span>
          <span className="font-semibold">{totalPrice.toLocaleString()}원</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">상품 할인</span>
          <span className="font-semibold text-rose-500">-{totalDiscount.toLocaleString()}원</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">배송비</span>
          <span className="font-semibold">{deliveryFee === 0 ? '무료' : deliveryFee.toLocaleString() + '원'}</span>
        </div>
        <div className="pt-4 border-t border-white/10 flex justify-between items-end">
          <span className="font-bold">결제 예정 금액</span>
          <span className="text-xl font-extrabold text-white">
            {(totalPrice - totalDiscount + deliveryFee).toLocaleString()}원
          </span>
        </div>
      </div>

      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-md px-6 py-4">
        <button 
          onClick={() => navigate('/checkout')}
          className="w-full py-4 najeon-gradient text-black font-extrabold text-lg rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] active:scale-[0.98] transition-all"
        >
          구매하기
        </button>
      </div>
    </div>
  );
};

export default CartPage;
