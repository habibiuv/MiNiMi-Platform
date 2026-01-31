
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Home, ShoppingBag, Sparkles } from 'lucide-react';

interface Props {
  setCart: (c: any[]) => void;
}

const OrderCompletePage: React.FC<Props> = ({ setCart }) => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear cart on mount
    setCart([]);
  }, [setCart]);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center gap-12">
      <div className="relative">
        <div className="w-36 h-36 bg-gray-50 rounded-full flex items-center justify-center shadow-inner border border-gray-100">
          <div className="w-28 h-28 najeon-gradient rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
              <CheckCircle className="w-14 h-14 text-[#D99026]" strokeWidth={1.5} />
            </div>
          </div>
        </div>
        <Sparkles className="absolute -top-2 -right-2 w-10 h-10 text-[#D99026] animate-bounce" />
      </div>

      <div className="space-y-4">
        <p className="text-[#D99026] text-[10px] font-bold tracking-[0.4em] uppercase">ORDER SUCCESSFUL</p>
        <h2 className="text-3xl font-bold serif text-black leading-tight">주문이 정상적으로<br />접수되었습니다</h2>
        <p className="text-gray-400 text-sm leading-relaxed font-medium break-keep">
          공예가의 정성이 담긴 소중한 작품이<br />
          안전하게 전달될 수 있도록 준비하겠습니다.
        </p>
      </div>

      <div className="w-full space-y-4 pt-10">
        <button 
          onClick={() => navigate('/')}
          className="w-full py-5 bg-black text-white font-extrabold text-lg rounded-2xl shadow-2xl shadow-black/10 active:scale-[0.98] transition-all"
        >
          홈으로 돌아가기
        </button>
        <button 
          onClick={() => navigate('/mypage')}
          className="w-full py-5 bg-gray-50 text-gray-400 font-bold rounded-2xl border border-gray-100 hover:text-black transition-colors"
        >
          주문 내역 상세 보기
        </button>
      </div>

      <div className="mt-8 flex gap-4 items-center text-[9px] tracking-[0.3em] text-gray-300 uppercase font-bold">
        <span>Artisan</span>
        <div className="w-1 h-1 bg-gray-200 rounded-full"></div>
        <span>Tradition</span>
        <div className="w-1 h-1 bg-gray-200 rounded-full"></div>
        <span>Najeon</span>
      </div>
    </div>
  );
};

export default OrderCompletePage;
