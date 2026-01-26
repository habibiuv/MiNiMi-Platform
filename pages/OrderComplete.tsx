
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
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center gap-8">
      <div className="relative">
        <div className="w-32 h-32 najeon-gradient rounded-full flex items-center justify-center animate-pulse">
          <div className="w-28 h-28 bg-black rounded-full flex items-center justify-center">
            <CheckCircle className="w-16 h-16 najeon-text" />
          </div>
        </div>
        <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-indigo-400 animate-bounce" />
      </div>

      <div>
        <h2 className="text-3xl font-bold serif mb-3">주문이 완료되었습니다</h2>
        <p className="text-white/40 text-sm leading-relaxed">
          공예가의 정성이 담긴 작품이<br />
          곧 고객님의 공간으로 찾아갑니다.
        </p>
      </div>

      <div className="w-full space-y-3 pt-8">
        <button 
          onClick={() => navigate('/mypage')}
          className="w-full py-4 bg-white/10 text-white font-bold rounded-xl border border-white/10"
        >
          주문 내역 보기
        </button>
        <button 
          onClick={() => navigate('/')}
          className="w-full py-4 najeon-gradient text-black font-extrabold rounded-xl"
        >
          홈으로 돌아가기
        </button>
      </div>

      <div className="mt-8 flex gap-2 items-center text-[10px] tracking-widest text-white/20 uppercase font-bold">
        <span>Artisan</span>
        <div className="w-1 h-1 bg-white/10 rounded-full"></div>
        <span>Tradition</span>
        <div className="w-1 h-1 bg-white/10 rounded-full"></div>
        <span>Najeon</span>
      </div>
    </div>
  );
};

export default OrderCompletePage;
