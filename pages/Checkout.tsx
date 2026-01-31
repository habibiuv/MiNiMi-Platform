
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, MapPin, CreditCard, ShieldCheck, ChevronLeft } from 'lucide-react';
import { CartItem } from '../types';

const CheckoutPage: React.FC<{ cart: CartItem[] }> = ({ cart }) => {
  const navigate = useNavigate();
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalDiscount = cart.reduce((acc, item) => acc + (item.price * (item.discountRate || 0) / 100) * item.quantity, 0);
  const deliveryFee = totalPrice > 100000 ? 0 : 3000;
  const finalPrice = totalPrice - totalDiscount + deliveryFee;

  const [paymentMethod, setPaymentMethod] = useState('card');

  return (
    <div className="p-6 pb-48 space-y-10 bg-white min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold serif text-black">Order & Pay</h2>
        <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">STEP 02/03</span>
      </div>

      {/* Shipping Address */}
      <section className="space-y-4">
        <h3 className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase pl-1">Shipping Info</h3>
        <div className="bg-gray-50 p-6 rounded-[32px] border border-gray-100 flex items-center justify-between shadow-sm active:scale-[0.99] transition-all cursor-pointer">
          <div className="flex gap-4 items-start">
            <div className="p-2.5 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <MapPin className="w-5 h-5 text-[#D99026]" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="font-bold text-sm text-black">김태호</p>
                <span className="px-1.5 py-0.5 bg-[#FFF9F0] text-[8px] text-[#D99026] font-bold rounded border border-[#D99026]/10">기본</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                서울특별시 중구 태평로1가 31<br />
                서울시청 3층 302호
              </p>
              <p className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-tighter">010-1234-5678</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-300" />
        </div>
      </section>

      {/* Items Summary */}
      <section className="space-y-4">
        <h3 className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase pl-1">Order Items</h3>
        <div className="bg-gray-50 p-6 rounded-[32px] border border-gray-100 divide-y divide-gray-200/50 shadow-sm">
          {cart.map((item, idx) => (
            <div key={item.id} className={`flex gap-4 items-center ${idx === 0 ? 'pb-4' : 'py-4'}`}>
              <img src={item.imageUrl} className="w-16 h-16 object-cover rounded-2xl border border-white shadow-sm" alt={item.name} />
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-sm text-black truncate">{item.name}</h4>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">{item.quantity} UNIT / {item.price.toLocaleString()} KRW</p>
              </div>
            </div>
          ))}
          {cart.length > 2 && <p className="pt-4 text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest italic">and {cart.length - 2} more items</p>}
        </div>
      </section>

      {/* Payment Method */}
      <section className="space-y-4">
        <h3 className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase pl-1">Payment Method</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { id: 'card', name: 'Credit Card', icon: CreditCard, color: 'text-[#D99026]' },
            { id: 'pay', name: 'MOULD PAY', icon: ShieldCheck, color: 'text-emerald-500' },
          ].map(method => (
            <button
              key={method.id}
              onClick={() => setPaymentMethod(method.id)}
              className={`flex flex-col items-center gap-3 p-6 rounded-[32px] border transition-all shadow-sm ${
                paymentMethod === method.id 
                  ? 'bg-white border-black text-black scale-[1.02] shadow-xl shadow-black/5' 
                  : 'bg-gray-50 border-gray-100 text-gray-400'
              }`}
            >
              <method.icon className={`w-7 h-7 ${paymentMethod === method.id ? method.color : 'text-gray-200'}`} />
              <span className="text-[10px] font-bold uppercase tracking-widest">{method.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Floating Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md px-6 py-8 bg-white/80 backdrop-blur-xl border-t border-gray-100 z-50">
        <div className="flex justify-between items-end mb-6 px-1">
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-1">Total Amount</p>
            <h4 className="text-2xl font-black text-black tracking-tight">{finalPrice.toLocaleString()}원</h4>
          </div>
          <p className="text-[9px] text-[#D99026] font-bold">무료배송 혜택 적용됨</p>
        </div>
        <button 
          onClick={() => navigate('/complete')}
          className="w-full py-5 bg-black text-white font-extrabold text-lg rounded-2xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-2xl shadow-black/20"
        >
          결제 진행하기
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;
