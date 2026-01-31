
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, X } from 'lucide-react';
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
      <div className="flex flex-col items-center justify-center py-40 px-6 gap-6 text-center bg-white">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
          <X className="w-10 h-10 text-gray-200" />
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2 serif text-black">장바구니가 비어있습니다</h3>
          <p className="text-gray-400 text-sm font-medium">모울드의 특별한 컬렉션을 채워보세요.</p>
        </div>
        <button 
          onClick={() => navigate('/shop')}
          className="px-10 py-3.5 bg-black text-white font-bold rounded-full shadow-lg"
        >
          쇼핑하러 가기
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 pb-40 bg-white space-y-10">
      <h2 className="text-2xl font-bold serif flex items-center gap-2 text-black">
        장바구니 <span className="text-sm text-gray-400 font-normal">({cart.length})</span>
      </h2>

      <div className="space-y-8">
        {cart.map((item) => (
          <div key={item.id} className="flex gap-5 group">
            <img 
              src={item.imageUrl} 
              className="w-28 h-28 object-cover rounded-2xl border border-gray-100 shadow-sm" 
              alt={item.name} 
              onClick={() => navigate(`/product/${item.id}`)}
            />
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-1">
                  <p className="text-[9px] text-[#D99026] font-bold tracking-widest uppercase">{item.artisanName}</p>
                  <button onClick={() => onRemove(item.id)} className="p-1 text-gray-300 hover:text-black transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h4 
                  className="font-bold text-sm text-black mb-1 line-clamp-1 cursor-pointer"
                  onClick={() => navigate(`/product/${item.id}`)}
                >
                  {item.name}
                </h4>
                <p className="text-[10px] text-gray-400 font-bold uppercase">{item.category}</p>
              </div>
              
              <div className="flex justify-between items-end">
                <div className="flex items-center gap-3 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
                  <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-1"><Minus className="w-3 h-3 text-black" /></button>
                  <span className="text-xs font-bold w-4 text-center text-black">{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-1"><Plus className="w-3 h-3 text-black" /></button>
                </div>
                <div className="text-right">
                  {item.discountRate && <p className="text-[10px] text-rose-600 font-bold">-{item.discountRate}%</p>}
                  <p className="font-bold text-black">{(item.price * item.quantity).toLocaleString()}원</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100 space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400 font-medium">상품 금액</span>
          <span className="font-bold text-black">{totalPrice.toLocaleString()}원</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400 font-medium">상품 할인</span>
          <span className="font-bold text-rose-600">-{totalDiscount.toLocaleString()}원</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400 font-medium">배송비</span>
          <span className="font-bold text-black">{deliveryFee === 0 ? '무료' : deliveryFee.toLocaleString() + '원'}</span>
        </div>
        <div className="pt-5 border-t border-gray-200 flex justify-between items-end">
          <span className="font-bold text-black">결제 예정 금액</span>
          <span className="text-2xl font-black text-black">
            {(totalPrice - totalDiscount + deliveryFee).toLocaleString()}원
          </span>
        </div>
      </div>

      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-md px-6">
        <button 
          onClick={() => navigate('/checkout')}
          className="w-full py-5 bg-black text-white font-extrabold text-lg rounded-2xl shadow-xl active:scale-[0.98] transition-all"
        >
          결제하기
        </button>
      </div>
    </div>
  );
};

export default CartPage;
