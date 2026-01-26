
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, MapPin, CreditCard, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';

const CheckoutPage: React.FC<{ cart: CartItem[] }> = ({ cart }) => {
  const navigate = useNavigate();
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalDiscount = cart.reduce((acc, item) => acc + (item.price * (item.discountRate || 0) / 100) * item.quantity, 0);
  const deliveryFee = totalPrice > 100000 ? 0 : 3000;
  const finalPrice = totalPrice - totalDiscount + deliveryFee;

  const [paymentMethod, setPaymentMethod] = useState('card');

  return (
    <div className="p-6 pb-40 space-y-10">
      <h2 className="text-2xl font-bold serif">Order & Pay</h2>

      {/* Shipping Address */}
      <section className="space-y-4">
        <h3 className="text-xs font-bold tracking-widest text-white/40 uppercase">Shipping Info</h3>
        <div className="bg-white/5 p-5 rounded-2xl border border-white/5 flex items-center justify-between">
          <div className="flex gap-4 items-start">
            <MapPin className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-1" />
            <div>
              <p className="font-bold text-sm mb-1">김태호 [기본배송지]</p>
              <p className="text-xs text-white/40 leading-relaxed">
                서울특별시 중구 태평로1가 31<br />
                서울시청 3층 302호
              </p>
              <p className="text-xs text-white/40 mt-1">010-1234-5678</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-white/20" />
        </div>
      </section>

      {/* Items Summary */}
      <section className="space-y-4">
        <h3 className="text-xs font-bold tracking-widest text-white/40 uppercase">Order Items</h3>
        <div className="bg-white/5 p-5 rounded-2xl border border-white/5 divide-y divide-white/5">
          {cart.map((item, idx) => (
            <div key={item.id} className={`flex gap-4 items-center ${idx === 0 ? 'pb-4' : 'py-4'}`}>
              <img src={item.imageUrl} className="w-16 h-16 object-cover rounded-lg" alt={item.name} />
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-sm truncate">{item.name}</h4>
                <p className="text-xs text-white/40">{item.quantity}개 / {item.price.toLocaleString()}원</p>
              </div>
            </div>
          ))}
          {cart.length > 2 && <p className="pt-4 text-center text-xs text-white/40 italic font-serif">외 {cart.length - 2}개 품목</p>}
        </div>
      </section>

      {/* Payment Method */}
      <section className="space-y-4">
        <h3 className="text-xs font-bold tracking-widest text-white/40 uppercase">Payment Method</h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'card', name: '신용/체크카드', icon: CreditCard },
            { id: 'pay', name: 'Najeon Pay', icon: ShieldCheck },
          ].map(method => (
            <button
              key={method.id}
              onClick={() => setPaymentMethod(method.id)}
              className={`flex flex-col items-center gap-3 p-5 rounded-2xl border transition-all ${
                paymentMethod === method.id 
                  ? 'bg-indigo-500/10 border-indigo-500 text-white' 
                  : 'bg-white/5 border-transparent text-white/40'
              }`}
            >
              <method.icon className={`w-6 h-6 ${paymentMethod === method.id ? 'text-indigo-400' : 'text-white/20'}`} />
              <span className="text-[10px] font-bold uppercase">{method.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Floating Bar */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-md px-6 py-4 bg-gradient-to-t from-black via-black to-transparent">
        <div className="bg-neutral-900 rounded-2xl p-5 border border-white/10 shadow-2xl space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs text-white/40 uppercase font-bold tracking-widest">Total Pay</span>
            <span className="text-2xl font-extrabold text-white">{finalPrice.toLocaleString()}원</span>
          </div>
          <button 
            onClick={() => navigate('/complete')}
            className="w-full py-4 najeon-gradient text-black font-extrabold text-lg rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
          >
            결제하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
